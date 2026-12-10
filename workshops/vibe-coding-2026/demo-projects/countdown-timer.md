---
workshopId: "vibe-coding-2026"
id: "countdown-timer"
title: "Vibe Coding 101 — Countdown timer"
type: "demo"
summary: "Build and test a countdown timer in the introductory demonstration."
status: "published"
order: 50
updated: "2026-12-09"
version: "1.0.0"
author: "Dee’s Technologies"
---

The aim is to experience idea → prompt → visible solution → feedback → improved result. Start from a technical foundation without prebuilt timer logic.

## First prompt

```text
Build a simple, responsive web application that allows a user to enter a duration and start a countdown timer.
Include Start, Pause and Reset controls.
When the countdown reaches zero, display a clear completion message.
Make the interface clean and suitable for use on mobile and desktop devices.
```

## Follow-up prompt

```text
Add quick-select buttons for 5, 15, 30 and 60 minutes.
Show the remaining time clearly.
Prevent users from entering invalid durations.
```

## Verify actual behaviour

| Action           | Expected result                      |
| ---------------- | ------------------------------------ |
| Start            | Remaining time decreases             |
| Pause            | Countdown stops                      |
| Resume           | Countdown continues correctly        |
| Reset            | Returns to agreed state              |
| Reach zero       | Completion message appears           |
| Invalid duration | Input rejected                       |
| Refresh          | Behaviour matches agreed requirement |

Discuss ambiguity: should reset restore the selected duration, zero or a default? Should the timer continue through refresh or background tabs? Define requirements before treating these as failures. The timer does not require shared data unless requirements change. This demonstration is separate from the audience vote.
