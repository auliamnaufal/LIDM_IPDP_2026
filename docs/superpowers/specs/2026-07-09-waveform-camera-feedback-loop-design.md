# WAVEFORM Camera Feedback Loop Design

## Context

WAVEFORM is the CARDIOVERSE module for camera-based skill coaching. The current page is a static permission/demo screen. The next stage should communicate the intended training flow: a phone is placed on a tripod or held by another student, aimed at the learner performing RJP/CPR or lifting-and-moving technique, then feedback is returned as text overlay or real-time audio cues.

This stage must not claim that a production AI model is already validating technique. It should provide a realistic frontend prototype and a clean integration contract for a future video-analysis service.

## Scope

Implement a frontend prototype with:

- Scenario selection for `RJP` and `Lifting & Moving`.
- Output selection for `Teks` and `Audio`.
- Camera coaching surface that explains tripod/friend placement.
- Session controls: start, pause, and reset.
- Simulated real-time feedback events shaped like future AI responses.
- Text overlay feedback and audio-mode visual indication.
- Technique checklist and current session summary.
- Educational disclaimer that feedback is simulation/training support, not clinical validation.

Out of scope:

- Training or embedding a pose-estimation or medical AI model.
- Real-time video upload to a backend.
- Clinical performance certification.
- Storing identifiable camera/video data.

## User Flow

1. User opens `/prototype/mahasiswa/waveform`.
2. User chooses scenario: `RJP` or `Lifting & Moving`.
3. User chooses feedback output: `Teks` or `Audio`.
4. User reads setup guidance: position phone on tripod or ask a friend to hold it steadily with the full body/action area visible.
5. User starts the session.
6. The prototype shows a camera frame and emits simulated coaching feedback.
7. User can pause or reset.
8. The page shows recent feedback, active coaching focus, and a session summary.

## Feedback Event Contract

The frontend should consume events in this shape:

```ts
type WaveformFeedbackEvent = {
  id: string;
  scenario: "rjp" | "lifting";
  severity: "good" | "warning" | "critical";
  channel: "text" | "audio";
  title: string;
  message: string;
  focusArea: string;
  timestampSeconds: number;
};
```

For this stage, events are deterministic simulated data. A future AI service can replace the simulator if it returns the same event contract.

## Scenario Content

### RJP

Feedback should focus on:

- hand position on lower half of sternum
- straight arm posture
- compression rate target of 100–120/min
- adult compression depth target of 5–6 cm
- full chest recoil
- minimizing interruption

### Lifting & Moving

Feedback should focus on:

- stable base of support
- neutral spine and straight back
- coordinated team count
- patient/object kept close to body
- avoiding twisting while lifting
- clear communication before movement

## UI Structure

The page remains inside `MobileAppShell` and follows the existing mobile prototype style.

Sections:

- Header: module title, scenario segmented control, output toggle.
- Setup panel: tripod/friend instruction, frame checklist.
- Camera coach surface: dark video-like frame, guide overlay, current feedback card.
- Controls: start/pause/reset.
- Live feedback feed: last few events.
- Session insight: counts by severity and active weak focus.
- Disclaimer: educational simulation only.

## Error and Permission Handling

This prototype can use a simulated camera surface by default. If later real `getUserMedia` is enabled, failure states should be explicit:

- camera denied
- camera unavailable
- insecure context

The module must still be usable in demo mode without camera access.

## Testing

Add/adjust tests for:

- initial setup instructions mention tripod/friend positioning
- scenario switch changes coaching content
- output toggle changes feedback channel label
- starting a session shows simulated feedback
- pause stops the active session state
- reset returns to the setup state

## Acceptance Criteria

- WAVEFORM clearly presents the camera feedback-loop concept.
- RJP and lifting scenarios have distinct coaching content.
- Text/audio output modes are visible and interactive.
- Simulated feedback uses a structured event shape compatible with a future AI backend.
- User-facing copy avoids claiming validated AI or clinical diagnosis.
- Tests pass with the existing frontend test runner.
