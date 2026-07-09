from __future__ import annotations

import ast
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

import numpy as np
import pandas as pd

from waveread.config import EDUCATIONAL_DISCLAIMER, WavereadSettings
from waveread.database import create_schema, session_scope
from waveread.models import EcgCase, EcgSource, WavereadQuestion
from waveread.services.label_mapping import assign_difficulty, build_explanation, map_ptbxl_labels
from waveread.services.question_factory import build_questions
from waveread.services.renderer import render_case_views


PTBXL_CITATION = "Wagner P, Strodthoff N, Bousseljot RD, et al. PTB-XL, a large publicly available electrocardiography dataset. Scientific Data. 2020."
PTBXL_LICENSE = "PhysioNet credentialed access terms; review PTB-XL license before redistribution."
PTBXL_URL = "https://physionet.org/content/ptb-xl/"


@dataclass(frozen=True)
class IngestionResult:
    created_cases: int
    updated_cases: int
    skipped_cases: int
    message: str


@dataclass(frozen=True)
class QuestionRefreshResult:
    updated_cases: int
    skipped_cases: int
    question_count: int
    message: str


def _default_wfdb_reader(record_path: str):
    import wfdb

    return wfdb.rdsamp(record_path)


def _parse_scp_codes(raw_value: str | dict[str, float]) -> dict[str, float]:
    if isinstance(raw_value, dict):
        return {str(key): float(value) for key, value in raw_value.items()}
    parsed = ast.literal_eval(raw_value)
    return {str(key): float(value) for key, value in parsed.items()}


def _clean_metadata_value(value):
    if value is None or (not isinstance(value, (list, dict)) and pd.isna(value)):
        return None
    return value


def _metadata_flag(value) -> bool:
    cleaned = _clean_metadata_value(value)
    if cleaned is None:
        return False
    return str(cleaned).strip().lower() not in {"", "0", "false", "no", "none"}


def _load_scp_lookup(data_dir: Path) -> dict[str, dict]:
    statements_csv = data_dir / "scp_statements.csv"
    if not statements_csv.exists():
        return {}
    frame = pd.read_csv(statements_csv, index_col=0)
    return {
        str(code): {
            key: _clean_metadata_value(value)
            for key, value in values.items()
        }
        for code, values in frame.to_dict(orient="index").items()
    }


def _question_source_metadata(
    row: dict,
    scp_codes: dict[str, float],
    scp_lookup: dict[str, dict],
) -> dict:
    statements = []
    for code in scp_codes:
        details = scp_lookup.get(code, {})
        statements.append({
            "code": code,
            "description": str(details.get("description") or code),
            "diagnostic_class": details.get("diagnostic_class"),
            "diagnostic_subclass": details.get("diagnostic_subclass"),
            "rhythm": _metadata_flag(details.get("rhythm")),
            "form": _metadata_flag(details.get("form")),
        })
    return {
        "scp_codes": scp_codes,
        "scp_statements": statements,
        "heart_axis": _clean_metadata_value(row.get("heart_axis")),
        "infarction_stage1": _clean_metadata_value(row.get("infarction_stadium1")),
        "infarction_stage2": _clean_metadata_value(row.get("infarction_stadium2")),
        "pacemaker": _metadata_flag(row.get("pacemaker")),
        "extra_beats": _metadata_flag(row.get("extra_beats")),
    }


def _sex_label(raw_value) -> str | None:
    value = str(raw_value)
    if value == "0":
        return "unknown"
    if value == "1":
        return "male"
    if value == "2":
        return "female"
    return value if value and value != "nan" else None


def _source(session) -> EcgSource:
    source = session.query(EcgSource).filter(EcgSource.name == "ptb-xl").one_or_none()
    if source is not None:
        return source
    source = EcgSource(name="ptb-xl", citation=PTBXL_CITATION, license=PTBXL_LICENSE, source_url_or_reference=PTBXL_URL)
    session.add(source)
    session.flush()
    return source


