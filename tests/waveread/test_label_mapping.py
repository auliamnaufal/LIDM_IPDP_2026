from waveread.services.label_mapping import (
    EDUCATIONAL_DISCLAIMER,
    assign_difficulty,
    build_explanation,
    map_ptbxl_labels,
)


def test_maps_ptbxl_codes_to_beginner_labels_and_skills():
    mapped = map_ptbxl_labels({"AFIB": 100, "NORM": 20})

    assert mapped.primary_label == "atrial_fibrillation"
    assert "normal_ecg" in mapped.secondary_labels
    assert "rhythm_regular" in mapped.skill_tags
    assert "p_wave_identification" in mapped.skill_tags
    assert mapped.label_source == "PTB-XL scp_codes"


def test_assigns_difficulty_from_label_complexity():
    assert assign_difficulty("normal_ecg", []) == 1
    assert assign_difficulty("sinus_tachycardia", []) == 2
    assert assign_difficulty("conduction_disturbance", []) == 3
    assert assign_difficulty("myocardial_infarction_pattern", []) == 4
    assert assign_difficulty("st_t_wave_abnormality", ["hypertrophy"]) == 5


def test_build_explanation_uses_dataset_label_and_disclaimer():
    explanation = build_explanation("normal_ecg", ["rate_calculation"])

    assert "labeled as normal in the source dataset" in explanation
    assert EDUCATIONAL_DISCLAIMER in explanation
    assert "diagnosis product" not in explanation.lower()
