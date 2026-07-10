# CARDIOVERSE Docker Postgres Deployment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make CARDIOVERSE easy to deploy with Docker Compose using Postgres while preserving the current frontend behavior, WAVEREAD API contracts, ingestion flow, and rendered ECG asset handling.

**Architecture:** Keep the repository as two application services plus deployment assets: a Next.js frontend, a FastAPI backend, and a Postgres service in Docker Compose. Preserve current filesystem-based ECG asset generation and media serving, but make persistence explicit through root-level bind mounts that match the backend’s runtime paths and a Postgres-backed deployment configuration.

**Tech Stack:** Next.js 15, React 19, FastAPI, SQLAlchemy 2, Postgres 17, psycopg 3, Docker Compose, Vitest, pytest

## Global Constraints

- Keep the frontend and backend as separate services.
- Make Docker the primary deployment path.
- Make Postgres the primary deployment database.
- Preserve current features, API contracts, and rendered-media behavior.
- Keep SQLite and local folders available for lightweight local development outside Docker.
- Make persistent data paths explicit and volume-friendly.
- Avoid premature additions such as reverse proxies or auth systems.
- No auth implementation in this phase.
- No object storage implementation in this phase.
- No API redesign in this phase.
- No reverse proxy in this phase.
- No feature additions to WAVEREAD or the frontend in this phase.

---

### Task 1: Make WAVEREAD Database Setup Postgres-Ready Without Breaking SQLite

**Files:**
- Create: `tests/waveread/test_database.py`
- Modify: `requirements.txt`
- Modify: `waveread/database.py`
- Test: `tests/waveread/test_database.py`
- Test: `tests/waveread/test_api.py`

**Interfaces:**
- Consumes: `waveread.database.make_engine(database_url: str)`, `waveread.database.create_schema(database_url: str)`, `waveread.app.create_app(database_url: str | None = None)`
- Produces: `waveread.database.make_engine(database_url: str) -> Engine` that supports `sqlite:///...` and `postgresql+psycopg://...`, `waveread.database.create_schema(database_url: str) -> None` with unchanged startup behavior

- [ ] **Step 1: Write the failing database portability tests**

```python
from waveread.database import create_schema, make_engine


def test_create_schema_initializes_sqlite_file_in_nested_directory(tmp_path):
    db_path = tmp_path / "nested" / "waveread.sqlite3"

    create_schema(f"sqlite:///{db_path}")

    assert db_path.parent.exists()
    assert db_path.exists()


def test_make_engine_accepts_postgres_psycopg_urls_without_connecting():
    engine = make_engine(
        "postgresql+psycopg://cardioverse:secret@localhost:5432/cardioverse"
    )

    assert engine.url.drivername == "postgresql+psycopg"
    assert engine.url.host == "localhost"
    assert engine.pool._pre_ping is True
```

- [ ] **Step 2: Run the new tests to verify they fail**

Run: `python3 -m pytest tests/waveread/test_database.py -v`

Expected: FAIL with `ModuleNotFoundError: No module named 'psycopg'` or a failed assertion showing the Postgres engine is not yet configured for deployment-safe behavior.

- [ ] **Step 3: Implement the database portability changes**

Update `requirements.txt` to add a Postgres driver:

```text
fastapi>=0.115,<1
httpx>=0.28,<1
matplotlib>=3.8,<4
numpy>=1.26,<3
pandas>=2.2,<3
psycopg[binary]>=3.2,<4
pytest>=8.3,<9
sqlalchemy>=2.0,<3
uvicorn>=0.30,<1
wfdb>=4.1,<5
```

Update `waveread/database.py` so SQLite keeps its current behavior and non-SQLite engines become deployment-safe:

