# CARDIOVERSE Redesign Design Spec

Date: 2026-07-08
Topic: CARDIOVERSE prototype redesign for stronger product quality and better learning flow
Status: Approved in conversation, pending final user review of written spec

## 1. Objective

Redesign the current CARDIOVERSE prototype so it feels less basic, removes unnecessary role complexity, improves the student product experience, fixes `WAVEREAD` into a usable case-based drill, and raises the visual quality of the application to a clinically serious premium standard.

This redesign is not a full rebuild. It is a focused productization pass over the current prototype.

## 2. Product Strategy

Chosen direction: `Approach B — Productized learning prototype`

This direction was selected because it directly addresses the four requested changes:

- reduce the app to two roles only
- give students a full-featured dashboard
- make `WAVEREAD` actually work
- improve the overall UI design substantially

## 3. Scope of This Redesign

### In scope

- replace role-entry flow with direct login
- remove `Judge Demo`
- keep only `Mahasiswa` and `Instruktur`
- redesign student dashboard into a balanced learning hub
- redesign instructor dashboard into a polished but simpler operational view
- upgrade `WAVEREAD` into a working case-based drill
- improve overall UI system and page composition
- keep local saved state and demo-backed data model

### Out of scope

- real backend authentication
- cloud persistence
- real-time classroom synchronization
- full medical simulator fidelity
- production diagnostic logic
- advanced waveform editor tools

## 4. Entry Model

### New entry flow

The application no longer starts with a role picker. It now starts directly at a login page.

### Login behavior

- use an `email/password` form
- credentials are still validated locally against demo-backed account definitions
- no manual role selection
- role is inferred from the account used to log in

### Demo access behavior

Credentials should not be shown as visible static text on the page. Instead:

- demo access remains available through hidden or subtle autofill buttons
- this keeps the login interface professional while maintaining presentation usability

## 5. Role Model

Only two roles remain:

- `Mahasiswa`
- `Instruktur`

`Judge Demo` is removed entirely.

The prototype should still be presentation-friendly, but that is now handled through curated account flows and stronger dashboard design, not a third role.

## 6. Student Experience

### Strategic priority

The student experience is the primary focus of this redesign.

The student dashboard should become the strongest page in the application and the clearest expression of CARDIOVERSE as a learning product.

### Dashboard model

The student dashboard is a `balanced learning hub`.

This means the page should show:

- current performance
- today’s recommended learning action
- module access
- recent activity
- guidance on what to do next

### Hero section

The top section is a `combined hero`.

It combines:

- today’s adaptive drill
- streak information
- overall performance snapshot
- next recommended action

This hero should be the most visually distinctive part of the student dashboard.

### Required student dashboard sections

- `Combined hero`
- `Performance overview`
- `Daily drill`
- `Recent activity`
- `Module access`
- `Learning insight`

### Daily drill behavior

The daily drill should not always open the same module.

It should use an adaptive recommendation based on saved weakness and progress data to choose between:

- `WAVEMAP`
- `WAVEREAD`

The logic remains rule-based and transparent.

## 7. Instructor Experience

### Strategic priority

The instructor view remains important but is intentionally simpler than the student experience.

### Dashboard model

The instructor dashboard should present educational monitoring value clearly and efficiently.

It should look credible and polished without becoming as visually elaborate as the student dashboard.

### Required instructor dashboard sections

- `Class summary hero`
- `Student performance list`
- `Weak topic overview`
- `Session launcher`
- `Module shortcuts`

### Instructor design intent

- clear
- operational
- controlled
- professional

It should communicate that the system can support teaching decisions without overpromising live classroom infrastructure.

## 8. WAVEREAD Redesign

### Core requirement

`WAVEREAD` must become a working case-based drill.

The current placeholder interaction is insufficient. The redesign must ensure that the ECG strip is visible and the module has a real educational flow.

### Required behavior

`WAVEREAD` should:

