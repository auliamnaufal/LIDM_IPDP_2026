# CARDIOVERSE Figma Mobile Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the 10 supplied Figma mobile frames as a centered, mobile-shell CARDIOVERSE web app.

**Architecture:** Build reusable mobile shell primitives and module-specific client screens. Keep content typed and deterministic, and adapt Figma visuals into maintainable Tailwind components instead of pasting raw generated code.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, Vitest, React Testing Library

## Global Constraints

- Use the 390px Figma mobile frame as source of truth.
- Render desktop as a centered mobile app shell.
- Do not add backend dependencies.
- Do not depend on expiring Figma asset URLs.
- Keep the app educational and avoid clinical diagnostic claims.
- Preserve local-demo state and deterministic demo behavior.

---

## File Structure

- `cardioverse_webapp/src/components/mobile/mobile-app-shell.tsx` — device frame, header, bottom nav, brand mark.
- `cardioverse_webapp/src/components/mobile/ui.tsx` — small reusable card, segmented control, metric, progress components.
- `cardioverse_webapp/src/content/mobile-demo.ts` — typed dashboard/module seed data.
- `cardioverse_webapp/src/app/page.tsx` — Figma-matched login screen.
- `cardioverse_webapp/src/components/auth/login-form.tsx` — mobile login form behavior.
- `cardioverse_webapp/src/components/dashboard/role-dashboard-client.tsx` — route dashboard into mobile shell.
- `cardioverse_webapp/src/components/dashboard/student-dashboard.tsx` — Figma student dashboard.
- `cardioverse_webapp/src/components/dashboard/instructor-dashboard.tsx` — Figma instructor dashboard.
- `cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx` — mobile five-step drill.
- `cardioverse_webapp/src/app/prototype/[role]/wavemap/page.tsx` — mobile lead-placement drill.
- `cardioverse_webapp/src/app/prototype/[role]/wavepulse/page.tsx` — mobile CPR module.
- `cardioverse_webapp/src/app/prototype/[role]/waveform/page.tsx` — mobile camera coach.
- `cardioverse_webapp/src/lib/types.ts` — extend module keys.
- Tests in existing `*.test.tsx` files plus new module route tests.

## Task 1: Mobile Shell and Login

- [ ] Write failing tests for login mobile shell and demo account actions.
- [ ] Run `npm test -- --run src/app/page.test.tsx`.
- [ ] Implement mobile shell primitives and login layout.
- [ ] Run `npm test -- --run src/app/page.test.tsx`.

## Task 2: Dashboard Screens

- [ ] Write failing tests for student and instructor Figma content.
- [ ] Run `npm test -- --run 'src/app/prototype/[role]/page.test.tsx'`.
- [ ] Implement student and instructor dashboards using shared mobile components.
- [ ] Run `npm test -- --run 'src/app/prototype/[role]/page.test.tsx'`.

## Task 3: Module Screens

- [ ] Write failing tests for WAVEREAD, WAVEMAP, WAVEPULSE, and WAVEFORM interactions.
- [ ] Run the targeted module tests and verify failures.
- [ ] Implement the four module pages and typed demo data.
- [ ] Run the targeted module tests and verify passes.

## Task 4: Full Verification

- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Fix only regressions caused by this revamp.
- [ ] Report changed files and verification output.
