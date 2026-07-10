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
