from waveread.services.question_factory import build_questions


def test_question_factory_builds_safe_multi_question_sequence():
    questions = build_questions(
        "normal_ecg",
        1,
        source_metadata={
            "scp_statements": [
                {
                    "code": "SR",
                    "description": "sinus rhythm",
                    "rhythm": True,
                },
                {
                    "code": "NORM",
                    "description": "normal ECG",
                    "diagnostic_class": "NORM",
                },
            ],
        },
    )

    assert 4 <= len(questions) <= 6
    assert questions[-1].question_type == "final_interpretation_question"
    assert len({question.question_type for question in questions}) == len(questions)
    for question in questions:
        assert question.correct_answer["value"] in question.options
        assert len(question.options) == len(set(question.options))


def test_question_factory_adds_annotation_supported_rhythm_question():
    questions = build_questions(
        "atrial_fibrillation",
        3,
        source_metadata={
            "scp_statements": [
                {
                    "code": "AFIB",
                    "description": "atrial fibrillation",
                    "rhythm": True,
                },
            ],
        },
    )

    rhythm_question = next(
        question
        for question in questions
        if question.question_type == "rhythm_annotation_question"
    )

    assert rhythm_question.correct_answer == {"value": "atrial fibrillation"}
    assert rhythm_question.skill_tags == ["rhythm_identification"]


def test_question_factory_prioritizes_case_specific_diagnostic_annotation():
    questions = build_questions(
        "myocardial_infarction_pattern",
        4,
        source_metadata={
            "scp_statements": [
                {
                    "code": "SR",
                    "description": "sinus rhythm",
                    "rhythm": True,
                },
                {
                    "code": "ASMI",
                    "description": "anteroseptal myocardial infarction",
                    "diagnostic_class": "MI",
                },
            ],
        },
    )

    question_types = {question.question_type for question in questions}

    assert "mi_pattern_annotation_question" in question_types
    assert "rhythm_annotation_question" not in question_types
