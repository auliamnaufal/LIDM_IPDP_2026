from __future__ import annotations

import argparse

from waveread.config import WavereadSettings
from waveread.services.ingestion import refresh_question_bank


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Refresh WAVEREAD questions from local PTB-XL metadata without rendering ECG strips.",
    )
    parser.add_argument("--sample-size", type=int, default=None)
    args = parser.parse_args()
    result = refresh_question_bank(
        settings=WavereadSettings.from_env(),
        sample_size=args.sample_size,
    )
    print(result.message)
    print(
        f"Updated cases: {result.updated_cases}; "
        f"skipped cases: {result.skipped_cases}; "
        f"questions: {result.question_count}",
    )
    return 0 if result.updated_cases else 1


if __name__ == "__main__":
    raise SystemExit(main())
