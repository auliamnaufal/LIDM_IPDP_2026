from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path


def _database_url_from_env() -> str:
    return os.getenv("WAVEREAD_DATABASE_URL") or os.getenv(
        "DATABASE_URL",
        "sqlite:///data/waveread.sqlite3",
    )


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


EDUCATIONAL_DISCLAIMER = "For educational simulation only. Not for clinical diagnosis."