```python
from __future__ import annotations

from contextlib import contextmanager
from functools import lru_cache
from pathlib import Path
from typing import Iterator

from sqlalchemy import Engine, create_engine
from sqlalchemy.orm import Session, sessionmaker

from waveread.models import Base


def _ensure_sqlite_parent(database_url: str) -> None:
    if database_url.startswith("sqlite:///"):
        db_path = Path(database_url.replace("sqlite:///", "", 1))
        if db_path.parent != Path("."):
            db_path.parent.mkdir(parents=True, exist_ok=True)


def _engine_options(database_url: str) -> dict:
    if database_url.startswith("sqlite"):
        return {"connect_args": {"check_same_thread": False}}
    return {"pool_pre_ping": True}


@lru_cache(maxsize=None)
def _cached_engine(database_url: str) -> Engine:
    return create_engine(database_url, **_engine_options(database_url))


def make_engine(database_url: str) -> Engine:
    _ensure_sqlite_parent(database_url)
    return _cached_engine(database_url)


def create_schema(database_url: str) -> None:
    engine = make_engine(database_url)
    Base.metadata.create_all(engine)


@contextmanager
def session_scope(database_url: str) -> Iterator[Session]:
    engine = make_engine(database_url)
    SessionLocal = sessionmaker(bind=engine, expire_on_commit=False)
    session = SessionLocal()
    try:
        yield session
        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()
```

- [ ] **Step 4: Run the backend tests to verify the behavior stays intact**

Run: `python3 -m pytest tests/waveread/test_database.py tests/waveread/test_api.py -v`

Expected: PASS with the new Postgres portability test green and the existing API behavior unchanged.

- [ ] **Step 5: Commit**

```bash
git add requirements.txt waveread/database.py tests/waveread/test_database.py
git commit -m "feat: add Postgres-ready WAVEREAD database setup"
```

### Task 2: Add Docker Compose, Runtime Paths, and Deployment File Layout

**Files:**
- Create: `backend.Dockerfile`
- Create: `frontend.Dockerfile`
- Create: `docker-compose.yml`
- Create: `.dockerignore`
- Create: `.env.example`
- Create: `data/ecg/raw/.gitkeep`
- Create: `data/ecg/processed/.gitkeep`
- Create: `data/ecg/metadata/.gitkeep`
- Create: `storage/ecg-strips/.gitkeep`
- Test: `docker-compose.yml`

**Interfaces:**
- Consumes: `python3 -m waveread.ingest_ptbxl`, `python3 -m waveread.refresh_questions`, `uvicorn waveread.app:app`, `npm run build`, `npm run start`
- Produces: `docker compose up --build` workflow with public `frontend:3000`, public `backend:8000`, internal `postgres:5432`, and root-level bind mounts that match `WAVEREAD_*` path defaults

- [ ] **Step 1: Write the Docker Compose file and environment template first**

Create `.env.example` with deployment-safe defaults:

```dotenv
POSTGRES_DB=cardioverse
POSTGRES_USER=cardioverse
POSTGRES_PASSWORD=change-me
WAVEREAD_DATABASE_URL=postgresql+psycopg://cardioverse:change-me@postgres:5432/cardioverse
WAVEREAD_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
NEXT_PUBLIC_WAVEREAD_API_BASE=http://localhost:8000
WAVEREAD_SAMPLE_SIZE=200
```

Create `docker-compose.yml` around the current app split and root-level bind mounts:

```yaml
services:
  postgres:
    image: postgres:17-alpine
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${POSTGRES_DB:-cardioverse}
      POSTGRES_USER: ${POSTGRES_USER:-cardioverse}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:-change-me}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER:-cardioverse} -d ${POSTGRES_DB:-cardioverse}"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: .
      dockerfile: backend.Dockerfile
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
    environment:
      WAVEREAD_DATABASE_URL: ${WAVEREAD_DATABASE_URL:-postgresql+psycopg://cardioverse:change-me@postgres:5432/cardioverse}
      WAVEREAD_DATA_DIR: /app/data/ecg/raw
      WAVEREAD_PROCESSED_DIR: /app/data/ecg/processed
      WAVEREAD_METADATA_DIR: /app/data/ecg/metadata
      WAVEREAD_RENDER_DIR: /app/storage/ecg-strips
      WAVEREAD_SAMPLE_SIZE: ${WAVEREAD_SAMPLE_SIZE:-200}
      WAVEREAD_ALLOWED_ORIGINS: ${WAVEREAD_ALLOWED_ORIGINS:-http://localhost:3000,http://127.0.0.1:3000}
    ports:
      - "8000:8000"
    volumes:
      - ./data/ecg/raw:/app/data/ecg/raw
      - ./data/ecg/processed:/app/data/ecg/processed
      - ./data/ecg/metadata:/app/data/ecg/metadata
      - ./storage/ecg-strips:/app/storage/ecg-strips
    command: ["uvicorn", "waveread.app:app", "--host", "0.0.0.0", "--port", "8000"]

  frontend:
    build:
      context: .
      dockerfile: frontend.Dockerfile
      args:
        NEXT_PUBLIC_WAVEREAD_API_BASE: ${NEXT_PUBLIC_WAVEREAD_API_BASE:-http://localhost:8000}
    restart: unless-stopped
    depends_on:
      - backend
    environment:
      NEXT_PUBLIC_WAVEREAD_API_BASE: ${NEXT_PUBLIC_WAVEREAD_API_BASE:-http://localhost:8000}
    ports:
      - "3000:3000"

volumes:
  postgres_data:
```

