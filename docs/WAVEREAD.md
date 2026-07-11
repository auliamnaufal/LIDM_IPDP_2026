# WAVEREAD

WAVEREAD is CARDIOVERSE’s educational ECG interpretation drill module. It uses source dataset labels as ground truth, renders ECG strips from waveform records during ingestion, serves structured interpretation questions, scores attempts, updates skill mastery, and exposes instructor analytics.

Safety disclaimer shown in API/UI responses:

> For educational simulation only. Not for clinical diagnosis.

WAVEREAD does not train or claim a diagnostic AI model.

## Current Stack Integration

- Backend framework: FastAPI in `waveread/app.py`.
- Frontend framework: Next.js in `cardioverse_webapp/`.
- Database/ORM: SQLAlchemy with SQLite by default.
- Auth/user model: no server auth exists; endpoints accept `user_id` and default to `demo-student`.
- Test setup: `pytest` for WAVEREAD backend, Vitest for Next.js frontend.
- Storage pattern: generated ECG strips are stored under `storage/ecg-strips/` and served through `/api/waveread/media/{filename}`.
- API response format: JSON with explicit educational disclaimer fields where user-facing.

## Dataset Setup

Primary source: PTB-XL from PhysioNet.

Default local paths:

- `data/ecg/raw/`
- `data/ecg/processed/`
- `data/ecg/metadata/`
- `storage/ecg-strips/`

Default local paths for Docker deployment use the same root-level directories via bind mounts:

- `data/ecg/raw/`
- `data/ecg/processed/`
- `data/ecg/metadata/`
- `storage/ecg-strips/`

Only `.gitkeep` placeholders are committed. Downloaded waveforms, rendered strips, generated metadata, and SQLite files are ignored.

Place PTB-XL files so this exists:

```text
data/ecg/raw/ptbxl_database.csv
```

The PTB-XL `filename_lr` values must resolve under `data/ecg/raw/`.

## Ingestion

Run sample ingestion:

```bash
python3 -m waveread.ingest_ptbxl --sample-size 200
```

Refresh only the question bank after changing question rules:

```bash
python3 -m waveread.refresh_questions --sample-size 200
```

The refresh command reads local PTB-XL CSV metadata, replaces stale questions, and creates 4–6 eligible questions per existing case without loading waveform arrays or rendering SVG files.

Configuration:

- `WAVEREAD_DATA_DIR`
- `WAVEREAD_RENDER_DIR`
- `WAVEREAD_METADATA_DIR`
- `WAVEREAD_DATABASE_URL`
- `WAVEREAD_SAMPLE_SIZE`
- `WAVEREAD_DATASET_SOURCE`
- `WAVEREAD_ENABLE_DOWNLOAD`

If `ptbxl_database.csv` is missing, ingestion exits with manual setup instructions. If `--enable-download` or `WAVEREAD_ENABLE_DOWNLOAD=true` is used, WAVEREAD attempts WFDB-compatible PTB-XL access first and still exits gracefully on failure.

Ingestion is idempotent. `source_dataset + source_record_id` is unique, so reruns update existing cases and questions instead of duplicating them.

## ECG Rendering

Renderer: `waveread/services/renderer.py`.

Generated SVG views:

- `lead_ii_strip`
- `twelve_lead`
- `single_lead_zoom`

Renderer defaults:

- 25 mm/s paper-speed display annotation.
- 10 mm/mV gain display annotation.
- deterministic filenames: `{source_dataset}_{source_record_id}_{view}.svg`.
- no display server required (`matplotlib` Agg backend).

Rendering happens during ingestion, not request time.

## Label Ontology

Mapping lives in `waveread/services/label_mapping.py`.

Educational categories:

- `normal_ecg`
- `myocardial_infarction_pattern`
- `st_t_wave_abnormality`
- `conduction_disturbance`
- `hypertrophy`
- `atrial_fibrillation`
- `sinus_bradycardia`
- `sinus_tachycardia`
- `premature_ventricular_complex`
- `other_arrhythmia`
- `unknown_or_unmapped`

Skill tags:

