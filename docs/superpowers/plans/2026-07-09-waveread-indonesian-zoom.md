# WAVEREAD Indonesian Localization and Zoom Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Translate every user-facing WAVEREAD state into Bahasa Indonesia and add a readable, scrollable 100–300% ECG viewer without changing backend scoring values.

**Architecture:** A focused frontend localization module maps backend identifiers, prompts, options, labels, and explanations to Indonesian display text. Components continue storing and submitting original API values, while the ECG viewer owns local zoom state and scroll position.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, Vitest, Testing Library.

## Global Constraints

- Keep the existing 200 PTB-XL cases and 1,200 questions unchanged.
- Never translate values sent to the scoring API.
- Display “Hanya untuk simulasi pendidikan. Bukan untuk diagnosis klinis.”
- Do not use a synthetic ECG fallback.
- Zoom range is 100–300% in 25% steps.
- Reset returns zoom to 100% and scroll position to the top-left.

---

### Task 1: Deterministic Indonesian Display Mapping

**Files:**
- Create: `cardioverse_webapp/src/lib/waveread-i18n.ts`
- Create: `cardioverse_webapp/src/lib/waveread-i18n.test.ts`

**Interfaces:**
- Produces: `translateWavereadText(value: string): string`
- Produces: `translateWavereadExplanation(primaryLabel: string): string`
- Produces: `WAVEREAD_DISCLAIMER_ID`

- [ ] Write failing tests for ontology labels, question prompts, options, question types, and `rhythm_regular`.
- [ ] Run `npm test -- src/lib/waveread-i18n.test.ts` and confirm missing-module failure.
- [ ] Implement exact deterministic mappings with readable fallback humanization.
- [ ] Rerun the unit test and confirm it passes.

### Task 2: Scrollable ECG Zoom Viewer

**Files:**
- Create: `cardioverse_webapp/src/components/waveread/ecg-strip-viewer.test.tsx`
- Modify: `cardioverse_webapp/src/components/waveread/ecg-strip-viewer.tsx`

**Interfaces:**
- Keeps: `EcgStripViewer({ caseItem })`
- Adds: zoom controls named `Perkecil EKG`, `Perbesar EKG`, and `Reset zoom EKG`
- Adds: `data-testid="ecg-scroll-viewport"`

- [ ] Write failing tests that assert a readable 2× base canvas at 100% zoom, 125% after zoom-in, 100% after reset, and disabled controls at bounds.
- [ ] Run the viewer test and confirm controls are absent.
- [ ] Add client-side zoom state, 25% steps, a 100–300% clamp, larger fixed viewport, and horizontal/vertical overflow.
- [ ] Reset both zoom and `scrollLeft`/`scrollTop`.
- [ ] Rerun viewer tests and confirm they pass.

### Task 3: Indonesian WAVEREAD Flow

**Files:**
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.test.tsx`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx`
- Modify: `cardioverse_webapp/src/components/waveread/waveread-question-form.tsx`
- Modify: `cardioverse_webapp/src/components/waveread/waveread-feedback.tsx`
- Modify: `cardioverse_webapp/src/components/waveread/waveread-progress.tsx`

**Interfaces:**
- Question options display translated labels but submit original `option` values.
- Feedback renders translated skill labels.
- Case labels, question types, status text, buttons, progress, and errors use Indonesian.

- [ ] Change route tests to expect Indonesian text and an English raw answer in the POST body.
- [ ] Add a score-zero response and assert `Skor: 0`, `Jawaban belum tepat`, and `Materi yang perlu ditinjau: Regularitas irama`.
- [ ] Run the route tests and confirm they fail against English UI.
- [ ] Integrate translation helpers into page, form, feedback, and progress.
- [ ] Rerun route tests and confirm they pass.

### Task 4: Verification and Git Integration

**Files:**
- Modify: `docs/superpowers/plans/2026-07-09-waveread-indonesian-zoom.md`

- [ ] Run `npm test`.
- [ ] Run `npm run build` after stopping the active Next.js dev server.
- [ ] Restart Next.js dev with `NEXT_PUBLIC_WAVEREAD_API_BASE=http://127.0.0.1:8000`.
- [ ] Verify the live browser displays Indonesian copy and a loaded PTB-XL SVG.
- [ ] Verify zoom controls and scroll overflow in the browser.
- [ ] Commit source, tests, and plan; exclude all local ECG artifacts.
