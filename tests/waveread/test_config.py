from waveread.config import WavereadSettings


def test_settings_use_waveread_database_url_when_present(monkeypatch):
    monkeypatch.setenv(
        "WAVEREAD_DATABASE_URL",
        "postgresql+psycopg://waveread:pw@db:5432/app",
    )
    monkeypatch.setenv("DATABASE_URL", "postgresql://ignored:pw@db:5432/ignored")

    settings = WavereadSettings.from_env()

    assert settings.database_url == "postgresql+psycopg://waveread:pw@db:5432/app"


def test_settings_fall_back_to_railway_database_url(monkeypatch):
    monkeypatch.delenv("WAVEREAD_DATABASE_URL", raising=False)
    monkeypatch.setenv("DATABASE_URL", "postgresql://railway:pw@db:5432/railway")

    settings = WavereadSettings.from_env()

    assert settings.database_url == "postgresql://railway:pw@db:5432/railway"