- `rate_calculation`
- `rhythm_regular`
- `p_wave_identification`
- `pr_interval`
- `qrs_width`
- `st_segment`
- `t_wave`
- `final_interpretation`
- `emergency_recognition`

Explanations are deterministic and generated from mapped source labels plus skill tags. They do not use an LLM.

## Database Schema

SQLAlchemy models are in `waveread/models.py`.

Tables:

- `ecg_sources`
- `ecg_cases`
- `waveread_questions`
- `waveread_attempts`
- `waveread_mastery`

SQL equivalent: `migrations/001_waveread_schema.sql`.

## API Endpoints

Start backend:

```bash
uvicorn waveread.app:app --reload
```

For Docker deployment, run ingestion from the backend container:

```bash
docker compose exec backend python -m waveread.ingest_ptbxl --sample-size 200
docker compose exec backend python -m waveread.refresh_questions --sample-size 200
```

Endpoints:

- `GET /api/waveread/cases?page=&size=&label=&difficulty=&skill_tag=`
- `GET /api/waveread/cases/{case_id}`
- `GET /api/waveread/media/{filename}`
- `GET /api/waveread/next-case?user_id=&mode=adaptive|random|difficulty&difficulty=`
- `POST /api/waveread/attempts`
- `GET /api/waveread/progress/me?user_id=`
- `GET /api/waveread/instructor/overview`
- `GET /api/waveread/instructor/students/{user_id}`

`GET /api/waveread/next-case` returns one case and a `questions` array containing 4–6 ordered questions. The same strip remains active while the frontend submits each question separately.

Attempt body:

```json
{
  "user_id": "demo-student",
  "case_id": 1,
  "question_id": 1,
  "answer": { "value": "Yes" },
  "response_time_seconds": 42
}
```

If no cases exist, adaptive selection returns:

```json
{
  "detail": "No WAVEREAD cases available. Run the ingestion command first."
}
```

## Adaptive Algorithm

Selection is transparent and rule-based:

1. Load user mastery by skill tag.
2. Identify weaker case skills through average mastery.
3. Add recent error bonus for skill tags missed in recent attempts.
4. Prefer difficulty near the requested difficulty.
5. Penalize recently seen cases.
6. Serve difficulty 1–2 cases when there is no user history.

Priority:

```text
(1 - average mastery for case skills)
+ recent_error_bonus
+ difficulty_match_bonus
- recent_seen_penalty
```

## Scoring and Mastery

Scoring compares structured answer fields against stored correct answer JSON. It returns:

- `score`
- `is_correct`
- `error_tags`

Mastery uses:

```text
new_mastery = clamp(old_mastery + delta, 0, 1)
```

Deltas:

- correct: `+0.08`
- partial: `+0.03`
- incorrect: `-0.07`

Unknown mastery starts at `0.5`.

## Frontend

Route:

```text
cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx
```

Components:

- `EcgStripViewer`
- `WavereadQuestionForm`
- `WavereadFeedback`
- `WavereadProgress`
- `WavereadInstructorOverview`

Configure API URL:

```bash
NEXT_PUBLIC_WAVEREAD_API_BASE=http://localhost:8000
```

For Railway demo deployment, ingest a small sample:

```bash
python -m waveread.ingest_ptbxl --sample-size 10 --data-dir demo_data/ptbxl-sample
python -m waveread.refresh_questions --sample-size 10
```

## Tests

Backend:

```bash
python3 -m pytest tests/waveread -q
```

Frontend:

```bash
cd cardioverse_webapp
npm test
```

Coverage includes label mapping, difficulty, rendering, ingestion idempotency, scoring, mastery, adaptive selection, and API endpoints.

## Limitations

- PTB-XL files are not committed and must be downloaded separately.
- The MVP stores structured attempts with a demo `user_id`; production auth can replace that field later.
- The renderer outputs SVG only in this implementation; PNG fallback can be added by changing the `fig.savefig` format.
- Medical education mappings are intentionally conservative and configurable in code.

## Roadmap

- Add authenticated user binding.
- Add Alembic migrations if the broader backend adopts migration tooling.
- Add PNG fallback rendering.
- Add richer instructor cohort filters.
- Add media regeneration when a stored strip is missing and signal access is still available.
