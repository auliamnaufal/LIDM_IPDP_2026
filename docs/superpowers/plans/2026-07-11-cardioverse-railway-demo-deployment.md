# CARDIOVERSE Railway Demo Deployment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make CARDIOVERSE deployable to Railway as a temporary demo using a 10-20 case PTB-XL sample while preserving current frontend behavior, backend API contracts, the Docker/VPS deployment path, and Postgres-backed operation.

**Architecture:** Keep the existing split between frontend and backend services, retain Postgres as the deployment database, and add only the minimum runtime changes Railway needs: env-driven port binding and dashboard-oriented deployment documentation. Preserve the current Docker setup and use a manual post-deploy seed workflow for the demo dataset rather than coupling ingestion to service startup.

**Tech Stack:** Next.js 15, React 19, FastAPI, SQLAlchemy 2, Postgres, Docker, Railway dashboard deployment, Vitest, pytest

## Global Constraints

- Deploy the current project to Railway for a short-lived demo.
- Limit the demo dataset to 10-20 PTB-XL cases.
- Preserve current frontend and backend behavior.
- Keep the existing Docker/VPS deployment path working.
- Keep Postgres as the deployment database.
- Minimize code changes to what Railway actually requires.
- Use the Railway dashboard workflow rather than a CLI automation workflow.
- No production-scale Railway architecture.
- No full-dataset PTB-XL hosting in Railway.
- No auth implementation.
- No object storage implementation in this phase.
- No major deployment automation beyond documentation.
- No API redesign.

---

### Task 1: Make Backend and Frontend Runtimes Honor Railway `PORT`

**Files:**
- Create: `tests/waveread/test_runtime_config.py`
- Modify: `backend.Dockerfile`
- Modify: `frontend.Dockerfile`
- Modify: `cardioverse_webapp/package.json`
- Test: `tests/waveread/test_runtime_config.py`
- Test: `docker-compose.yml`

**Interfaces:**
- Consumes: `uvicorn waveread.app:app`, `npm run start`, Railway `PORT` environment variable, local Docker port defaults
- Produces: backend runtime command that binds to `PORT` or falls back to `8000`, frontend runtime command that binds to `PORT` or falls back to `3000`, unchanged local Docker behavior

- [ ] **Step 1: Write the failing backend runtime config test**

Create `tests/waveread/test_runtime_config.py`:

```python
def test_backend_dockerfile_uses_port_environment_variable():
    with open("backend.Dockerfile", "r", encoding="ascii") as handle:
        dockerfile = handle.read()

    assert "PORT" in dockerfile
    assert 'CMD ["sh", "-c", "uvicorn waveread.app:app --host 0.0.0.0 --port ${PORT:-8000}"]' in dockerfile
    assert "sh -c" in dockerfile
```

- [ ] **Step 2: Run the new test to verify it fails**

Run: `python3 -m pytest tests/waveread/test_runtime_config.py -v`

Expected: FAIL because the backend Dockerfile still hardcodes `8000` and does not yet use `PORT`.

- [ ] **Step 3: Implement the minimal runtime `PORT` compatibility**

Update `backend.Dockerfile`:

```dockerfile
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

COPY waveread ./waveread
COPY migrations ./migrations
COPY README.md ./README.md

EXPOSE 8000

CMD ["sh", "-c", "uvicorn waveread.app:app --host 0.0.0.0 --port ${PORT:-8000}"]
```

Update `cardioverse_webapp/package.json` so production start accepts a passed `PORT`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start -p ${PORT:-3000}",
    "test": "vitest run"
  }
}
```

Update `frontend.Dockerfile`:

```dockerfile
FROM node:22-alpine AS deps

WORKDIR /app

COPY cardioverse_webapp/package.json cardioverse_webapp/package-lock.json ./
RUN npm ci

FROM node:22-alpine AS builder

WORKDIR /app

ARG NEXT_PUBLIC_WAVEREAD_API_BASE=http://localhost:8000
ENV NEXT_PUBLIC_WAVEREAD_API_BASE=${NEXT_PUBLIC_WAVEREAD_API_BASE}

COPY --from=deps /app/node_modules ./node_modules
COPY cardioverse_webapp ./
RUN npm run build

FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["sh", "-c", "npm run start"]
```

- [ ] **Step 4: Re-run the targeted test and Docker config validation**

Run: `python3 -m pytest tests/waveread/test_runtime_config.py -v`

Expected: PASS.

Run: `docker compose config`

Expected: PASS with backend and frontend still resolving cleanly in local Docker mode.

- [ ] **Step 5: Commit**

```bash
git add tests/waveread/test_runtime_config.py backend.Dockerfile frontend.Dockerfile cardioverse_webapp/package.json
git commit -m "feat: add Railway-compatible runtime port handling"
```

### Task 2: Support Railway Postgres Environment Wiring Without Breaking Existing Config

**Files:**
- Create: `tests/waveread/test_config.py`
- Modify: `waveread/config.py`
- Modify: `.env.example`
- Test: `tests/waveread/test_config.py`
- Test: `tests/waveread/test_api.py`

**Interfaces:**
- Consumes: `WAVEREAD_DATABASE_URL`, Railway `DATABASE_URL`, `WavereadSettings.from_env()`
- Produces: backend config that prefers explicit `WAVEREAD_DATABASE_URL` but can fall back to Railway `DATABASE_URL` for the demo deployment

- [ ] **Step 1: Write the failing config fallback tests**

Create `tests/waveread/test_config.py`:

```python
from waveread.config import WavereadSettings


def test_settings_use_waveread_database_url_when_present(monkeypatch):
    monkeypatch.setenv("WAVEREAD_DATABASE_URL", "postgresql+psycopg://waveread:pw@db:5432/app")
    monkeypatch.setenv("DATABASE_URL", "postgresql://ignored:pw@db:5432/ignored")

    settings = WavereadSettings.from_env()

    assert settings.database_url == "postgresql+psycopg://waveread:pw@db:5432/app"


def test_settings_fall_back_to_railway_database_url(monkeypatch):
    monkeypatch.delenv("WAVEREAD_DATABASE_URL", raising=False)
    monkeypatch.setenv("DATABASE_URL", "postgresql://railway:pw@db:5432/railway")

    settings = WavereadSettings.from_env()

    assert settings.database_url == "postgresql://railway:pw@db:5432/railway"
```

- [ ] **Step 2: Run the new config tests to verify they fail**

Run: `python3 -m pytest tests/waveread/test_config.py -v`

Expected: FAIL because `WavereadSettings.from_env()` currently ignores Railway `DATABASE_URL`.

- [ ] **Step 3: Implement the env fallback and update examples**

Update `waveread/config.py`:

```python
from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path


def _database_url_from_env() -> str:
    return os.getenv("WAVEREAD_DATABASE_URL") or os.getenv("DATABASE_URL", "sqlite:///data/waveread.sqlite3")


@dataclass(frozen=True)
class WavereadSettings:
    data_dir: Path = Path("data/ecg/raw")
    processed_dir: Path = Path("data/ecg/processed")
    render_dir: Path = Path("storage/ecg-strips")
    metadata_dir: Path = Path("data/ecg/metadata")
    database_url: str = "sqlite:///data/waveread.sqlite3"
    dataset_source: str = "ptb-xl"
    sample_size: int = 200
    enable_download: bool = False
    allowed_origins: tuple[str, ...] = (
        "http://127.0.0.1:3000",
        "http://localhost:3000",
    )

    @classmethod
    def from_env(cls) -> "WavereadSettings":
        allowed_origins = tuple(
            origin.strip()
            for origin in os.getenv(
                "WAVEREAD_ALLOWED_ORIGINS",
                "http://127.0.0.1:3000,http://localhost:3000",
            ).split(",")
            if origin.strip()
        )
        return cls(
            data_dir=Path(os.getenv("WAVEREAD_DATA_DIR", "data/ecg/raw")),
            processed_dir=Path(os.getenv("WAVEREAD_PROCESSED_DIR", "data/ecg/processed")),
            render_dir=Path(os.getenv("WAVEREAD_RENDER_DIR", "storage/ecg-strips")),
            metadata_dir=Path(os.getenv("WAVEREAD_METADATA_DIR", "data/ecg/metadata")),
            database_url=_database_url_from_env(),
            dataset_source=os.getenv("WAVEREAD_DATASET_SOURCE", "ptb-xl"),
            sample_size=int(os.getenv("WAVEREAD_SAMPLE_SIZE", "200")),
            enable_download=os.getenv("WAVEREAD_ENABLE_DOWNLOAD", "false").lower() in {"1", "true", "yes"},
            allowed_origins=allowed_origins,
        )
