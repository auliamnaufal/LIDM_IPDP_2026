from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class QuestionSpec:
    question_type: str
    prompt: str
    correct_answer: dict[str, Any]
    options: list[str]
    rubric: dict[str, Any]
    skill_tags: list[str]
    difficulty_level: int | None


def build_questions(primary_label: str, difficulty_level: int | None) -> list[QuestionSpec]:
    rhythm_answer = "Irregular" if primary_label == "atrial_fibrillation" else "Regular"
    p_wave_answer = "No" if primary_label == "atrial_fibrillation" else "Yes"
    qrs_answer = "Wide" if primary_label == "conduction_disturbance" else "Narrow"
    emergency_answer = "Yes" if primary_label == "myocardial_infarction_pattern" else "No"
    return [
        QuestionSpec("rhythm_regular_question", "Is the R-R rhythm regular?", {"value": rhythm_answer}, ["Regular", "Irregular", "Unclear"], {"error_tags": ["rhythm_regular"]}, ["rhythm_regular"], difficulty_level),
        QuestionSpec("p_wave_question", "Are consistent P waves visible before each QRS complex?", {"value": p_wave_answer}, ["Yes", "No", "Unclear"], {"error_tags": ["p_wave_identification"]}, ["p_wave_identification"], difficulty_level),
        QuestionSpec("qrs_width_question", "Is the QRS complex narrow or wide?", {"value": qrs_answer}, ["Narrow", "Wide", "Unclear"], {"error_tags": ["qrs_width"]}, ["qrs_width"], difficulty_level),
        QuestionSpec("rate_estimation_question", "Which rate category best fits this strip?", {"value": "Normal" if primary_label == "normal_ecg" else "Review source label"}, ["Bradycardic", "Normal", "Tachycardic", "Unclear"], {"error_tags": ["rate_calculation"]}, ["rate_calculation"], difficulty_level),
        QuestionSpec("final_interpretation_question", "Which source-label educational category best matches this case?", {"value": primary_label}, [primary_label, "normal_ecg", "conduction_disturbance", "st_t_wave_abnormality"], {"error_tags": ["final_interpretation"]}, ["final_interpretation"], difficulty_level),
        QuestionSpec("emergency_recognition_question", "Does this source label require emergency-pattern recognition practice?", {"value": emergency_answer}, ["Yes", "No", "Unclear"], {"error_tags": ["emergency_recognition"]}, ["emergency_recognition"], difficulty_level),
    ]
