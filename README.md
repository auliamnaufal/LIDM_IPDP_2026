# CARDIOVERSE

CARDIOVERSE is an educational cardiovascular learning prototype. The repository now contains:

- `cardioverse_webapp/`: Next.js frontend prototype.
- `waveread/`: FastAPI + SQLite WAVEREAD backend for ECG interpretation drills.
- `migrations/001_waveread_schema.sql`: SQL schema equivalent for deployments without an ORM migration tool.

## Install dependencies

```bash
python3 -m pip install -r requirements.txt
cd cardioverse_webapp
npm install
```

## Run WAVEREAD backend

```bash
python3 -m waveread.ingest_ptbxl --sample-size 200
python3 -m waveread.refresh_questions --sample-size 200
uvicorn waveread.app:app --reload
```

Set `WAVEREAD_DATA_DIR` to a local PTB-XL folder containing `ptbxl_database.csv` and WFDB records. Dataset download is opt-in with `WAVEREAD_ENABLE_DOWNLOAD=true` or `--enable-download`.
Use `refresh_questions` after question-bank changes; it updates 4–6 questions per existing case without rerendering ECG strips.

## Run frontend

```bash
cd cardioverse_webapp
NEXT_PUBLIC_WAVEREAD_API_BASE=http://localhost:8000 npm run dev
```

Open `/prototype/mahasiswa/waveread`.

## Tests

```bash
python3 -m pytest tests/waveread -q
cd cardioverse_webapp && npm test
```

Safety rule: WAVEREAD is for educational simulation only, not for clinical diagnosis.
