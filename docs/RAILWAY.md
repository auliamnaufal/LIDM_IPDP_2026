# CARDIOVERSE Railway Demo Deployment

## 1. Create the Railway project

- Create a new Railway project.
- Add a PostgreSQL database service.

## 2. Create the backend service

- Add a new service from this repository.
- Use `backend.Dockerfile`.
- Set these environment variables:
  - `WAVEREAD_ALLOWED_ORIGINS=https://<frontend-service-domain>`
  - `WAVEREAD_SAMPLE_SIZE=10`
  - `WAVEREAD_DATA_DIR=/app/demo_data/ptbxl-sample`
  - `WAVEREAD_PROCESSED_DIR=/app/data/ecg/processed`
  - `WAVEREAD_METADATA_DIR=/app/data/ecg/metadata`
  - `WAVEREAD_RENDER_DIR=/app/storage/ecg-strips`
- Let Railway provide `DATABASE_URL`.

## 3. Create the frontend service

- Add a second service from this repository.
- Use `frontend.Dockerfile`.
- Set:
  - `NEXT_PUBLIC_WAVEREAD_API_BASE=https://<backend-service-domain>`

## 4. Deploy both services

- Trigger a deploy from the Railway dashboard.
- Confirm both public URLs load.

## 5. Seed the demo dataset

Open a backend shell or one-off command in Railway and run:

```bash
python -m waveread.ingest_ptbxl --sample-size 10 --data-dir /app/demo_data/ptbxl-sample
python -m waveread.refresh_questions --sample-size 10
```

## 6. Verify the demo

- Open the frontend Railway URL.
- Open `/prototype/mahasiswa/waveread`.
- Confirm the backend `/api/waveread/next-case?user_id=demo-student` returns a case.

## 7. Notes

- The bundled demo sample lives in `demo_data/ptbxl-sample/`.
- The bundled sample path was also validated locally through the Docker runtime before documenting this Railway flow.
- This Railway setup is for a temporary demo, not the final production architecture.
- If the environment is rebuilt, re-run the seed commands.