def _upsert_questions(
    session,
    case: EcgCase,
    source_metadata: dict | None = None,
) -> int:
    existing = {question.question_type: question for question in case.questions}
    specs = build_questions(
        case.primary_label,
        case.difficulty_level,
        source_metadata=source_metadata,
    )
    retained_types = {spec.question_type for spec in specs}
    for question_type, question in existing.items():
        if question_type not in retained_types:
            session.delete(question)
    for spec in specs:
        payload = {
            "prompt": spec.prompt,
            "correct_answer_json": json.dumps(spec.correct_answer),
            "options_json": json.dumps(spec.options),
            "rubric_json": json.dumps(spec.rubric),
            "skill_tags_json": json.dumps(spec.skill_tags),
            "difficulty_level": spec.difficulty_level,
        }
        if spec.question_type in existing:
            for key, value in payload.items():
                setattr(existing[spec.question_type], key, value)
        else:
            session.add(WavereadQuestion(case_id=case.id, question_type=spec.question_type, **payload))
    return len(specs)


def refresh_question_bank(
    settings: WavereadSettings | None = None,
    sample_size: int | None = None,
) -> QuestionRefreshResult:
    settings = settings or WavereadSettings.from_env()
    sample_size = sample_size or settings.sample_size
    database_csv = settings.data_dir / "ptbxl_database.csv"
    if not database_csv.exists():
        return QuestionRefreshResult(
            0,
            0,
            0,
            f"PTB-XL metadata not found at {database_csv}.",
        )

    create_schema(settings.database_url)
    frame = pd.read_csv(database_csv).head(sample_size)
    scp_lookup = _load_scp_lookup(settings.data_dir)
    updated_cases = 0
    skipped_cases = 0
    question_count = 0
    with session_scope(settings.database_url) as session:
        for row in frame.to_dict(orient="records"):
            record_id = str(row.get("ecg_id", "")).zfill(5)
            case = session.query(EcgCase).filter(
                EcgCase.source_dataset == "ptb-xl",
                EcgCase.source_record_id == record_id,
            ).one_or_none()
            if case is None:
                skipped_cases += 1
                continue
            scp_codes = _parse_scp_codes(row.get("scp_codes", "{}"))
            source_metadata = _question_source_metadata(row, scp_codes, scp_lookup)
            question_count += _upsert_questions(
                session,
                case,
                source_metadata=source_metadata,
            )
            updated_cases += 1
    return QuestionRefreshResult(
        updated_cases,
        skipped_cases,
        question_count,
        f"Refreshed questions for {updated_cases} PTB-XL cases without rendering waveforms.",
    )


