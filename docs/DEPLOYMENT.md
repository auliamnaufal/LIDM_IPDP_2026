# CARDIOVERSE Deployment Guide

For a temporary Railway-hosted demo deployment, see `docs/RAILWAY.md`.

## 1. Prepare the environment

```bash
cp .env.example .env
```

Update `.env`:

- `POSTGRES_PASSWORD` to a strong password
- `NEXT_PUBLIC_WAVEREAD_API_BASE` to your public backend URL
- `WAVEREAD_ALLOWED_ORIGINS` to your frontend origin

## 2. Build and start the containers

```bash
docker compose up --build -d
```

Frontend: `http://localhost:3000`  
Backend docs: `http://localhost:8000/docs`

## 3. Load the PTB-XL dataset

Copy PTB-XL files so this path exists on the host:

```text
data/ecg/raw/ptbxl_database.csv
```

WFDB record files must also live under `data/ecg/raw/`.

## 4. Ingest cases and render ECG strips

```bash
docker compose exec backend python -m waveread.ingest_ptbxl --sample-size 200
docker compose exec backend python -m waveread.refresh_questions --sample-size 200
```

## 5. Verify the running app

Open:

- `http://localhost:3000/prototype/mahasiswa/waveread`
- `http://localhost:8000/api/waveread/next-case?user_id=demo-student`

## 6. Ongoing operations

Restart services:

```bash
docker compose restart
```

Rebuild after code changes:

```bash
docker compose up --build -d
```

Stop services:

```bash
docker compose down
```

Stop services without deleting Postgres data:

- keep the `postgres_data` Docker volume
- keep the host directories under `data/` and `storage/`

## Verification note

Compose configuration, backend tests, and frontend tests were verified from this repository state. Live container startup and in-container ingestion still require a running Docker daemon on the host before `docker compose up --build -d` and the `docker compose exec backend ...` ingestion commands can be executed.
