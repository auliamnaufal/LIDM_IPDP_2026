from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from waveread.config import WavereadSettings
from waveread.database import create_schema
from waveread.router import create_router


def create_app(database_url: str | None = None) -> FastAPI:
    settings = WavereadSettings.from_env()
    resolved_database_url = database_url or settings.database_url
    create_schema(resolved_database_url)
    app = FastAPI(
        title="CARDIOVERSE WAVEREAD API",
        description="Educational ECG interpretation drill API. For educational simulation only. Not for clinical diagnosis.",
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=list(settings.allowed_origins),
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type"],
    )
    app.include_router(create_router(resolved_database_url))
    return app


app = create_app()
