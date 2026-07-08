# CARDIOVERSE Webapp Design Spec

Date: 2026-07-02
Topic: CARDIOVERSE working prototype for IPDP LIDM competition
Status: Approved in conversation, pending final user review of written spec

## 1. Objective

Build a clinically serious, mobile-first working prototype website for the CARDIOVERSE innovation. The prototype is intended for:

- judges who need a fast, convincing demo path
- students who need a usable learning experience
- instructors who need a credible view of learner progress and session use

The prototype should prioritize real interaction over static presentation, use a light theme, and maintain a clean, medically credible UI/UX.

## 2. Product Scope

### In scope for v1

- public entry page with immediate prototype access
- hybrid product entry flow
- role-based experience for `Judge Demo`, `Mahasiswa`, and `Instruktur`
- two working core modules:
  - `WAVEMAP`
  - `WAVEREAD`
- preview cards for:
  - `WAVEPULSE`
  - `WAVEFORM`
- local saved state
- seeded demo analytics and learner progress
- local JSON-driven content and case data

### Out of scope for v1

- backend authentication
- cloud persistence
- real-time multi-device classroom sync
- production AI inference
- true browser AR
- medical diagnostic claims
- complete content management system

## 3. Product Strategy

Chosen direction: `Approach B — Balanced learning prototype`

This direction balances presentation quality and usable educational interaction. It is the most defensible scope for a competition prototype because it:

- gives judges a fast and polished path
- supports actual student testing
- demonstrates instructor value
- avoids high-risk infrastructure and medical overclaiming

## 4. Audience and Entry Model

### Primary audiences

- judges during final presentation
- students during direct testing
- instructors as evaluators of learning effectiveness

### Entry model

The product uses a hybrid entry structure:

- a minimal public landing page
- immediate CTA into the prototype
- role selection after entering

The first screen in the app flow is not a marketing page. It is a product-oriented transition into the working demo.

## 5. Information Architecture

### Top-level flow

1. Landing page
2. Enter prototype
3. Role selection
4. Role-based dashboard
5. Module selection
6. Active learning flow
7. Feedback and progress update
8. Return to dashboard

### Role structure

- `Judge Demo`
  - curated analytics and learner examples
  - fastest, lowest-friction demo path
- `Mahasiswa`
  - personal progress and recommended learning path
- `Instruktur`
  - cohort overview and session launch tools

## 6. UX Principles

- mobile-first responsive layout
- desktop remains polished for presentation
- light theme only
- clinical visual base with restrained innovation accents
- moderate motion only
- fast comprehension over ornamental complexity
- educational feedback should explain reasoning, not just correctness
- preserve medical credibility in wording and interaction design

## 7. Visual Direction

### Theme

- light theme
- clean surfaces
- soft shadows only where useful
- strong readability and contrast

### Visual tone

`Clinical + innovative`

This means:

- white and near-white surfaces
- slate and desaturated blue text/system colors
- restrained accent color for progress, focus, and active states
- subtle depth cues in interactive modules
- polished, modern healthcare learning feel

### Motion

`Moderate`

Use motion only for:

- card transitions
- progress state feedback
- hover/tap response
- guided placement hints
- onboarding overlays

Avoid decorative motion that distracts from clinical clarity.

## 8. Landing and Entry Experience

### Landing page requirements

- very short explanation of CARDIOVERSE
- primary CTA to enter the prototype immediately
- minimal secondary content proving seriousness:
  - two active modules
  - prototype pembelajaran klinis
  - responsif untuk perangkat mobile dan desktop

The landing page should feel like a gateway to a working system, not a showcase-heavy homepage.

### Role selection requirements

- three clear entry cards:
  - `Judge Demo`
  - `Mahasiswa`
  - `Instruktur`
- `Judge Demo` is visually prioritized
- each role has a one-sentence explanation

## 9. Dashboard Design

### Judge Demo dashboard

Purpose:

- show institutional value quickly
- demonstrate both cohort insight and learner-level detail

Content:

- cohort-level summary cards
- sample learner drill-down
- direct entry to `WAVEMAP` and `WAVEREAD`
- preview access to future modules

Suggested metrics:

- akurasi interpretasi
- tingkat penyelesaian latihan
- topik tersulit
- rekomendasi modul

### Mahasiswa dashboard

Purpose:

- continue learning quickly
- surface next best action

Content:

- saved progress summary
- continue last activity
- recommended next drill
- personal weak-topic insight
- module cards for `WAVEMAP` and `WAVEREAD`
- preview cards for `WAVEPULSE` and `WAVEFORM`

### Instruktur dashboard

Purpose:

- demonstrate teaching and monitoring value

Content:

- cohort overview
- weak topic distribution
- recent student performance
- launch session action
- selected learner drill-down

## 10. Core Module: WAVEMAP

### Product goal

Teach EKG lead placement through an interaction that feels spatial and AR-inspired in the browser while remaining technically reliable.

### v1 implementation direction

- pseudo-AR only
- no camera dependency
- mixed interaction model

### Interaction model

1. short intro overlay on first use
2. guided placement mode with visual support
3. freer placement mode with stricter validation
4. hint-first feedback
5. answer reveal only after struggle or submission
6. summary of performance and errors

### Interaction details

- users place leads on a torso/body illustration
- interface should feel layered and spatial through overlays, focus states, and depth cues
- early steps may highlight approximate body regions
- later steps reduce guidance and require more independent placement

### Validation behavior

- each lead has a target region and tolerance zone
- system checks correctness against predefined hotspots/areas
- errors should be recorded by lead and region
- feedback should explain what was wrong and why it matters clinically

