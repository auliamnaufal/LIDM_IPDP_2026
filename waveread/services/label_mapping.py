from __future__ import annotations

from dataclasses import dataclass

from waveread.config import EDUCATIONAL_DISCLAIMER


SKILL_TAGS = {
    "rate_calculation",
    "rhythm_regular",
    "p_wave_identification",
    "pr_interval",
    "qrs_width",
    "st_segment",
    "t_wave",
    "final_interpretation",
    "emergency_recognition",
}

CODE_TO_LABEL = {
    "NORM": "normal_ecg",
    "IMI": "myocardial_infarction_pattern",
    "AMI": "myocardial_infarction_pattern",
    "ASMI": "myocardial_infarction_pattern",
    "ILMI": "myocardial_infarction_pattern",
    "STTC": "st_t_wave_abnormality",
    "NST_": "st_t_wave_abnormality",
    "ISC_": "st_t_wave_abnormality",
    "LAFB": "conduction_disturbance",
    "IRBBB": "conduction_disturbance",
    "CRBBB": "conduction_disturbance",
    "CLBBB": "conduction_disturbance",
    "LVH": "hypertrophy",
    "RVH": "hypertrophy",
    "AFIB": "atrial_fibrillation",
    "SBRAD": "sinus_bradycardia",
    "STACH": "sinus_tachycardia",
    "PVC": "premature_ventricular_complex",
    "SVARR": "other_arrhythmia",
}

LABEL_SKILLS = {
    "normal_ecg": ["rate_calculation", "rhythm_regular", "p_wave_identification", "pr_interval", "qrs_width", "final_interpretation"],
    "myocardial_infarction_pattern": ["st_segment", "t_wave", "final_interpretation", "emergency_recognition"],
    "st_t_wave_abnormality": ["st_segment", "t_wave", "final_interpretation"],
    "conduction_disturbance": ["qrs_width", "pr_interval", "final_interpretation"],
    "hypertrophy": ["qrs_width", "final_interpretation"],
    "atrial_fibrillation": ["rhythm_regular", "p_wave_identification", "final_interpretation"],
    "sinus_bradycardia": ["rate_calculation", "rhythm_regular", "p_wave_identification"],
    "sinus_tachycardia": ["rate_calculation", "rhythm_regular", "p_wave_identification"],
    "premature_ventricular_complex": ["rhythm_regular", "qrs_width", "final_interpretation"],
    "other_arrhythmia": ["rhythm_regular", "p_wave_identification", "final_interpretation"],
    "unknown_or_unmapped": ["final_interpretation"],
}

LABEL_PRIORITY = [
    "atrial_fibrillation",
    "myocardial_infarction_pattern",
    "st_t_wave_abnormality",
    "conduction_disturbance",
    "hypertrophy",
    "sinus_bradycardia",
    "sinus_tachycardia",
    "premature_ventricular_complex",
    "other_arrhythmia",
    "normal_ecg",
    "unknown_or_unmapped",
]


@dataclass(frozen=True)
class MappedLabels:
    primary_label: str
    secondary_labels: list[str]
    skill_tags: list[str]
    label_source: str


def map_ptbxl_labels(scp_codes: dict[str, float | int]) -> MappedLabels:
    """Map PTB-XL SCP labels to beginner educational categories without inventing diagnoses."""
    labels = {CODE_TO_LABEL.get(code, "unknown_or_unmapped") for code in scp_codes}
    primary = next((label for label in LABEL_PRIORITY if label in labels), "unknown_or_unmapped")
    secondary = sorted(label for label in labels if label != primary)
    skill_tags: list[str] = []
    for label in [primary, *secondary]:
        for tag in LABEL_SKILLS.get(label, ["final_interpretation"]):
            if tag not in skill_tags:
                skill_tags.append(tag)
    return MappedLabels(
        primary_label=primary,
        secondary_labels=secondary,
        skill_tags=skill_tags,
        label_source="PTB-XL scp_codes",
    )


def assign_difficulty(primary_label: str, secondary_labels: list[str]) -> int | None:
    if len(secondary_labels) > 1:
        return 5
    if primary_label == "normal_ecg":
        return 1
    if primary_label in {"sinus_bradycardia", "sinus_tachycardia"}:
        return 2
    if primary_label in {"atrial_fibrillation", "conduction_disturbance", "hypertrophy"}:
        return 3
    if primary_label in {"st_t_wave_abnormality", "myocardial_infarction_pattern"}:
        return 5 if secondary_labels else 4
    if primary_label in {"premature_ventricular_complex", "other_arrhythmia"}:
        return 3
    return None


def build_explanation(primary_label: str, skill_tags: list[str]) -> str:
    """Build deterministic educational feedback from source labels and skill tags only."""
    if primary_label == "atrial_fibrillation":
        body = "This rhythm is commonly associated with irregular R-R intervals and absent consistent P waves. Review rhythm regularity and P-wave identification."
    elif primary_label == "normal_ecg":
        body = "This ECG is labeled as normal in the source dataset. Practice confirming rate, regularity, P waves, PR interval, and QRS width."
    elif primary_label == "myocardial_infarction_pattern":
        body = "This ECG has a myocardial infarction pattern label in the source dataset. Review ST-segment, T-wave, and emergency-recognition skills."
    elif primary_label == "st_t_wave_abnormality":
        body = "This ECG has an ST/T abnormality label in the source dataset. Review ST-segment and T-wave morphology."
    elif primary_label == "conduction_disturbance":
        body = "This ECG has a conduction disturbance label in the source dataset. Review PR interval and QRS width."
    else:
        body = f"This ECG is labeled as {primary_label.replace('_', ' ')} in the source dataset. Review {', '.join(skill_tags)}."
    return f"Educational explanation: {body} {EDUCATIONAL_DISCLAIMER}"