- [ ] **Step 2: Try to build the services before the Dockerfiles exist**

Run: `docker compose build backend frontend`

Expected: FAIL with `failed to read dockerfile` because the compose file now references Dockerfiles that have not been created yet.

- [ ] **Step 3: Add the Dockerfiles, docker ignore rules, and root persistence directories**

Create `backend.Dockerfile`:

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

CMD ["uvicorn", "waveread.app:app", "--host", "0.0.0.0", "--port", "8000"]
```

Create `frontend.Dockerfile`:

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

CMD ["npm", "run", "start", "--", "-p", "3000"]
```

Create `.dockerignore`:

```text
.git
.gitignore
.pytest_cache
__pycache__
*.pyc
node_modules
cardioverse_webapp/node_modules
cardioverse_webapp/.next
coverage
dist
build
```

Create root-level persistence placeholders so Docker bind mounts line up with the backend defaults:

```text
data/ecg/raw/.gitkeep
data/ecg/processed/.gitkeep
data/ecg/metadata/.gitkeep
storage/ecg-strips/.gitkeep
```

- [ ] **Step 4: Re-run the Docker build and validate the compose file**

Run: `docker compose config`

Expected: PASS with resolved environment values and all three services visible.

Run: `docker compose build backend frontend`

Expected: PASS with both images built successfully.

- [ ] **Step 5: Commit**

```bash
git add .env.example .dockerignore backend.Dockerfile frontend.Dockerfile docker-compose.yml data/ecg/raw/.gitkeep data/ecg/processed/.gitkeep data/ecg/metadata/.gitkeep storage/ecg-strips/.gitkeep
git commit -m "feat: add Docker Compose deployment assets"
```

### Task 3: Write the Step-by-Step Deployment Guide and Align Existing Docs

**Files:**
- Create: `docs/DEPLOYMENT.md`
- Modify: `README.md`
- Modify: `cardioverse_webapp/README.md`
- Modify: `docs/WAVEREAD.md`
- Test: `README.md`
- Test: `docs/DEPLOYMENT.md`

**Interfaces:**
- Consumes: `docker compose up --build`, `docker compose exec backend python -m waveread.ingest_ptbxl --sample-size 200`, `docker compose exec backend python -m waveread.refresh_questions --sample-size 200`, `NEXT_PUBLIC_WAVEREAD_API_BASE`, `WAVEREAD_ALLOWED_ORIGINS`
- Produces: one reproducible deployment guide for local server-style deployment, plus aligned project docs that distinguish Docker deployment from lightweight local development

- [ ] **Step 1: Write the dedicated deployment guide**

Create `docs/DEPLOYMENT.md` with a concrete sequence:

````markdown
# CARDIOVERSE Deployment Guide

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
````

- [ ] **Step 2: Run a grep check before aligning the existing docs**

Run: `rg -n "docker compose|Postgres|DEPLOYMENT.md" README.md cardioverse_webapp/README.md docs/WAVEREAD.md`

Expected: FAIL or incomplete output, showing the current docs do not yet describe the Docker + Postgres deployment path consistently.

- [ ] **Step 3: Update the root README, frontend README, and WAVEREAD docs**

Update `README.md` so it leads with the Docker deployment path and keeps lightweight local development as a secondary option:

````markdown
## Deploy with Docker