### Educational behavior

- do not only say the placement is wrong
- explain anatomic relevance and lead importance where appropriate
- maintain a concise, not textbook-heavy, explanation style

## 11. Core Module: WAVEREAD

### Product goal

Train learners to interpret ECG rhythm and pattern systematically, with rule-based adaptive progression and medically credible educational reasoning.

### Data strategy

Chosen model: `Hybrid`

- curated real-case grounded interpretation structure
- dynamic synthetic-like presentation layer for interaction and visual flow where helpful

This should not claim diagnostic AI. It should present itself as an educational interpretation and drill system.

### Interaction model

1. short intro overlay on first use
2. user opens a case
3. system presents ECG in a moderate viewer
4. user performs structured analysis
5. user submits final rhythm/interpretation
6. system gives hints first when incorrect
7. final answer and reasoning shown after attempts or submission
8. adaptive next step chosen based on mistake category

### Answer structure

Mixed format:

- analyze key ECG components first
- choose or confirm final rhythm/interpretation afterward

### Viewer complexity

Moderate viewer:

- fixed primary display
- targeted educational controls only
- optional highlight or focus states
- no need for advanced zoom/pan workstation behavior in v1

### Adaptive logic

Rule-based adaptive, not black-box AI

Mistake categories may include:

- heart rate estimation
- rhythm regularity
- P-wave recognition
- PR interval reading
- QRS width recognition
- final rhythm conclusion

Adaptation rules:

- repeated weakness in one category triggers related hints
- next case selection may reinforce that category
- dashboard weak-topic metrics should reflect these same categories

### Feedback behavior

- hint first, answer later
- explanations should be educational and clinically serious
- rationale should be explicit enough that judges and students can understand the teaching value

## 12. Future Module Handling

### WAVEPULSE

Show as preview card with:

- concise concept explanation
- its role in CPR learning
- note that it is part of the larger CARDIOVERSE ecosystem

### WAVEFORM

Show as preview card with:

- concise concept explanation
- AI coaching and posture analysis intent
- note that it is part of the broader roadmap

Preview modules must look intentional, not broken or abandoned.

## 13. Content System

### Content storage

Use local JSON/content files for:

- role descriptions
- dashboard seed metrics
- module copy
- ECG case data
- hints and explanations
- weak-topic mappings
- WAVEMAP target regions and validation rules

### Reason for this choice

- easy to revise before competition
- lower implementation complexity
- avoids mixing core UI logic with volatile content

## 14. State and Persistence

### Persistence model

Use local saved state only.

Persist at minimum:

- selected role
- judge demo visit state
- last visited dashboard/module
- progress in each working module
- weak-topic profile
- completed cases/exercises

### Return behavior

If the user returns later, the app should:

- restore prior role context
- return to the relevant dashboard
- show saved progress

Do not always force a fresh start.

## 15. Session Behavior

### Judge Demo

- curated sample data only
- no setup required
- stable deterministic flow for presentation

### Mahasiswa

- local individual progress
- recommended next drill
- resumed dashboard on return

### Instruktur

- simulated cohort data
- simple session launch behavior
- no actual real-time sync requirement in v1

## 16. Medical Credibility Requirements

- use medically serious tone
- include educational prototype disclaimer where relevant
- avoid implying diagnostic approval or clinical decision autonomy
- prefer transparent, explainable educational logic
- maintain consistent terminology across dashboards and modules

The prototype should be credible enough for academic and competition evaluation, but must not overstate clinical validation.

## 17. Technical Architecture

### Framework

- Next.js
- TypeScript
- App Router

### Frontend architecture goals

- clear route separation by role and module
- reusable dashboard and card components
- isolated content/config data
- simple state management appropriate for a prototype

### Suggested technical units

- landing and entry layer
- role selection layer
- dashboard layer
- module engines:
  - `wavemap`
  - `waveread`
- local persistence utilities
- seeded data/content layer
- adaptive rule evaluation layer

## 18. Non-Functional Requirements

- fast initial understanding
- clean mobile experience
- stable desktop presentation
- reliable offline-like local behavior after load
- no heavy dependencies that weaken demo performance
- visual consistency across role flows

## 19. Success Criteria for v1

The prototype is successful if it:

- feels like a working educational system, not a slide deck
- gives judges a clear demo path in minutes
- allows student testers to complete meaningful module interactions
- shows instructor-facing educational value
- preserves medical seriousness without overselling technical maturity

## 20. Implementation Constraints

- no backend dependency required for core demo
- no real device AR dependency
- no real authentication dependency
- no true AI model requirement for educational adaptation
- no sound in v1
- bahasa Indonesia only

## 21. Open Decisions Resolved

- project root: `cardioverse_webapp`
- stack: `Next.js`
- audience: mixed
- entry: hybrid
- active modules: `WAVEMAP`, `WAVEREAD`
- inactive modules shown as preview
- dashboard first: role-based
- persistence: local saved state
- theme: clinical + innovative
- motion: moderate
- language: Bahasa Indonesia only
- WAVEMAP interaction: mixed
- WAVEMAP technical style: pseudo-AR
- WAVEREAD answer flow: mixed
- WAVEREAD adaptation: rule-based
- instructor scope: view + launch sessions
- return behavior: dashboard with saved progress
- responsive priority: mobile-first
- dashboard data shape: cohort + individual drill-down
- content volume: moderate prototype
- sound: none
- content storage: local JSON/content files
- feedback model: hint first, answer later

## 22. Next Step

After user review of this written spec, create a detailed implementation plan and then scaffold the project in `/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp`.
