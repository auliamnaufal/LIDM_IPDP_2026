from __future__ import annotations

import argparse
from pathlib import Path

from waveread.config import WavereadSettings
from waveread.services.ingestion import ingest_ptbxl


def main() -> None:
    parser = argparse.ArgumentParser(description="Ingest PTB-XL records for WAVEREAD educational drills.")
    parser.add_argument("--sample-size", type=int, default=None, help="Number of PTB-XL records to process. Defaults to WAVEREAD_SAMPLE_SIZE or 200.")
    parser.add_argument("--data-dir", default=None, help="Local PTB-XL directory containing ptbxl_database.csv.")
    parser.add_argument("--render-dir", default=None, help="Output directory for rendered ECG strips.")
    parser.add_argument("--database-url", default=None, help="SQLAlchemy database URL.")
    parser.add_argument("--enable-download", action="store_true", help="Allow download/access attempts via WFDB-compatible tooling when implemented.")
    args = parser.parse_args()

    settings = WavereadSettings.from_env()
    if args.data_dir:
        settings = WavereadSettings(**{**settings.__dict__, "data_dir": Path(args.data_dir)})
    if args.render_dir:
        settings = WavereadSettings(**{**settings.__dict__, "render_dir": Path(args.render_dir)})
    if args.database_url:
        settings = WavereadSettings(**{**settings.__dict__, "database_url": args.database_url})
    if args.enable_download:
        settings = WavereadSettings(**{**settings.__dict__, "enable_download": True})

    result = ingest_ptbxl(settings=settings, sample_size=args.sample_size)
    print(result.message)
    print(f"created={result.created_cases} updated={result.updated_cases} skipped={result.skipped_cases}")


if __name__ == "__main__":
    main()
