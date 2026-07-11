# CARDIOVERSE Railway Demo Deployment Design

## Objective

Prepare CARDIOVERSE for a temporary Railway deployment that uses a small PTB-XL sample of 10-20 cases while preserving the current product behavior, API contracts, frontend flows, Docker deployment path, and Postgres-backed architecture.

## Current Project Context

The repository already supports a Docker-based deployment model with:

- `cardioverse_webapp/` as a Next.js frontend
- `waveread/` as a FastAPI backend
- Postgres support via `WAVEREAD_DATABASE_URL`
- root-level Docker assets for local or VPS deployment

The backend still serves ECG SVG assets from filesystem paths, and the frontend expects a separate backend base URL via `NEXT_PUBLIC_WAVEREAD_API_BASE`.

The Railway deployment is intended to be temporary and demo-scoped rather than the project’s final production architecture.

## Design Goals

1. Deploy the current project to Railway for a short-lived demo.
2. Limit the demo dataset to 10-20 PTB-XL cases.
3. Preserve current frontend and backend behavior.
4. Keep the existing Docker/VPS deployment path working.
5. Keep Postgres as the deployment database.
6. Minimize code changes to what Railway actually requires.
7. Use the Railway dashboard workflow rather than a CLI automation workflow.

## Non-Goals

- No production-scale Railway architecture.
- No full-dataset PTB-XL hosting in Railway.
- No auth implementation.
- No object storage implementation in this phase.
- No major deployment automation beyond documentation.
- No API redesign.

## Recommended Railway Deployment Shape

The Railway demo deployment should use one Railway project containing:

- one managed Postgres database
- one backend service built from the repository
- one frontend service built from the repository

The frontend remains a separate service and points to the backend through a public Railway URL. The backend uses Railway Postgres and serves the same API routes currently used by the frontend.

This preserves the current separation of concerns and avoids forcing a monolithic or serverless redesign for a temporary demo target.

## Railway Runtime Requirements

Railway routes traffic through an environment-provided port rather than a fixed hardcoded application port.

Therefore:

- the backend container must bind to `PORT`
- the frontend container must bind to `PORT`
- Docker local deployment must still work when Railway-specific variables are not present

The Dockerfiles and runtime commands should be adjusted in a way that remains compatible with both Railway and the existing Docker Compose deployment.

## Data Strategy for the Railway Demo

The Railway deployment should be treated as a small seeded demo environment rather than a durable full-dataset environment.

### Database

Use Railway Postgres to persist:

- ECG cases
- WAVEREAD questions
- attempts
- mastery

### Filesystem-backed demo assets

For the small demo scope, the backend may continue using filesystem-backed rendered SVG assets and input data as long as the deployment guide clearly documents:

- how demo data is seeded
- where the small input sample lives at seed time
- how to re-seed if the environment is rebuilt

This is acceptable for the temporary Railway demo because the target is only 10-20 cases rather than the full PTB-XL dataset.

### Seeding model

Seeding should be a manual post-deploy action:

- deploy backend and frontend services first
- run ingestion manually for 10-20 cases
- run question refresh manually afterward

Automatic seed-on-startup behavior is not recommended because it couples deployment boot with demo data generation and can produce repeated work or harder-to-debug startup failures.

## Repository Adjustments

### Runtime compatibility

Adjust the backend and frontend runtime entrypoints so they can honor Railway `PORT` values while preserving local Docker defaults.

This is the primary code-level requirement for Railway compatibility.

### Documentation

Add Railway-specific deployment documentation that explains:

- how to create the Railway project
- how to add Postgres
- how to create backend and frontend services from the repo
- which Dockerfile each service should use
- which environment variables to set
- how to run the manual seed commands for 10-20 PTB-XL cases
- how to verify that the public frontend and backend are working

### Configuration compatibility

Ensure the backend can consume Railway-managed Postgres configuration through environment variables without breaking the existing local `.env` and Docker Compose flow.

## Railway Service Model

### Backend service

Responsibilities:

- connect to Railway Postgres
- expose the existing WAVEREAD API
- serve SVG assets for the demo dataset
- support manual ingestion and question-refresh commands

### Frontend service

Responsibilities:

- build and serve the existing Next.js app
- consume `NEXT_PUBLIC_WAVEREAD_API_BASE`
- expose the same prototype pages used locally and in Docker

### Postgres service

Responsibilities:

- persist backend relational data for the demo environment

## Manual Dashboard Workflow

The intended Railway workflow is manual through the Railway dashboard:

1. create a Railway project
2. add Postgres
3. create backend service from this repository
4. configure backend env vars
5. create frontend service from this repository
6. configure frontend env vars
7. deploy both services
8. run backend seed commands manually
9. verify public URLs

This is appropriate because the deployment is temporary and does not justify extra CLI tooling or repeatable automation work.

## Risk Controls

Main risks:

- port binding mismatch if containers still assume fixed ports
- Railway environment configuration drift between frontend and backend
- demo data not being seeded after deployment
- filesystem assumptions behaving differently in Railway than in local Docker
- accidental regression of the existing Docker/VPS deployment path

Mitigations:

- keep the code changes focused on runtime port handling and env compatibility
- document Railway dashboard configuration precisely
- make seeding an explicit manual step
- keep local and Docker verification in place
- avoid changing user-facing API behavior

## Testing Strategy

Verification for this phase should include:

- backend automated tests still passing
- frontend automated tests still passing
- Docker Compose flow still parsing and building
- local verification that the updated runtime still works with the existing Docker stack
- verification that Railway-oriented `PORT` handling is represented in the Docker/runtime configuration

If Railway deployment cannot be executed directly from this environment, the repository should still contain complete dashboard-oriented instructions for the user to finish the deployment manually.

## Acceptance Criteria

This design is successful when:

- the repo remains deployable with the existing Docker setup
- the backend and frontend can run with Railway-provided `PORT` values
- Railway dashboard steps are documented clearly
- the backend can use Railway Postgres
- a 10-20 case demo seed workflow is documented clearly
- current frontend and backend functionality remains unchanged from the user’s perspective

## Recommended Implementation Direction

Use the smallest viable Railway compatibility layer:

- add runtime `PORT` compatibility
- document dashboard-based deployment
- document manual demo seeding
- preserve current API and UI behavior
- preserve the Docker/VPS deployment path

This keeps the project compatible with Railway for a temporary demo without distorting the architecture around a short-lived hosting choice.
