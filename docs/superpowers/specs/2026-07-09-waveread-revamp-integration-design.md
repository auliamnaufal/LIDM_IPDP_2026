# WAVEREAD Revamp Integration Design

## Goal

Integrate the existing WAVEREAD backend and the locally ingested 200-case PTB-XL sample into the `codex/figma-website-revamp` mobile interface without committing dataset files, rendered ECG strips, or the SQLite database.

## Architecture

The Next.js WAVEREAD route remains inside the revamped `MobileAppShell`. It becomes an API-driven client that requests one adaptive case and one structured question at a time from the existing FastAPI service.

The FastAPI service remains the source of truth for:

- PTB-XL case metadata and dataset labels.
- Rendered ECG media.
- Deterministic questions and explanations.
- Attempt scoring.
- Mastery updates.
- Adaptive case selection.
- Student and instructor analytics.

The frontend does not embed synthetic ECG paths or hard-coded diagnostic answers.

## Dataset Reuse

The existing local assets remain in their current configured locations:

- SQLite database: `data/waveread.sqlite3`
- PTB-XL source records: `data/ecg/raw/`
- Case metadata: `data/ecg/metadata/`
- Rendered strips: `storage/ecg-strips/`

These files remain ignored by Git. The application uses `WAVEREAD_DATABASE_URL`, `WAVEREAD_DATA_DIR`, and `WAVEREAD_RENDER_DIR` when overrides are required. No ingestion rerun is required when the existing database contains the 200 cases.

## Student Flow

1. The route loads an adaptive case for the active demo student.
2. The UI displays the source-backed ECG strip, case label metadata suitable for education, question prompt, and structured answer options.
3. The student submits one answer.
4. The backend scores the attempt and updates mastery.
5. The UI displays the score, missed skill tags, and deterministic educational explanation.
6. The student requests the next adaptive case.
7. Progress refreshes after each attempt.

The redesigned visual language, mobile navigation, spacing, typography, and cards remain intact.

## Media Delivery

Rendered ECG paths are exposed only through the controlled FastAPI media endpoint. The browser never receives local filesystem paths. The frontend resolves returned media URLs against the configured WAVEREAD API base.

## Runtime Configuration

Development uses:

- FastAPI at `http://127.0.0.1:8000`
- Next.js at `http://127.0.0.1:3000`
- `NEXT_PUBLIC_WAVEREAD_API_BASE=http://127.0.0.1:8000`

The backend permits the configured local frontend origin so browser requests work across development ports. Production origins remain configurable rather than unrestricted.

## Error Handling

- Empty database: show the ingestion instruction returned by the API.
- Backend unavailable: show a retryable connection state without replacing the ECG with synthetic data.
- Missing rendered image: show an explicit media-unavailable state.
- Failed submission: retain the selected answer and allow retry.
- Empty progress: render a valid new-student state.

## Safety

Every WAVEREAD state displays:

> For educational simulation only. Not for clinical diagnosis.

The UI describes dataset labels as educational ground truth and does not claim diagnostic AI or clinical interpretation.

## Testing

Backend verification covers API endpoints, adaptive selection, scoring, mastery, ingestion idempotency, label mapping, and rendering.

Frontend verification covers:

- Loading a dataset-backed case.
- Rendering the returned ECG media URL.
- Submitting a structured answer.
- Showing feedback and explanation.
- Loading the next adaptive case.
- Empty-dataset and backend-error states.
- Exact safety disclaimer.

The final integration must pass backend tests, frontend tests, and the Next.js production build.

## Git Integration

All current UI revamp edits are preserved. Commits are separated by intent where practical:

1. Integration design.
2. WAVEREAD backend, data pipeline, tests, and documentation.
3. Revamped dataset-backed WAVEREAD frontend and related UI changes.

Generated datasets, rendered strips, local database files, caches, and build outputs are not staged.
