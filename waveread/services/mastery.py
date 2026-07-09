from __future__ import annotations


def update_mastery_value(old_mastery: float, score: int) -> float:
    if score >= 100:
        delta = 0.08
    elif score > 0:
        delta = 0.03
    else:
        delta = -0.07
    return round(min(1.0, max(0.0, old_mastery + delta)), 2)