def ingest_ptbxl(
    settings: WavereadSettings | None = None,
    sample_size: int | None = None,
    wfdb_reader: Callable[[str], tuple[np.ndarray, dict]] | None = None,
) -> IngestionResult:
    settings = settings or WavereadSettings.from_env()
    sample_size = sample_size or settings.sample_size
    wfdb_reader = wfdb_reader or _default_wfdb_reader
    database_csv = settings.data_dir / "ptbxl_database.csv"
    if not database_csv.exists():
        if settings.enable_download:
            try:
                import wfdb

                settings.data_dir.mkdir(parents=True, exist_ok=True)
                wfdb.dl_database("ptb-xl", dl_dir=str(settings.data_dir))
            except Exception as exc:
                return IngestionResult(0, 0, 0, f"PTB-XL download/access failed: {exc}. Manually download PTB-XL from {PTBXL_URL}, place ptbxl_database.csv and WFDB records in {settings.data_dir}, or set WAVEREAD_DATA_DIR.")
            if not database_csv.exists():
                return IngestionResult(0, 0, 0, f"PTB-XL download did not create {database_csv}. Manually download PTB-XL from {PTBXL_URL}.")
        return IngestionResult(0, 0, 0, f"PTB-XL files not found at {settings.data_dir}. Download PTB-XL from {PTBXL_URL}, place ptbxl_database.csv and WFDB records in this folder, or set WAVEREAD_DATA_DIR.")

    settings.render_dir.mkdir(parents=True, exist_ok=True)
    settings.metadata_dir.mkdir(parents=True, exist_ok=True)
    create_schema(settings.database_url)

    frame = pd.read_csv(database_csv).head(sample_size)
    scp_lookup = _load_scp_lookup(settings.data_dir)
    created = 0
    updated = 0
    skipped = 0
    with session_scope(settings.database_url) as session:
        source = _source(session)
        for row in frame.to_dict(orient="records"):
            record_id = str(row.get("ecg_id", "")).zfill(5)
            record_path = settings.data_dir / str(row.get("filename_lr"))
            try:
                signal, fields = wfdb_reader(str(record_path))
            except Exception:
                skipped += 1
                continue
            signal = np.asarray(signal)
            sampling_rate = int(fields.get("fs", 100))
            lead_names = list(fields.get("sig_name", [f"Lead {index + 1}" for index in range(signal.shape[1])]))
            scp_codes = _parse_scp_codes(row.get("scp_codes", "{}"))
            mapped = map_ptbxl_labels(scp_codes)
            source_metadata = _question_source_metadata(row, scp_codes, scp_lookup)
            difficulty = assign_difficulty(mapped.primary_label, mapped.secondary_labels)
            explanation = build_explanation(mapped.primary_label, mapped.skill_tags)
            rendered = render_case_views(signal, lead_names, sampling_rate, "ptb-xl", record_id, settings.render_dir)
            existing = session.query(EcgCase).filter(EcgCase.source_dataset == "ptb-xl", EcgCase.source_record_id == record_id).one_or_none()
            values = {
                "source_id": source.id,
                "source_dataset": "ptb-xl",
                "source_record_id": record_id,
                "patient_age": None if pd.isna(row.get("age")) else int(float(row.get("age"))),
                "patient_sex": _sex_label(row.get("sex")),
                "sampling_rate": sampling_rate,
                "duration_seconds": round(signal.shape[0] / sampling_rate, 3),
                "lead_count": signal.shape[1],
                "primary_label": mapped.primary_label,
                "secondary_labels_json": json.dumps(mapped.secondary_labels),
                "difficulty_level": difficulty,
                "skill_tags_json": json.dumps(mapped.skill_tags),
                "explanation": explanation,
                "signal_path": str(record_path),
                "lead_ii_strip_path": str(rendered.lead_ii_strip),
                "twelve_lead_path": str(rendered.twelve_lead),
                "single_lead_zoom_path": str(rendered.single_lead_zoom),
                "is_expert_validated": True,
            }
            if existing is None:
                case = EcgCase(**values)
                session.add(case)
                session.flush()
                created += 1
            else:
                case = existing
                for key, value in values.items():
                    setattr(case, key, value)
                updated += 1
            _upsert_questions(session, case, source_metadata=source_metadata)
            metadata = {
                "source_dataset": "ptb-xl",
                "source_record_id": record_id,
                "sampling_rate": sampling_rate,
                "duration_seconds": round(signal.shape[0] / sampling_rate, 3),
                "lead_count": signal.shape[1],
                "primary_label": mapped.primary_label,
                "secondary_labels": mapped.secondary_labels,
                "difficulty_level": difficulty,
                "skill_tags": mapped.skill_tags,
                "source_annotations": source_metadata,
                "rendered_paths": {
                    "lead_ii_strip": str(rendered.lead_ii_strip),
                    "twelve_lead": str(rendered.twelve_lead),
                    "single_lead_zoom": str(rendered.single_lead_zoom),
                },
                "is_expert_validated": True,
                "label_source": mapped.label_source,
                "citation": PTBXL_CITATION,
                "license": PTBXL_LICENSE,
                "educational_disclaimer": EDUCATIONAL_DISCLAIMER,
            }
            (settings.metadata_dir / f"ptb-xl_{record_id}.json").write_text(json.dumps(metadata, indent=2))
    return IngestionResult(created, updated, skipped, f"Processed {created + updated} PTB-XL records in sample mode.")
