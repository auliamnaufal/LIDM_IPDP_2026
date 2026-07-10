# CARDIOVERSE Docker Postgres Deployment Design

## Objective

Prepare CARDIOVERSE for easy deployment with Docker while preserving the current feature set, API behavior, ingestion flow, and frontend experience. The deployment path must support a future full backend expansion, including authentication and richer user data, without requiring a repo restructuring later.

## Current Project Context

The repository currently contains two deployable application units:

- `cardioverse_webapp/`: a Next.js frontend that consumes WAVEREAD API endpoints through `NEXT_PUBLIC_WAVEREAD_API_BASE`.
- `waveread/`: a FastAPI backend that ingests PTB-XL metadata, renders SVG ECG strips, persists cases/questions/attempts/mastery data, and serves those assets through `/api/waveread/media/{filename}`.

Current persistence assumptions are local-machine oriented:

- the backend defaults to SQLite via `WAVEREAD_DATABASE_URL=sqlite:///data/waveread.sqlite3`
- ECG input, metadata, processed output, and rendered strips live in local folders
- app startup creates schema automatically

These assumptions are acceptable for development but are weak for deployment and for the upcoming backend growth path.

## Design Goals

1. Keep the frontend and backend as separate services.
2. Make Docker the primary deployment path.
3. Make Postgres the primary deployment database.
4. Preserve current features, API contracts, and rendered-media behavior.
5. Keep SQLite and local folders available for lightweight local development outside Docker.
6. Make persistent data paths explicit and volume-friendly.
7. Avoid premature additions such as reverse proxies or auth systems.

## Non-Goals

- No auth implementation in this phase.
- No object storage implementation in this phase.
- No API redesign in this phase.
- No reverse proxy in this phase.
- No feature additions to WAVEREAD or the frontend in this phase.

## Recommended Deployment Architecture

Deployment will use three Docker services:

- `frontend`: serves the Next.js application
- `backend`: serves the FastAPI WAVEREAD API
- `postgres`: stores application relational data

The deployment will also use persistent volumes for:

- Postgres data
- raw ECG dataset input
- processed ECG data
- ECG metadata output
- rendered SVG strip output

The frontend remains publicly exposed and continues to call the backend using the existing `NEXT_PUBLIC_WAVEREAD_API_BASE` convention. The backend is also exposed separately for now. Postgres remains internal to Docker networking only.

This keeps the current service boundary stable while making persistence production-friendly.

## Configuration Design

### Backend database

The backend must continue reading `WAVEREAD_DATABASE_URL`, but deployment defaults should now target Postgres rather than SQLite.

Requirements:

- Docker Compose should provide a Postgres URL by default for `backend`.
- SQLite must still work outside Docker for lightweight development.
- schema initialization must work for both SQLite and Postgres without changing application behavior.
- no API response changes should result from the database switch.

### Backend filesystem paths

The existing settings model is already close to usable for Docker because it exposes:

- `WAVEREAD_DATA_DIR`
- `WAVEREAD_PROCESSED_DIR`
- `WAVEREAD_RENDER_DIR`
- `WAVEREAD_METADATA_DIR`

This phase should make those paths explicit in deployment documentation and Docker configuration so the containers use mounted volumes instead of implicit host-local directories.

### Frontend API wiring

The frontend should continue to resolve the backend via:

- `NEXT_PUBLIC_WAVEREAD_API_BASE`

No frontend route or component architecture changes should be needed if the backend remains separately reachable.

## Data and Media Compatibility

The current behavior must remain intact:

- ingestion still reads PTB-XL metadata and records
- rendered SVGs are still generated during ingestion, not on request
- case records still store file paths for rendered assets
- `/api/waveread/media/{filename}` still serves rendered SVG assets
- `GET /api/waveread/next-case` and all other existing endpoints keep the same functional behavior
- question generation, mastery updates, scoring, and analytics must not change

The frontend should see no meaningful difference other than a different backend base URL in deployment.

## Storage Evolution Path

This design intentionally keeps current storage semantics while making future upgrades easier.

### Now

- Postgres stores structured application data.
- Docker volumes store PTB-XL source files and generated assets.
- media serving continues to read from mounted filesystem paths.

### Later

The repo can evolve to:

- object storage for rendered SVGs and uploaded files
- auth and user tables in Postgres
- background ingestion jobs
- reverse proxy or ingress layer

These later changes should not require moving the frontend into the backend repo structure or changing the current service split.

## Repository Adjustments

### New deployment assets

Add deployment-oriented files at the repository root:

- `docker-compose.yml`
- backend Dockerfile
- frontend Dockerfile
- `.env.example`

Optional helper targets or scripts are acceptable only if they reduce repeated deployment steps without obscuring what happens.

### Backend adjustments

Backend changes should focus on portability, not behavior changes:

- ensure the database engine/session setup behaves correctly for both SQLite and Postgres
- remove hidden SQLite-only assumptions from deployment flow
- keep schema creation straightforward for the current phase
- preserve the current media-serving route behavior

### Documentation adjustments

Add and update documentation so a fresh machine can deploy the current project reliably:

- root-level deployment guide
- local development versus Docker deployment guidance
- environment variable documentation
- first-ingestion instructions
- rebuild/restart/update instructions
- notes on persistence and backup expectations

## Operational Workflow

The intended deployment sequence should be:

1. configure environment variables
2. build and start Docker services
3. load PTB-XL dataset into the mounted raw-data location
4. run ingestion and question refresh commands against the running backend container
5. verify frontend and backend endpoints
6. keep data persistent through Docker volumes across restarts

This mirrors the current product behavior while making it reproducible for future hosting.

## Risk Controls

The main risks are:

- Postgres compatibility issues if code implicitly relies on SQLite behavior
- path mismatches between current local assumptions and Docker-mounted locations
- accidental API changes while refactoring configuration or persistence wiring
- broken media serving if rendered asset paths become inconsistent inside containers

Mitigations:

- preserve API contracts and route structure
- preserve current ingestion commands and behavior
- verify backend tests
- verify frontend tests
- verify Docker image builds
- verify media-serving behavior against mounted paths

## Testing Strategy

Verification for this phase should include:

- Python test suite: `python3 -m pytest tests/waveread -q`
- frontend test suite: `cd cardioverse_webapp && npm test`
- backend container build
- frontend container build
- Compose startup validation
- manual or scripted verification that the frontend can call the backend in the Docker environment

If the dataset is not available in the environment, deployment verification should still confirm container boot, schema creation, and documented ingestion workflow.

## Acceptance Criteria

This design is successful when:

- the repository can be deployed with Docker Compose using Postgres
- current frontend features still work against the deployed backend
- current WAVEREAD endpoints preserve behavior and payload shape
- ingestion and rendered SVG generation still work
- data and assets persist across container restarts
- local non-Docker development with SQLite remains possible
- the repo is better positioned for future auth and backend expansion without major structural changes

## Recommended Implementation Direction

Use the compatibility-first approach:

- keep the current application split
- make Docker the standard deployment interface
- make Postgres the standard deployment database
- keep SQLite/local-files for lightweight development
- avoid adding infrastructure that is not yet required

This is the smallest change set that materially improves deployment readiness and future backend extensibility while preserving the current state of the product.
