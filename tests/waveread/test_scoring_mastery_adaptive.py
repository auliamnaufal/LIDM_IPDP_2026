from datetime import datetime, timedelta, timezone

from waveread.services.adaptive import select_next_case
from waveread.services.mastery import update_mastery_value
from waveread.services.scoring import score_answer


def test_scores_structured_answers_and_returns_error_tags():
    result = score_answer(
        answer={"value": "Regular"},
        correct_answer={"value": "Irregular"},
        rubric={"error_tags": ["rhythm_regular", "p_wave_identification"]},
    )

    assert result.score == 0
    assert result.is_correct is False
    assert result.error_tags == ["rhythm_regular", "p_wave_identification"]


def test_scores_partial_multi_field_answers():
    result = score_answer(
        answer={"rhythm": "Irregular", "p_waves": "Visible"},
        correct_answer={"rhythm": "Irregular", "p_waves": "Absent"},
        rubric={"field_error_tags": {"p_waves": ["p_wave_identification"]}},
    )

    assert result.score == 50
    assert result.is_correct is False
    assert result.error_tags == ["p_wave_identification"]


def test_updates_mastery_with_clamped_transparent_deltas():
    assert update_mastery_value(0.50, 100) == 0.58
    assert update_mastery_value(0.50, 50) == 0.53
    assert update_mastery_value(0.02, 0) == 0.0
    assert update_mastery_value(0.98, 100) == 1.0


def test_adaptive_prefers_weak_skill_and_avoids_recent_case():
    now = datetime.now(timezone.utc)
    cases = [
        {"id": 1, "difficulty_level": 1, "skill_tags": ["rate_calculation"], "primary_label": "normal_ecg"},
        {"id": 2, "difficulty_level": 3, "skill_tags": ["qrs_width"], "primary_label": "conduction_disturbance"},
        {"id": 3, "difficulty_level": 3, "skill_tags": ["qrs_width"], "primary_label": "conduction_disturbance"},
    ]
    mastery = {"rate_calculation": 0.8, "qrs_width": 0.2}
    recent_attempts = [{"case_id": 2, "error_tags": ["qrs_width"], "created_at": now - timedelta(minutes=5)}]

    selected = select_next_case(cases, mastery, recent_attempts, target_difficulty=3)

    assert selected["id"] == 3


def test_adaptive_accepts_sqlite_naive_attempt_timestamps():
    cases = [
        {"id": 1, "difficulty_level": 1, "skill_tags": ["rhythm_regular"], "primary_label": "normal_ecg"},
        {"id": 2, "difficulty_level": 2, "skill_tags": ["rhythm_regular"], "primary_label": "sinus_bradycardia"},
    ]
    recent_attempts = [{
        "case_id": 1,
        "error_tags": ["rhythm_regular"],
        "created_at": datetime.now() - timedelta(minutes=5),
    }]

    selected = select_next_case(
        cases,
        {"rhythm_regular": 0.43},
        recent_attempts,
        target_difficulty=1,
    )

    assert selected["id"] == 2
