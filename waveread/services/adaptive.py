from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import Any


def select_next_case(
    cases: list[dict[str, Any]],
    mastery: dict[str, float],
    recent_attempts: list[dict[str, Any]],
    target_difficulty: int | None = None,
) -> dict[str, Any] | None:
    if not cases:
        return None
    if not mastery:
        beginner = [case for case in cases if case.get("difficulty_level") in {1, 2}]
        return sorted(beginner or cases, key=lambda item: (item.get("difficulty_level") or 99, item["id"]))[0]

    recent_case_ids = {attempt["case_id"] for attempt in recent_attempts}
    recent_error_tags: set[str] = set()
    cutoff = datetime.now(timezone.utc) - timedelta(days=7)
    for attempt in recent_attempts:
        created_at = attempt.get("created_at")
        if created_at is not None and created_at.tzinfo is None:
            created_at = created_at.replace(tzinfo=timezone.utc)
        if created_at is None or created_at >= cutoff:
            recent_error_tags.update(attempt.get("error_tags", []))

    def priority(case: dict[str, Any]) -> tuple[float, int]:
        skills = case.get("skill_tags", [])
        skill_mastery = sum(mastery.get(skill, 0.5) for skill in skills) / max(len(skills), 1)
        weakness_score = 1 - skill_mastery
        error_bonus = 0.25 if any(skill in recent_error_tags for skill in skills) else 0.0
        difficulty = case.get("difficulty_level") or 3
        difficulty_bonus = 0.2 if target_difficulty is not None and abs(difficulty - target_difficulty) <= 1 else 0.0
        seen_penalty = 0.5 if case["id"] in recent_case_ids else 0.0
        return (weakness_score + error_bonus + difficulty_bonus - seen_penalty, -case["id"])

    return max(cases, key=priority)