```

Update `.env.example` to make explicit that local Docker uses `WAVEREAD_DATABASE_URL` while Railway can supply `DATABASE_URL`:

```dotenv
POSTGRES_DB=cardioverse
POSTGRES_USER=cardioverse
POSTGRES_PASSWORD=change-me
WAVEREAD_DATABASE_URL=postgresql+psycopg://cardioverse:change-me@postgres:5432/cardioverse
WAVEREAD_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
NEXT_PUBLIC_WAVEREAD_API_BASE=http://localhost:8000
WAVEREAD_SAMPLE_SIZE=200
```

- [ ] **Step 4: Re-run the config and API tests**

Run: `python3 -m pytest tests/waveread/test_config.py tests/waveread/test_api.py -v`

Expected: PASS with Railway fallback behavior added and API behavior unchanged.

- [ ] **Step 5: Commit**

```bash
git add tests/waveread/test_config.py waveread/config.py .env.example
git commit -m "feat: support Railway database environment wiring"
```

### Task 3: Add Railway Dashboard Deployment Documentation and Demo Seeding Guide

**Files:**
- Create: `docs/RAILWAY.md`
- Modify: `README.md`
- Modify: `docs/DEPLOYMENT.md`
- Modify: `cardioverse_webapp/README.md`
- Modify: `docs/WAVEREAD.md`
- Test: `docs/RAILWAY.md`
- Test: `README.md`

**Interfaces:**
- Consumes: Railway dashboard deployment flow, `NEXT_PUBLIC_WAVEREAD_API_BASE`, `WAVEREAD_ALLOWED_ORIGINS`, `DATABASE_URL`, `python -m waveread.ingest_ptbxl --sample-size 10`, `python -m waveread.refresh_questions --sample-size 10`
- Produces: dashboard-oriented Railway deployment guide for frontend, backend, Postgres, env vars, and manual demo seeding

- [ ] **Step 1: Write the dedicated Railway guide**

Create `docs/RAILWAY.md`:

````markdown
# CARDIOVERSE Railway Demo Deployment

## 1. Create the Railway project

- Create a new Railway project
- Add a PostgreSQL database service

## 2. Create the backend service

- Add a new service from this repository
- Use `backend.Dockerfile`
- Set these environment variables:
  - `WAVEREAD_ALLOWED_ORIGINS=https://<frontend-service-domain>`
  - `WAVEREAD_SAMPLE_SIZE=10`
  - `WAVEREAD_DATA_DIR=/app/data/ecg/raw`
  - `WAVEREAD_PROCESSED_DIR=/app/data/ecg/processed`
  - `WAVEREAD_METADATA_DIR=/app/data/ecg/metadata`
  - `WAVEREAD_RENDER_DIR=/app/storage/ecg-strips`
- Let Railway provide `DATABASE_URL`

## 3. Create the frontend service

- Add a second service from this repository
- Use `frontend.Dockerfile`
- Set:
  - `NEXT_PUBLIC_WAVEREAD_API_BASE=https://<backend-service-domain>`

## 4. Deploy both services

- Trigger a deploy from the Railway dashboard
- Confirm both public URLs load

## 5. Seed the demo dataset

Open a backend shell or one-off command in Railway and run:

```bash
python -m waveread.ingest_ptbxl --sample-size 10
python -m waveread.refresh_questions --sample-size 10
```

## 6. Verify the demo

- Open the frontend Railway URL
- Open `/prototype/mahasiswa/waveread`
- Confirm the backend `/api/waveread/next-case?user_id=demo-student` returns a case

## 7. Notes

- This Railway setup is for a temporary demo, not the final production architecture
- If the environment is rebuilt, re-run the seed commands
````

- [ ] **Step 2: Run a grep check before updating the broader docs**

