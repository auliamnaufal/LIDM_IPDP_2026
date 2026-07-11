import json
from pathlib import Path


def test_backend_dockerfile_uses_port_environment_variable():
    dockerfile = Path("backend.Dockerfile").read_text(encoding="ascii")

    assert 'CMD ["sh", "-c", "uvicorn waveread.app:app --host 0.0.0.0 --port ${PORT:-8000}"]' in dockerfile


def test_frontend_runtime_uses_port_environment_variable():
    dockerfile = Path("frontend.Dockerfile").read_text(encoding="ascii")
    package_json = json.loads(Path("cardioverse_webapp/package.json").read_text(encoding="ascii"))

    assert 'CMD ["sh", "-c", "npm run start"]' in dockerfile
    assert package_json["scripts"]["start"] == "next start -p ${PORT:-3000}"
