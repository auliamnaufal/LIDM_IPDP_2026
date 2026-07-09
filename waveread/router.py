from __future__ import annotations

import json
from collections import Counter, defaultdict
from pathlib import Path

from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session, sessionmaker

from waveread.config import EDUCATIONAL_DISCLAIMER
from waveread.database import make_engine
from waveread.models import EcgCase, WavereadAttempt, WavereadMastery, WavereadQuestion, utc_now
from waveread.schemas import AttemptCreate, AttemptResult, CaseResponse, NextCaseResponse, PaginatedCases, QuestionResponse
from waveread.services.adaptive import select_next_case
from waveread.services.mastery import update_mastery_value
from waveread.services.scoring import score_answer


def _json_list(value: str | None) -> list:
    return json.loads(value or "[]")


def _json_dict(value: str | None) -> dict:
    return json.loads(value or "{}")


def media_url(path_value: str | None) -> str | None:
    if not path_value:
        return None
    return f"/api/waveread/media/{Path(path_value).name}"


def case_response(case: EcgCase) -> CaseResponse:
    return CaseResponse(
        id=case.id,
        source_dataset=case.source_dataset,
        source_record_id=case.source_record_id,
        sampling_rate=case.sampling_rate,
        duration_seconds=case.duration_seconds,
        lead_count=case.lead_count,
        primary_label=case.primary_label,
        secondary_labels=_json_list(case.secondary_labels_json),
        difficulty_level=case.difficulty_level,
        skill_tags=_json_list(case.skill_tags_json),
        explanation=case.explanation,
        rendered_paths={
            "lead_ii_strip": media_url(case.lead_ii_strip_path),
            "twelve_lead": media_url(case.twelve_lead_path),
            "single_lead_zoom": media_url(case.single_lead_zoom_path),
        },
        is_expert_validated=case.is_expert_validated,
    )


def question_response(question: WavereadQuestion) -> QuestionResponse:
    return QuestionResponse(
        id=question.id,
        case_id=question.case_id,
        question_type=question.question_type,
        prompt=question.prompt,
        options=_json_list(question.options_json),
        skill_tags=_json_list(question.skill_tags_json),
        difficulty_level=question.difficulty_level,
    )


