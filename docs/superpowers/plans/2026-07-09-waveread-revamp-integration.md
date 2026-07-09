# WAVEREAD Revamp Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Connect the revamped mobile WAVEREAD page to the existing FastAPI service, 200-case PTB-XL database, rendered strips, scoring, mastery, and adaptive selection.

**Architecture:** FastAPI continues to own ECG case data, media delivery, scoring, and adaptation. The Next.js client retains the revamp shell and fetches one adaptive case and structured question at a time using the existing WAVEREAD API client.

**Tech Stack:** Python 3, FastAPI, SQLAlchemy, pytest, Next.js 15, React 19, TypeScript, Tailwind CSS, Vitest, Testing Library.

## Global Constraints

- Preserve every current UI revamp edit.
- Use the existing `data/waveread.sqlite3` database and `storage/ecg-strips/` files.
- Do not commit datasets, rendered strips, SQLite files, caches, or build output.
- Display “For educational simulation only. Not for clinical diagnosis.” in every WAVEREAD state.
- Do not display a synthetic waveform when real media is unavailable.
- Keep dataset labels and deterministic explanations as educational ground truth.

---

### Task 1: Browser-Safe WAVEREAD API

**Files:**
- Modify: `waveread/config.py`
- Modify: `waveread/app.py`
- Modify: `tests/waveread/test_api.py`

**Interfaces:**
- Consumes: `WavereadSettings.from_env()`
- Produces: `WavereadSettings.allowed_origins: tuple[str, ...]`
- Produces: CORS responses for configured frontend origins

- [ ] **Step 1: Write the failing CORS test**

Add a test that sends an OPTIONS preflight from `http://127.0.0.1:3000`:

```python
def test_api_allows_configured_local_frontend_origin(tmp_path, monkeypatch):
    monkeypatch.setenv(
        "WAVEREAD_ALLOWED_ORIGINS",
        "http://127.0.0.1:3000,http://localhost:3000",
    )
    client = TestClient(create_app(database_url=f"sqlite:///{tmp_path / 'cors.sqlite3'}"))

    response = client.options(
        "/api/waveread/next-case",
        headers={
            "Origin": "http://127.0.0.1:3000",
            "Access-Control-Request-Method": "GET",
        },
    )

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://127.0.0.1:3000"
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```bash
python3 -m pytest tests/waveread/test_api.py::test_api_allows_configured_local_frontend_origin -q
```

Expected: FAIL because the API does not emit `access-control-allow-origin`.

- [ ] **Step 3: Add origin configuration**

Parse an exact comma-separated allowlist:

```python
allowed_origins: tuple[str, ...] = (
    "http://127.0.0.1:3000",
    "http://localhost:3000",
)
```

`from_env()` must strip whitespace and discard empty values from `WAVEREAD_ALLOWED_ORIGINS`.

- [ ] **Step 4: Install CORS middleware**

Configure FastAPI:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=list(settings.allowed_origins),
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)
```

- [ ] **Step 5: Run API tests and verify GREEN**

Run:

```bash
python3 -m pytest tests/waveread/test_api.py -q
```

Expected: all API tests pass.

- [ ] **Step 6: Commit backend integration**

Stage only backend, migration, backend tests, root documentation, dependency, and ignore-rule files:

```bash
git add .gitignore README.md docs/WAVEREAD.md migrations requirements.txt tests waveread
git commit -m "feat: add dataset-backed WAVEREAD service"
```

### Task 2: Dataset-Backed Mobile Drill

**Files:**
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.test.tsx`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx`
- Modify: `cardioverse_webapp/src/components/waveread/ecg-strip-viewer.tsx`
- Modify: `cardioverse_webapp/src/components/waveread/waveread-question-form.tsx`
- Modify: `cardioverse_webapp/src/components/waveread/waveread-feedback.tsx`
- Modify: `cardioverse_webapp/src/components/waveread/waveread-progress.tsx`
- Modify: `cardioverse_webapp/src/lib/waveread-api.ts`

**Interfaces:**
- Consumes: `fetchNextWavereadCase(userId)`
- Consumes: `submitWavereadAttempt({ userId, caseId, questionId, answer })`
- Consumes: `fetchWavereadProgress(userId)`
- Produces: adaptive mobile drill states: loading, ready, submitting, feedback, next case, and error

- [ ] **Step 1: Replace static-flow tests with failing API-flow tests**

Mock `global.fetch` by URL and assert:

