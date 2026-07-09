from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class ScoreResult:
    score: int
    is_correct: bool
    error_tags: list[str]


def _norm(value: Any) -> Any:
    return value.strip().lower() if isinstance(value, str) else value


def score_answer(answer: dict[str, Any], correct_answer: dict[str, Any], rubric: dict[str, Any]) -> ScoreResult:
    if set(correct_answer.keys()) == {"value"}:
        correct = _norm(answer.get("value")) == _norm(correct_answer.get("value"))
        return ScoreResult(score=100 if correct else 0, is_correct=correct, error_tags=[] if correct else list(rubric.get("error_tags", [])))

    total = max(len(correct_answer), 1)
    correct_count = 0
    error_tags: list[str] = []
    field_error_tags = rubric.get("field_error_tags", {})
    for field, expected in correct_answer.items():
        if _norm(answer.get(field)) == _norm(expected):
            correct_count += 1
        else:
            error_tags.extend(field_error_tags.get(field, rubric.get("error_tags", [])))
    score = round((correct_count / total) * 100)
    return ScoreResult(score=score, is_correct=score == 100, error_tags=sorted(set(error_tags)))