def create_router(database_url: str) -> APIRouter:
    router = APIRouter(prefix="/api/waveread", tags=["waveread"])
    engine = make_engine(database_url)
    SessionLocal = sessionmaker(bind=engine, expire_on_commit=False)

    def get_session():
        session = SessionLocal()
        try:
            yield session
        finally:
            session.close()

    @router.get("/cases", response_model=PaginatedCases)
    def list_cases(
        page: int = Query(1, ge=1),
        size: int = Query(20, ge=1, le=100),
        label: str | None = None,
        difficulty: int | None = None,
        skill_tag: str | None = None,
        session: Session = Depends(get_session),
    ):
        query = session.query(EcgCase)
        if label:
            query = query.filter(EcgCase.primary_label == label)
        if difficulty:
            query = query.filter(EcgCase.difficulty_level == difficulty)
        cases = query.order_by(EcgCase.id).all()
        if skill_tag:
            cases = [case for case in cases if skill_tag in _json_list(case.skill_tags_json)]
        total = len(cases)
        start = (page - 1) * size
        return PaginatedCases(items=[case_response(case) for case in cases[start : start + size]], page=page, size=size, total=total)

    @router.get("/cases/{case_id}", response_model=CaseResponse)
    def get_case(case_id: int, session: Session = Depends(get_session)):
        case = session.get(EcgCase, case_id)
        if case is None:
            raise HTTPException(status_code=404, detail="WAVEREAD case not found.")
        return case_response(case)

    @router.get("/media/{filename}")
    def media(filename: str, session: Session = Depends(get_session)):
        if "/" in filename or "\\" in filename:
            raise HTTPException(status_code=400, detail="Invalid WAVEREAD media filename.")
        cases = session.query(EcgCase).all()
        for case in cases:
            for path_value in [case.lead_ii_strip_path, case.twelve_lead_path, case.single_lead_zoom_path]:
                if path_value and Path(path_value).name == filename and Path(path_value).exists():
                    return FileResponse(Path(path_value), media_type="image/svg+xml")
        raise HTTPException(status_code=404, detail="WAVEREAD rendered media not found.")

    @router.get("/next-case", response_model=NextCaseResponse)
    def next_case(
        user_id: str = "demo-student",
        mode: str = "adaptive",
        difficulty: int | None = None,
        session: Session = Depends(get_session),
    ):
        cases = session.query(EcgCase).order_by(EcgCase.id).all()
        if not cases:
            raise HTTPException(status_code=404, detail="No WAVEREAD cases available. Run the ingestion command first.")
        if mode == "difficulty" and difficulty:
            candidates = [case for case in cases if case.difficulty_level == difficulty] or cases
        else:
            candidates = cases
        mastery = {row.skill_tag: row.mastery_score for row in session.query(WavereadMastery).filter(WavereadMastery.user_id == user_id)}
        attempts = [
            {"case_id": row.case_id, "error_tags": _json_list(row.error_tags_json), "created_at": row.created_at}
            for row in session.query(WavereadAttempt).filter(WavereadAttempt.user_id == user_id).order_by(WavereadAttempt.created_at.desc()).limit(20)
        ]
        if mode == "random":
            selected = candidates[0]
        else:
            selected_dict = select_next_case(
                [{"id": case.id, "difficulty_level": case.difficulty_level, "skill_tags": _json_list(case.skill_tags_json), "primary_label": case.primary_label} for case in candidates],
                mastery,
                attempts,
                target_difficulty=difficulty,
            )
            selected = session.get(EcgCase, selected_dict["id"])
        questions = sorted(
            selected.questions,
            key=lambda question: (
                question.question_type == "final_interpretation_question",
                sum(mastery.get(skill, 0.5) for skill in _json_list(question.skill_tags_json))
                / max(len(_json_list(question.skill_tags_json)), 1),
                question.id,
            ),
        )[:6]
        if not questions:
            raise HTTPException(status_code=404, detail="No WAVEREAD question available for this case. Run ingestion again.")
        return NextCaseResponse(
            case=case_response(selected),
            questions=[question_response(question) for question in questions],
            selection_mode=mode,
        )

    @router.post("/attempts", response_model=AttemptResult)
    def create_attempt(payload: AttemptCreate, session: Session = Depends(get_session)):
        question = session.get(WavereadQuestion, payload.question_id)
        if question is None or question.case_id != payload.case_id:
            raise HTTPException(status_code=404, detail="WAVEREAD question not found for case.")
        result = score_answer(payload.answer, _json_dict(question.correct_answer_json), _json_dict(question.rubric_json))
        session.add(WavereadAttempt(
            user_id=payload.user_id,
            case_id=payload.case_id,
            question_id=payload.question_id,
            answer_json=json.dumps(payload.answer),
            score=result.score,
            is_correct=result.is_correct,
            error_tags_json=json.dumps(result.error_tags),
            response_time_seconds=payload.response_time_seconds,
        ))
        for skill_tag in _json_list(question.skill_tags_json):
            mastery = session.query(WavereadMastery).filter(WavereadMastery.user_id == payload.user_id, WavereadMastery.skill_tag == skill_tag).one_or_none()
            if mastery is None:
                mastery = WavereadMastery(
                    user_id=payload.user_id,
                    skill_tag=skill_tag,
                    mastery_score=0.5,
                    attempts_count=0,
                    correct_count=0,
                )
                session.add(mastery)
            mastery.mastery_score = update_mastery_value(mastery.mastery_score, result.score)
            mastery.attempts_count += 1
            mastery.correct_count += 1 if result.is_correct else 0
            mastery.last_attempt_at = utc_now()
        session.commit()
        return AttemptResult(score=result.score, is_correct=result.is_correct, error_tags=result.error_tags)

    @router.get("/progress/me")
    def progress(user_id: str = "demo-student", session: Session = Depends(get_session)):
        mastery = session.query(WavereadMastery).filter(WavereadMastery.user_id == user_id).order_by(WavereadMastery.skill_tag).all()
        attempts = session.query(WavereadAttempt).filter(WavereadAttempt.user_id == user_id).count()
        return {
            "user_id": user_id,
            "attempts_count": attempts,
            "mastery": [
                {"skill_tag": row.skill_tag, "mastery_score": row.mastery_score, "attempts_count": row.attempts_count, "correct_count": row.correct_count}
                for row in mastery
            ],
            "educational_disclaimer": EDUCATIONAL_DISCLAIMER,
        }

    @router.get("/instructor/overview")
    def instructor_overview(session: Session = Depends(get_session)):
        attempts = session.query(WavereadAttempt).all()
        students = {attempt.user_id for attempt in attempts}
        average_score = round(sum(attempt.score for attempt in attempts) / len(attempts), 2) if attempts else 0
        error_counter = Counter(tag for attempt in attempts for tag in _json_list(attempt.error_tags_json))
        mastery_rows = session.query(WavereadMastery).all()
        skill_scores: dict[str, list[float]] = defaultdict(list)
        for row in mastery_rows:
            skill_scores[row.skill_tag].append(row.mastery_score)
        case_scores: dict[int, list[int]] = defaultdict(list)
        for attempt in attempts:
            case_scores[attempt.case_id].append(attempt.score)
        hardest = sorted(
            [{"case_id": case_id, "average_score": round(sum(scores) / len(scores), 2), "attempts": len(scores)} for case_id, scores in case_scores.items()],
            key=lambda item: item["average_score"],
        )[:5]
        return {
            "total_students": len(students),
            "total_attempts": len(attempts),
            "average_score": average_score,
            "average_mastery_by_skill": {skill: round(sum(scores) / len(scores), 2) for skill, scores in skill_scores.items()},
            "most_common_error_tags": [{"error_tag": tag, "count": count} for tag, count in error_counter.most_common(10)],
            "hardest_cases": hardest,
            "educational_disclaimer": EDUCATIONAL_DISCLAIMER,
        }

    @router.get("/instructor/students/{user_id}")
    def instructor_student(user_id: str, session: Session = Depends(get_session)):
        mastery = session.query(WavereadMastery).filter(WavereadMastery.user_id == user_id).all()
        attempts = session.query(WavereadAttempt).filter(WavereadAttempt.user_id == user_id).order_by(WavereadAttempt.created_at.desc()).limit(20).all()
        return {
            "user_id": user_id,
            "mastery": [{"skill_tag": row.skill_tag, "mastery_score": row.mastery_score, "attempts_count": row.attempts_count, "correct_count": row.correct_count} for row in mastery],
            "recent_attempts": [{"case_id": row.case_id, "question_id": row.question_id, "score": row.score, "error_tags": _json_list(row.error_tags_json), "created_at": row.created_at.isoformat()} for row in attempts],
            "educational_disclaimer": EDUCATIONAL_DISCLAIMER,
        }

    return router
