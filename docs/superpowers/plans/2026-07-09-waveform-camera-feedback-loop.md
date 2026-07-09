# WAVEFORM Camera Feedback Loop Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the WAVEFORM frontend prototype for camera-based RJP and lifting-and-moving coaching with simulated real-time feedback events.

**Architecture:** Keep the feature inside the existing Next.js mobile prototype route. Store deterministic scenario content in `mobile-demo.ts`, render it in `waveform/page.tsx`, and verify behavior with Vitest/Testing Library.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, Vitest, Testing Library.

## Global Constraints

- Do not claim production AI validation.
- Do not upload or store camera/video data.
- Keep feedback framed as educational simulation/training support.
- Use deterministic simulated feedback events shaped like the future AI contract.
- Maintain the existing `MobileAppShell` mobile prototype style.

---

### Task 1: Waveform Scenario Content

**Files:**
- Modify: `cardioverse_webapp/src/content/mobile-demo.ts`
- Test: `cardioverse_webapp/src/app/prototype/[role]/waveform/page.test.tsx`

**Interfaces:**
- Produces: `waveformScenarios`, `WaveformScenario`, and `WaveformFeedbackEvent`.
- Consumes: Existing `waveformFeedback` can be replaced by scenario-specific content.

- [ ] **Step 1: Write the failing test**

Add assertions that the page shows tripod/friend setup guidance and RJP-specific coaching focus:

```ts
expect(screen.getByText(/tripod atau minta teman/i)).toBeInTheDocument();
expect(screen.getByText(/posisi tangan/i)).toBeInTheDocument();
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run 'src/app/prototype/[role]/waveform/page.test.tsx'`

Expected: FAIL because the setup guidance and richer scenario content do not exist yet.

- [ ] **Step 3: Write minimal implementation**

Create typed scenario content in `mobile-demo.ts` with scenario labels, setup checklist, coaching focus, and deterministic feedback events.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run 'src/app/prototype/[role]/waveform/page.test.tsx'`

Expected: PASS.

### Task 2: Session Controls and Feedback Loop

**Files:**
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveform/page.tsx`
- Test: `cardioverse_webapp/src/app/prototype/[role]/waveform/page.test.tsx`

**Interfaces:**
- Consumes: `waveformScenarios[technique]`.
- Produces: UI states `setup`, `running`, `paused`.

- [ ] **Step 1: Write the failing tests**

Add tests for start, pause, reset, output toggle, and scenario switching:

```ts
await user.click(screen.getByRole("button", { name: /mulai sesi/i }));
expect(screen.getByText(/umpan balik langsung/i)).toBeInTheDocument();
await user.click(screen.getByRole("button", { name: /jeda/i }));
expect(screen.getByText(/sesi dijeda/i)).toBeInTheDocument();
await user.click(screen.getByRole("button", { name: /reset/i }));
expect(screen.getByText(/izin kamera tidak wajib untuk mode prototipe/i)).toBeInTheDocument();
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run 'src/app/prototype/[role]/waveform/page.test.tsx'`

Expected: FAIL because the new controls and states are missing.

- [ ] **Step 3: Write minimal implementation**

Render the camera coach surface, setup panel, controls, live feedback feed, and summary counts using deterministic events.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run 'src/app/prototype/[role]/waveform/page.test.tsx'`

Expected: PASS.

### Task 3: Verification and Commit

**Files:**
- Modify: `cardioverse_webapp/src/content/mobile-demo.ts`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveform/page.tsx`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveform/page.test.tsx`

**Interfaces:**
- Produces: completed frontend prototype.

- [ ] **Step 1: Run targeted tests**

Run: `npm test -- --run 'src/app/prototype/[role]/waveform/page.test.tsx'`

Expected: PASS.

- [ ] **Step 2: Run full tests**

Run: `npm test`

Expected: PASS.

- [ ] **Step 3: Build**

Run: `npm run build`

Expected: PASS.

- [ ] **Step 4: Commit**

Run:

```bash
git add docs/superpowers/plans/2026-07-09-waveform-camera-feedback-loop.md cardioverse_webapp/src/content/mobile-demo.ts cardioverse_webapp/src/app/prototype/[role]/waveform/page.tsx cardioverse_webapp/src/app/prototype/[role]/waveform/page.test.tsx
git commit -m "feat: prototype WAVEFORM feedback loop"
```
