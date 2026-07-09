from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field

from waveread.config import EDUCATIONAL_DISCLAIMER


class AttemptCreate(BaseModel):
    user_id: str = "demo-student"
    case_id: int
    question_id: int
    answer: dict[str, Any]
    response_time_seconds: int | None = None


class AttemptResult(BaseModel):
    score: int
    is_correct: bool
    error_tags: list[str]
    educational_disclaimer: str = EDUCATIONAL_DISCLAIMER


class CaseResponse(BaseModel):
    id: int
    source_dataset: str
    source_record_id: str
    sampling_rate: int
    duration_seconds: float
    lead_count: int
    primary_label: str
    secondary_labels: list[str]
    difficulty_level: int | None
    skill_tags: list[str]
    explanation: str
    rendered_paths: dict[str, str | None]
    is_expert_validated: bool
    educational_disclaimer: str = EDUCATIONAL_DISCLAIMER


class QuestionResponse(BaseModel):
    id: int
    case_id: int
    question_type: str
    prompt: str
    options: list[str]
    skill_tags: list[str]
    difficulty_level: int | None


class PaginatedCases(BaseModel):
    items: list[CaseResponse]
    page: int
    size: int
    total: int
    educational_disclaimer: str = EDUCATIONAL_DISCLAIMER


class NextCaseResponse(BaseModel):
    case: CaseResponse
    questions: list[QuestionResponse]
    selection_mode: str
    educational_disclaimer: str = EDUCATIONAL_DISCLAIMER