Run: `rg -n "Railway|RAILWAY.md|sample-size 10" README.md docs/DEPLOYMENT.md cardioverse_webapp/README.md docs/WAVEREAD.md`

Expected: FAIL or incomplete output because the current docs do not yet describe Railway deployment.

- [ ] **Step 3: Update the broader documentation**

Update `README.md` to reference Railway as a temporary demo deployment path:

````markdown
## Railway Demo Deployment

For a temporary demo deployment with 10-20 PTB-XL cases, see `docs/RAILWAY.md`.
````

Update `docs/DEPLOYMENT.md` to keep Docker/VPS as the primary guide but link to Railway:

````markdown
For a temporary Railway-hosted demo deployment, see `docs/RAILWAY.md`.
````

Update `cardioverse_webapp/README.md` to note the Railway frontend env:

````markdown
Untuk demo Railway sementara, gunakan `NEXT_PUBLIC_WAVEREAD_API_BASE` yang menunjuk ke URL backend Railway dan ikuti `docs/RAILWAY.md`.
````

Update `docs/WAVEREAD.md` to note the small Railway seed workflow:

````markdown
For Railway demo deployment, ingest a small sample:

```bash
python -m waveread.ingest_ptbxl --sample-size 10
python -m waveread.refresh_questions --sample-size 10
```
````

- [ ] **Step 4: Re-run docs grep and automated tests**

Run: `rg -n "Railway|RAILWAY.md|sample-size 10" README.md docs/DEPLOYMENT.md cardioverse_webapp/README.md docs/WAVEREAD.md docs/RAILWAY.md`

Expected: PASS with Railway references in all intended docs.

Run: `python3 -m pytest tests/waveread -q`

Expected: PASS.

Run: `cd cardioverse_webapp && npm test`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add docs/RAILWAY.md README.md docs/DEPLOYMENT.md cardioverse_webapp/README.md docs/WAVEREAD.md
git commit -m "docs: add Railway demo deployment guide"
```

### Task 4: Verify Railway-Compatible Runtime Still Works Locally

**Files:**
- Modify: `docs/RAILWAY.md`
- Test: `backend.Dockerfile`
- Test: `frontend.Dockerfile`
- Test: `docker-compose.yml`

**Interfaces:**
- Consumes: `docker compose up --build -d`, `docker compose ps`, `curl http://localhost:8000/api/waveread/next-case?user_id=demo-student`, `docker compose exec backend python -m waveread.ingest_ptbxl --sample-size 10`
- Produces: evidence that the new `PORT` handling did not break local Docker behavior and that the same runtime remains suitable for Railway dashboard deployment

- [ ] **Step 1: Start the local stack with the updated runtime changes**

Run: `docker compose up --build -d`

Expected: PASS with `postgres`, `backend`, and `frontend` starting successfully.

Run: `docker compose ps`

Expected: PASS with all services `Up` and Postgres `healthy`.

- [ ] **Step 2: Verify empty-state behavior before seeding**

Run: `curl -i 'http://localhost:8000/api/waveread/next-case?user_id=demo-student'`

Expected: `404` with `No WAVEREAD cases available. Run the ingestion command first.` when the database is fresh.

- [ ] **Step 3: Seed the 10-case demo sample and verify the live flow**

Run: `docker compose exec backend python -m waveread.ingest_ptbxl --sample-size 10`

Expected: PASS with created or updated counts.

Run: `docker compose exec backend python -m waveread.refresh_questions --sample-size 10`

Expected: PASS with updated cases and question counts.

Run: `curl -s 'http://localhost:8000/api/waveread/next-case?user_id=demo-student' | head -c 800`

Expected: PASS with a real PTB-XL case payload.

Run: `curl -sS -D - 'http://localhost:8000/api/waveread/media/ptb-xl_00001_lead_ii_strip.svg' -o /tmp/cardioverse_railway_check.svg`

Expected: PASS with `HTTP/1.1 200 OK`.

- [ ] **Step 4: Re-run final automated verification**

Run: `python3 -m pytest tests/waveread -q`

Expected: PASS.

Run: `cd cardioverse_webapp && npm test`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add docs/RAILWAY.md
git commit -m "chore: verify Railway-compatible local runtime"
```
