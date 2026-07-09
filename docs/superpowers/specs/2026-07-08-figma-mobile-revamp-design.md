# CARDIOVERSE Figma Mobile Revamp Design Spec

Date: 2026-07-08
Status: Approved for implementation

## Objective

Revamp the CARDIOVERSE web prototype to implement the 10 supplied Figma mobile frames as the source of truth. The web app should render as a centered 390px mobile application shell on desktop and preserve the mobile-first visual system from Figma.

## Source Screens

- `2:2` — Login page
- `2:47` — Student dashboard
- `2:1971` — Instructor dashboard
- `2:318` and `2:835` — WAVEREAD drill state
- `2:1082` — WAVEMAP lead-placement state
- `2:1382`, `2:1562`, and `2:1766` — WAVEPULSE guide, rhythm, and 30:2 protocol states
- `2:1868` — WAVEFORM camera coach state

## Design Direction

Use an exact mobile-shell implementation:

- center the app in a `390px` wide frame on desktop
- use `#f2f6fb` app background and `#b8cad8` desktop stage
- use `#0d2b5c` navy, `#1b6bad` blue, and `#c11828` red as brand colors
- retain rounded `16px` cards and thin `rgba(13,43,92,0.1)` borders
- avoid raw generated Figma code and instead build maintainable React components

## Architecture

Create a shared mobile shell and reusable UI primitives:

- `MobileAppShell` owns the centered device frame, header, scrollable content area, and bottom nav.
- `BrandMark`, `AppHeader`, and `BottomNav` are shared by every authenticated screen.
- Module pages own only module-specific state and interactions.
- Content remains typed and deterministic in local demo data.

## Behavior Requirements

- Login includes email/password fields and demo account fill actions for Mahasiswa and Instruktur.
- Student dashboard shows hero metrics, daily drill recommendation, weekly accuracy, module progress, recent activity, and insight copy.
- Instructor dashboard shows class metrics, session launcher, student list, and weak topic progress.
- WAVEREAD implements the five-step interpretation flow with hints and feedback.
- WAVEMAP implements selectable lead placement and score feedback.
- WAVEPULSE implements three tabs: guide, rhythm trainer, and protocol 30:2.
- WAVEFORM implements technique mode, output mode, camera permission state, and demo feedback state.

## Constraints

- Keep Next.js, React, TypeScript, Tailwind, and Vitest.
- Do not add backend dependencies.
- Do not depend on expiring Figma asset URLs.
- Keep the app educational and avoid clinical diagnostic claims.
- Preserve existing local-demo architecture.