- show a case immediately
- render an ECG strip reliably
- allow structured interpretation
- accept a final interpretation
- provide hint-first feedback
- progress to the next case using rule-based weakness logic

### ECG strip rendering strategy

Chosen direction: `Hybrid`, biased toward `SVG-rendered strips`

This means:

- the strip should be rendered primarily in-app using SVG
- the case model may still be structured like real clinical examples
- the rendering approach should favor reliability and visual clarity

### Why SVG-first

- avoids the current blank strip problem
- supports consistent scaling across devices
- allows better visual integration into the app UI
- avoids dependency on external image quality or loading conditions

### WAVEREAD structure

The screen should include:

- `Case header`
- `ECG viewer`
- `Analysis panel`
- `Hint and feedback panel`
- `Next case action`

### Analysis model

The learner should work through:

- rhythm regularity
- heart rate estimate
- P-wave assessment
- QRS width
- final interpretation

### Logic model

- no black-box AI diagnosis
- no claim of clinical automation
- use explainable rule-based progression
- keep learning logic aligned with weakness categories

## 9. WAVEMAP Relationship

`WAVEMAP` remains part of the app and should continue to work.

However, this redesign does not require a full conceptual rewrite of `WAVEMAP`. Its role in this iteration is to:

- remain functional
- integrate properly into the stronger student dashboard
- participate in adaptive daily drill recommendation

If visual updates are made, they should align with the new premium UI system.

## 10. Visual Direction

Chosen visual direction: `Clinical + premium`

The current interface is too generic and too flat. The redesign should feel more deliberate and product-level without losing medical seriousness.

### Core visual goals

- stronger hierarchy
- better spacing rhythm
- more premium composition
- better typography scale
- more distinctive but restrained accents
- more intentional layout framing

### Light theme requirement

The app remains light theme only.

### What should change

- login page should feel polished and intentional
- student dashboard should have a memorable hero and better section grouping
- instructor dashboard should be cleaner and more authoritative
- `WAVEREAD` should feel like a real clinical learning tool
- cards and panels should not all look identical

### Visual behavior

Use restrained motion and state transitions only where they clarify interaction.

Do not use decorative futuristic effects that make the medical prototype feel gimmicky.

## 11. UX System Changes

### Current problem

The prototype currently relies too heavily on repeated simple cards and shallow layout patterns.

### Required UX improvements

- reduce repetitive default card layouts
- introduce stronger page-level composition
- create clearer visual hierarchy between hero, secondary, and supporting sections
- improve whitespace discipline
- improve alignment and grouping
- make each major page feel intentionally structured rather than assembled from interchangeable boxes

### Product-level expectation

This redesign should make the app read like a serious product prototype rather than an early technical scaffold.

## 12. Persistence and Demo Behavior

Local saved state remains the persistence model.

Persisted behavior should include:

- remembered login session or current account context as appropriate
- student performance summary
- weak-topic data
- module progress
- recent activity
- recommended next drill

The new login flow should still fit within local/demo-backed behavior rather than requiring backend infrastructure.

## 13. Content and Data Model Impact

The redesign will require updates to the local content/config structure to support:

- demo accounts with inferred roles
- richer student dashboard content
- instructor dashboard summaries
- `WAVEREAD` cases with SVG-ready rendering data
- rule-based recommendation input for the daily drill hero

All of this should remain local-content driven in this phase.

## 14. Success Criteria

This redesign is successful if:

- only `Mahasiswa` and `Instruktur` remain
- login flow feels credible and usable
- student dashboard feels substantially richer and more product-like
- instructor dashboard remains solid and clear
- `WAVEREAD` visibly works and supports a usable case drill
- the overall UI no longer feels basic

## 15. Constraints

- keep local demo architecture
- keep light theme
- keep the medical tone serious
- avoid diagnostic claims
- prioritize student-facing quality
- maintain mobile responsiveness
- do not introduce unnecessary backend complexity

## 16. Next Step

After user review of this written spec, create a revised implementation plan and then execute the redesign in `/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp`.
