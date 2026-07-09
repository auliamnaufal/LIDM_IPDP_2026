from fastapi.testclient import TestClient

from waveread.app import create_app
from waveread.database import create_schema, session_scope
from waveread.models import EcgCase, EcgSource, WavereadQuestion


def seed_case(database_url: str) -> None:
    create_schema(database_url)
    with session_scope(database_url) as session:
        source = EcgSource(
            name="ptb-xl",
            citation="Wagner et al., PTB-XL",
            license="PhysioNet credentialed access terms",
            source_url_or_reference="https://physionet.org/content/ptb-xl/",
        )
        session.add(source)
        session.flush()
        case = EcgCase(
            source_id=source.id,
            source_dataset="ptb-xl",
            source_record_id="00001",
            patient_age=52,
            patient_sex="unknown",
            sampling_rate=100,
            duration_seconds=10.0,
            lead_count=12,
            primary_label="normal_ecg",
            secondary_labels_json="[]",
            difficulty_level=1,
            skill_tags_json='["rate_calculation", "rhythm_regular", "p_wave_identification"]',
            explanation="Educational explanation: This ECG is labeled as normal in the source dataset. For educational simulation only. Not for clinical diagnosis.",
            signal_path=None,
            lead_ii_strip_path="/media/waveread/ptb-xl_00001_lead_ii_strip.svg",
            twelve_lead_path="/media/waveread/ptb-xl_00001_twelve_lead.svg",
            single_lead_zoom_path="/media/waveread/ptb-xl_00001_single_lead_zoom.svg",
            is_expert_validated=True,
        )
        session.add(case)
        session.flush()
        session.add(WavereadQuestion(
            case_id=case.id,
            question_type="p_wave_question",
            prompt="Are consistent P waves visible before each QRS complex?",
            correct_answer_json='{"value": "Yes"}',
            options_json='["Yes", "No", "Unclear"]',
            rubric_json='{"error_tags": ["p_wave_identification"]}',
            skill_tags_json='["p_wave_identification"]',
            difficulty_level=1,
        ))
        session.add(WavereadQuestion(
            case_id=case.id,
            question_type="final_interpretation_question",
            prompt="Which source-label educational category best matches this case?",
            correct_answer_json='{"value": "normal_ecg"}',
            options_json='["normal_ecg", "conduction_disturbance"]',
            rubric_json='{"error_tags": ["final_interpretation"]}',
            skill_tags_json='["final_interpretation"]',
            difficulty_level=1,
        ))


def test_api_lists_cases_returns_next_case_and_scores_attempt(tmp_path):
    database_url = f"sqlite:///{tmp_path / 'api.sqlite3'}"
    seed_case(database_url)
    client = TestClient(create_app(database_url=database_url))

    cases = client.get("/api/waveread/cases").json()
    assert cases["items"][0]["source_dataset"] == "ptb-xl"
    assert cases["educational_disclaimer"] == "For educational simulation only. Not for clinical diagnosis."

    next_case = client.get("/api/waveread/next-case", params={"user_id": "student-1"}).json()
    assert next_case["case"]["id"] == cases["items"][0]["id"]
    assert [question["question_type"] for question in next_case["questions"]] == [
        "p_wave_question",
        "final_interpretation_question",
    ]

    scored = client.post("/api/waveread/attempts", json={
        "user_id": "student-1",
        "case_id": next_case["case"]["id"],
        "question_id": next_case["questions"][0]["id"],
        "answer": {"value": "No"},
        "response_time_seconds": 42,
    }).json()
    assert scored["score"] == 0
    assert scored["error_tags"] == ["p_wave_identification"]

    progress = client.get("/api/waveread/progress/me", params={"user_id": "student-1"}).json()
    assert progress["mastery"][0]["skill_tag"] == "p_wave_identification"
    assert progress["mastery"][0]["mastery_score"] == 0.43

    overview = client.get("/api/waveread/instructor/overview").json()
    assert overview["total_attempts"] == 1
    assert overview["most_common_error_tags"][0]["error_tag"] == "p_wave_identification"


def test_api_returns_clear_message_when_no_cases_exist(tmp_path):
    database_url = f"sqlite:///{tmp_path / 'empty.sqlite3'}"
    create_schema(database_url)
    client = TestClient(create_app(database_url=database_url))

    response = client.get("/api/waveread/next-case")

    assert response.status_code == 404
    assert response.json()["detail"] == "No WAVEREAD cases available. Run the ingestion command first."


def test_api_allows_configured_local_frontend_origin(tmp_path, monkeypatch):
    monkeypatch.setenv(
        "WAVEREAD_ALLOWED_ORIGINS",
        "http://127.0.0.1:3000,http://localhost:3000",
    )
    client = TestClient(create_app(database_url=f"sqlite:///{tmp_path / 'cors.sqlite3'}"))

    response = client.options(
        "/api/waveread/next-case",
        headers={
            "Origin": "http://127.0.0.1:3000",
            "Access-Control-Request-Method": "GET",
        },
    )

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://127.0.0.1:3000"
