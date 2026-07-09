import ast
import csv
import json
from pathlib import Path

import numpy as np

from waveread.config import WavereadSettings
from waveread.database import create_schema, session_scope
from waveread.models import EcgCase, WavereadQuestion
from waveread.services.ingestion import ingest_ptbxl, refresh_question_bank
from waveread.services.renderer import render_case_views


def test_renderer_creates_deterministic_svg_files(tmp_path):
    signal = np.zeros((100, 12), dtype=float)
    signal[10:12, 1] = 1.0

    paths = render_case_views(
        signal=signal,
        lead_names=["I", "II", "III", "aVR", "aVL", "aVF", "V1", "V2", "V3", "V4", "V5", "V6"],
        sampling_rate=100,
        source_dataset="ptb-xl",
        source_record_id="00001",
        output_dir=tmp_path,
    )

    assert paths.lead_ii_strip.name == "ptb-xl_00001_lead_ii_strip.svg"
    assert paths.twelve_lead.exists()
    assert paths.single_lead_zoom.exists()
    assert "Lead II" in paths.lead_ii_strip.read_text()


def test_ingestion_is_idempotent_and_preserves_source_metadata(tmp_path):
    raw_dir = tmp_path / "raw"
    raw_dir.mkdir()
    render_dir = tmp_path / "rendered"
    metadata_dir = tmp_path / "metadata"
    db_path = tmp_path / "waveread.sqlite3"
    database_url = f"sqlite:///{db_path}"
    create_schema(database_url)

    with (raw_dir / "ptbxl_database.csv").open("w", newline="") as csvfile:
        writer = csv.DictWriter(
            csvfile,
            fieldnames=["ecg_id", "filename_lr", "scp_codes", "age", "sex"],
        )
        writer.writeheader()
        writer.writerow({
            "ecg_id": "1",
            "filename_lr": "records100/00000/00001_lr",
            "scp_codes": "{'NORM': 100.0, 'SR': 100.0}",
            "age": "52",
            "sex": "0",
        })

    with (raw_dir / "scp_statements.csv").open("w", newline="") as csvfile:
        writer = csv.DictWriter(
            csvfile,
            fieldnames=["Unnamed: 0", "description", "diagnostic_class", "rhythm"],
        )
        writer.writeheader()
        writer.writerow({
            "Unnamed: 0": "NORM",
            "description": "Normal ECG",
            "diagnostic_class": "NORM",
            "rhythm": "",
        })
        writer.writerow({
            "Unnamed: 0": "SR",
            "description": "sinus rhythm",
            "diagnostic_class": "",
            "rhythm": "1",
        })

    def fake_reader(_record_path):
        return np.zeros((100, 12), dtype=float), {
            "fs": 100,
            "sig_name": ["I", "II", "III", "aVR", "aVL", "aVF", "V1", "V2", "V3", "V4", "V5", "V6"],
        }

    settings = WavereadSettings(
        data_dir=raw_dir,
        render_dir=render_dir,
        metadata_dir=metadata_dir,
        database_url=database_url,
        sample_size=200,
        enable_download=False,
    )

    first = ingest_ptbxl(settings=settings, sample_size=1, wfdb_reader=fake_reader)
    second = ingest_ptbxl(settings=settings, sample_size=1, wfdb_reader=fake_reader)

    assert first.created_cases == 1
    assert second.created_cases == 0
    assert second.updated_cases == 1

    with session_scope(database_url) as session:
        cases = session.query(EcgCase).all()
        assert len(cases) == 1
        assert cases[0].source_dataset == "ptb-xl"
        assert cases[0].source_record_id == "00001"
        assert cases[0].primary_label == "normal_ecg"
        assert json.loads(cases[0].skill_tags_json) == ["rate_calculation", "rhythm_regular", "p_wave_identification", "pr_interval", "qrs_width", "final_interpretation"]
        question_types = {
            question.question_type
            for question in session.query(WavereadQuestion).filter(
                WavereadQuestion.case_id == cases[0].id,
            )
        }
        assert len(question_types) == 6
        assert "rhythm_annotation_question" in question_types

    metadata = json.loads((metadata_dir / "ptb-xl_00001.json").read_text())
    assert metadata["educational_disclaimer"] == "For educational simulation only. Not for clinical diagnosis."
    assert ast.literal_eval("{'NORM': 100.0, 'SR': 100.0}")["NORM"] == 100.0

    refresh = refresh_question_bank(settings=settings, sample_size=1)

    assert refresh.updated_cases == 1
    assert refresh.question_count == 6