```bash
cp .env.example .env
docker compose up --build -d
docker compose exec backend python -m waveread.ingest_ptbxl --sample-size 200
docker compose exec backend python -m waveread.refresh_questions --sample-size 200
```

See `docs/DEPLOYMENT.md` for the full deployment workflow.
````

Update `cardioverse_webapp/README.md` so frontend developers know the production-style path is Docker and the frontend still depends on `NEXT_PUBLIC_WAVEREAD_API_BASE`:

````markdown
## Menjalankan dengan Docker

Dari root repository:

```bash
cp .env.example .env
docker compose up --build -d
```

Frontend berjalan di `http://localhost:3000` dan backend di `http://localhost:8000`.
````

Update `docs/WAVEREAD.md` so the default persistent paths are the root-level Docker-mounted directories:

````markdown
Default local paths for Docker deployment:

- `data/ecg/raw/`
- `data/ecg/processed/`
- `data/ecg/metadata/`
- `storage/ecg-strips/`

For Docker deployment, run ingestion from the backend container:

```bash
docker compose exec backend python -m waveread.ingest_ptbxl --sample-size 200
docker compose exec backend python -m waveread.refresh_questions --sample-size 200
```
````

- [ ] **Step 4: Re-run the documentation grep and the existing test suites**

Run: `rg -n "docker compose|Postgres|DEPLOYMENT.md" README.md cardioverse_webapp/README.md docs/WAVEREAD.md docs/DEPLOYMENT.md`

Expected: PASS with all four documents referencing the Docker deployment path.

Run: `python3 -m pytest tests/waveread -q`

Expected: PASS.

Run: `cd cardioverse_webapp && npm test`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add README.md cardioverse_webapp/README.md docs/WAVEREAD.md docs/DEPLOYMENT.md
git commit -m "docs: add Docker deployment guide"
```

### Task 4: Verify the Containerized Runtime End-to-End

**Files:**
- Modify: `docs/DEPLOYMENT.md`
- Test: `docker-compose.yml`
- Test: `backend.Dockerfile`
- Test: `frontend.Dockerfile`

**Interfaces:**
- Consumes: `docker compose up --build -d`, `docker compose ps`, `docker compose exec backend python -m waveread.refresh_questions --sample-size 1`, `docker compose logs backend --tail=50`
- Produces: verified container boot flow and documented operational notes about what was and was not validated in the execution environment

- [ ] **Step 1: Start the stack without PTB-XL data and capture the expected empty-state behavior**

Run: `docker compose up --build -d`

Expected: PASS with `frontend`, `backend`, and `postgres` all starting.

Run: `docker compose ps`

Expected: PASS with the three services listed as `running` or `healthy`.

Run: `curl -i http://localhost:8000/api/waveread/next-case?user_id=demo-student`

Expected: `404` with `No WAVEREAD cases available. Run the ingestion command first.`

- [ ] **Step 2: If PTB-XL metadata is available locally, verify the ingestion commands**

Run: `test -f data/ecg/raw/ptbxl_database.csv`

Expected: PASS when PTB-XL metadata is available locally. If this check fails, skip the ingestion commands and add the verification note in Step 3.

Run: `docker compose exec backend python -m waveread.ingest_ptbxl --sample-size 10`

Expected: PASS with created or updated case counts when PTB-XL files are present.

Run: `docker compose exec backend python -m waveread.refresh_questions --sample-size 10`

Expected: PASS with updated case and question counts when PTB-XL files are present.

- [ ] **Step 3: Record any environment-specific verification limits directly in the deployment guide**

Append a short note to `docs/DEPLOYMENT.md` if PTB-XL was not present during verification:

```markdown
## Verification note

Container boot, API startup, and empty-state behavior were verified without bundled PTB-XL data. Ingestion and rendered-strip generation require local access to the PTB-XL files under `data/ecg/raw/`.
```

- [ ] **Step 4: Re-run final verification commands**

Run: `docker compose config`

Expected: PASS.

Run: `python3 -m pytest tests/waveread -q`

Expected: PASS.

Run: `cd cardioverse_webapp && npm test`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add docs/DEPLOYMENT.md
git commit -m "chore: verify Docker deployment flow"
```
