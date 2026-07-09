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


def _unique_options(correct: str, distractors: list[str], limit: int = 4) -> list[str]:
    options: list[str] = []
    for value in [correct, *distractors]:
        if value and value not in options:
            options.append(value)
    return options[:limit]


def _question(
    question_type: str,
    prompt: str,
    answer: str,
    options: list[str],
    skill_tag: str,
    difficulty_level: int | None,
) -> QuestionSpec:
    return QuestionSpec(
        question_type=question_type,
        prompt=prompt,
        correct_answer={"value": answer},
        options=_unique_options(answer, options),
        rubric={"error_tags": [skill_tag]},
        skill_tags=[skill_tag],
        difficulty_level=difficulty_level,
    )


def _annotation_question(
    primary_label: str,
    difficulty_level: int | None,
    source_metadata: dict[str, Any],
) -> QuestionSpec | None:
    statements = source_metadata.get("scp_statements", [])
    if primary_label in {"sinus_bradycardia", "sinus_tachycardia"}:
        answer = "Bradycardic" if primary_label == "sinus_bradycardia" else "Tachycardic"
        return _question(
            "rate_annotation_question",
            "Which rate category is annotated by the source dataset?",
            answer,
            ["Bradycardic", "Normal", "Tachycardic", "Unclear"],
            "rate_calculation",
            difficulty_level,
        )

    diagnostic_class_by_label = {
        "conduction_disturbance": "CD",
        "myocardial_infarction_pattern": "MI",
        "st_t_wave_abnormality": "STTC",
        "hypertrophy": "HYP",
    }
    diagnostic_class_for_case = diagnostic_class_by_label.get(primary_label)
    diagnostic_priority = (diagnostic_class_for_case,) if diagnostic_class_for_case else ()
    for diagnostic_class in diagnostic_priority:
        statement = next(
            (
                item
                for item in statements
                if item.get("diagnostic_class") == diagnostic_class
            ),
            None,
        )
        if statement is None:
            continue
        question_details = {
            "CD": (
                "conduction_annotation_question",
                "Which conduction finding is annotated by the source dataset?",
                "conduction_classification",
                [
                    "first degree AV block",
                    "incomplete right bundle branch block",
                    "complete right bundle branch block",
                    "left anterior fascicular block",
                ],
            ),
            "MI": (
                "mi_pattern_annotation_question",
                "Which myocardial infarction pattern is annotated by the source dataset?",
                "mi_localization",
                [
                    "anterior myocardial infarction",
                    "inferior myocardial infarction",
                    "lateral myocardial infarction",
                    "anteroseptal myocardial infarction",
                ],
            ),
            "STTC": (
                "st_t_annotation_question",
                "Which ST/T finding is annotated by the source dataset?",
                "st_t_interpretation",
                [
                    "non-specific ST changes",
                    "non-diagnostic T abnormalities",
                    "digitalis-effect",
                    "non-specific ischemic",
                ],
            ),
            "HYP": (
                "hypertrophy_annotation_question",
                "Which hypertrophy finding is annotated by the source dataset?",
                "hypertrophy_recognition",
                [
                    "left ventricular hypertrophy",
                    "right ventricular hypertrophy",
                    "right atrial overload/enlargement",
                    "left atrial overload/enlargement",
                ],
            ),
        }
        question_type, prompt, skill_tag, distractors = question_details[diagnostic_class]
        return _question(
            question_type,
            prompt,
            statement["description"],
            distractors,
            skill_tag,
            difficulty_level,
        )

    rhythm_statement = next(
        (statement for statement in statements if statement.get("rhythm")),
        None,
    )
    if rhythm_statement:
        return _question(
            "rhythm_annotation_question",
            "Which rhythm is annotated by the source dataset?",
            rhythm_statement["description"],
            [
                "sinus rhythm",
                "atrial fibrillation",
                "atrial flutter",
                "sinus arrhythmia",
            ],
            "rhythm_identification",
            difficulty_level,
        )

    if source_metadata.get("pacemaker"):
        return _question(
            "pacemaker_question",
            "Does the source metadata indicate a pacemaker?",
            "Yes",
            ["Yes", "No", "Unclear"],
            "pacemaker_recognition",
            difficulty_level,
        )
    if source_metadata.get("extra_beats"):
        return _question(
            "extra_beats_question",
            "Does the source metadata indicate extra beats?",
            "Yes",
            ["Yes", "No", "Unclear"],
            "ectopy_recognition",
            difficulty_level,
        )
    return None


def build_questions(
    primary_label: str,
    difficulty_level: int | None,
    source_metadata: dict[str, Any] | None = None,
) -> list[QuestionSpec]:
    source_metadata = source_metadata or {}
    questions = [
        _question(
            "lead_identification_question",
            "Which lead is displayed in this strip?",
            "Lead II",
            ["Lead I", "Lead II", "Lead V1", "Lead V6"],
            "lead_identification",
            difficulty_level,
        ),
        _question(
            "paper_speed_question",
            "What paper speed is used for this rendered strip?",
            "25 mm/s",
            ["12.5 mm/s", "25 mm/s", "50 mm/s", "Unclear"],
            "paper_speed",
            difficulty_level,
        ),
        _question(
            "gain_calibration_question",
            "What gain is used for this rendered strip?",
            "10 mm/mV",
            ["5 mm/mV", "10 mm/mV", "20 mm/mV", "Unclear"],
            "gain_calibration",
            difficulty_level,
        ),
        _question(
            "source_dataset_question",
            "Which source dataset provides this ECG case?",
            "PTB-XL",
            ["PTB-XL", "MIT-BIH", "Chapman", "Unclear"],
            "source_provenance",
            difficulty_level,
        ),
    ]
    annotation_question = _annotation_question(
        primary_label,
        difficulty_level,
        source_metadata,
    )
    if annotation_question:
        questions.append(annotation_question)

    final_options = _unique_options(
        primary_label,
        [
            "normal_ecg",
            "conduction_disturbance",
            "st_t_wave_abnormality",
            "myocardial_infarction_pattern",
            "atrial_fibrillation",
            "hypertrophy",
            "unknown_or_unmapped",
        ],
    )
    questions.append(
        _question(
            "final_interpretation_question",
            "Which source-label educational category best matches this case?",
            primary_label,
            final_options,
            "final_interpretation",
            difficulty_level,
        )
    )
    return questions[:6]