```tsx
expect(
  await screen.findByRole("img", { name: /source record 00001/i }),
).toHaveAttribute("src", "http://localhost:8000/api/waveread/media/ptb-xl_00001_lead_ii_strip.svg");
expect(
  screen.getByRole("heading", { name: /are consistent p waves visible/i }),
).toBeInTheDocument();
```

Add a submission test:

```tsx
await user.click(screen.getByRole("radio", { name: "Yes" }));
await user.click(screen.getByRole("button", { name: /check answer/i }));
expect(await screen.findByText(/score: 100/i)).toBeInTheDocument();
expect(screen.getByRole("button", { name: /next adaptive case/i })).toBeInTheDocument();
```

Add a connection-error test that asserts the exact disclaimer and a retry button remain visible.

- [ ] **Step 2: Run route tests and verify RED**

Run:

```bash
cd cardioverse_webapp
npm test -- 'src/app/prototype/[role]/waveread/page.test.tsx'
```

Expected: FAIL because the current page renders a synthetic SVG and never calls the API.

- [ ] **Step 3: Implement page state and data flow**

Use explicit state:

```tsx
const [nextCase, setNextCase] = useState<WavereadNextCase | null>(null);
const [progress, setProgress] = useState<WavereadProgress | null>(null);
const [result, setResult] = useState<WavereadAttemptResult | null>(null);
const [status, setStatus] = useState<"loading" | "ready" | "submitting" | "feedback" | "error">("loading");
const [message, setMessage] = useState("");
```

`loadCase()` requests the adaptive case and progress in parallel, clears old feedback, and exposes actionable errors. `submitAnswer()` posts the structured answer, refreshes progress, then enters feedback state.

- [ ] **Step 4: Adapt existing components to the mobile design**

Render only API-backed media:

```tsx
{stripUrl ? (
  <img src={stripUrl} alt={`ECG strip for source record ${caseItem.source_record_id}`} />
) : (
  <p>Rendered ECG strip is unavailable for this case.</p>
)}
```

The question form uses the API prompt/options and submits `{ value }`. Feedback shows score, missed skills, and the deterministic case explanation. Progress shows attempts and mastery bars inside the current navy/blue mobile token system.

- [ ] **Step 5: Run route tests and verify GREEN**

Run:

```bash
cd cardioverse_webapp
npm test -- 'src/app/prototype/[role]/waveread/page.test.tsx'
```

Expected: all WAVEREAD route tests pass.

- [ ] **Step 6: Run the complete frontend suite**

Run:

```bash
cd cardioverse_webapp
npm test
npm run build
```

Expected: all tests pass and Next.js produces a successful production build.

- [ ] **Step 7: Commit the revamp integration**

Stage the complete preserved frontend revamp and integration:

```bash
git add cardioverse_webapp docs/superpowers/plans
git commit -m "feat: integrate WAVEREAD into mobile revamp"
```

### Task 3: Live Existing-Dataset Verification

**Files:**
- No tracked file changes required

**Interfaces:**
- Consumes: local `data/waveread.sqlite3`
- Consumes: local `storage/ecg-strips/`
- Produces: verified API and browser-visible real ECG flow

- [ ] **Step 1: Verify ignored local data**

Run:

```bash
git check-ignore data/waveread.sqlite3 storage/ecg-strips/*
python3 -c "import sqlite3; c=sqlite3.connect('data/waveread.sqlite3'); print(c.execute('select count(*) from ecg_cases').fetchone()[0])"
```

Expected: ignored paths are reported and the case count is `200`.

- [ ] **Step 2: Start both services**

Run FastAPI:

```bash
uvicorn waveread.app:app --host 127.0.0.1 --port 8000
```

Run Next.js:

```bash
cd cardioverse_webapp
NEXT_PUBLIC_WAVEREAD_API_BASE=http://127.0.0.1:8000 npm run dev -- --hostname 127.0.0.1
```

- [ ] **Step 3: Verify live API responses**

Run:

```bash
curl -fsS 'http://127.0.0.1:8000/api/waveread/next-case?user_id=demo-student'
curl -fsS 'http://127.0.0.1:3000/prototype/mahasiswa/waveread'
```

Expected: API JSON contains a PTB-XL case and the page returns HTTP 200.

- [ ] **Step 4: Verify Git cleanliness boundaries**

Run:

```bash
git status --short
git ls-files data storage | grep -v '.gitkeep' && exit 1 || true
```

Expected: generated ECG data is absent from tracked files and the intended source commits are present.
