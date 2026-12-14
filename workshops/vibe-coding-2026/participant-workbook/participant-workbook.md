---
workshopId: "vibe-coding-2026"
id: "participant-workbook"
title: "Participant workbook"
type: "workbook"
summary: "Use the workshop exercises to record decisions, evidence and next steps."
status: "published"
order: 5
updated: "2026-12-13"
version: "1.1.1"
author: "Dee's Technologies"
---

Vibe Coding: From Idea to Working Software — Dee’s Technology Solutions

Use this workbook alongside the [BUILD framework](../build-framework/), [Quick Start prompts](../prompt-library/), [comprehensive prompt library](../comprehensive-prompt-library/), [countdown timer guide](../countdown-timer/), [project briefs](../../#projects), [product definition canvas](../product-definition-canvas/) and [working software checklist](../working-software-checklist/) in the hub. The core focus is building with AI, not embedding AI in software.

## 1. Learn and observe

- What is the difference between a visible interface and verified working software?
- Name one application you would like to build and the problem it solves.
- During the countdown demo, predict the behaviour of Start, Pause, Resume and Reset. What should happen at zero? What about invalid input or a page refresh?
- Record one ambiguity and how you would clarify it.

## 2. Choose your tools

| Activity                | My chosen tool | Why? |
| ----------------------- | -------------- | ---- |
| Discover / plan         |                |      |
| Implement / debug       |                |      |
| Version and collaborate |                |      |
| Test                    |                |      |
| Deploy                  |                |      |

Workshop choices: ChatGPT, Claude or Gemini; Codex or Cursor; GitHub; Cloudflare Workers; D1 where shared data is needed; browser and automated tests.

## 3. Apply BUILD to your project

| Phase | Activity                                                   | Evidence to retain                      |
| ----- | ---------------------------------------------------------- | --------------------------------------- |
| B     | Use QS01; describe users, problem and desired outcomes     | Problem statement and assumptions       |
| U     | Use QS02 and the product definition canvas                 | Approved scope and acceptance criteria  |
| I     | Use QS03 in the appropriate starter; implement one journey | Source revision and running application |
| L     | Use QS04 and working software checklist                    | Actual test results and fixes           |
| D     | Use QS05 after approval; deploy and repeat tests           | URL, verification and limitations       |

Use the 35-minute exercise to define the problem, identify users, map the main journey and agree on acceptance criteria. Start implementing the first step if time allows.

## 4. Architecture decision

Does the primary workflow require shared records between devices, server-side operations or centralised rules? If not, a standalone browser app may suffice. If yes, use the full-stack starter. Explain your choice and limitations. Consult the [architecture guide](../technical-architecture/) and [starter kits](../starter-repositories/).

## 5. Reflect and improve

- What changed from your original idea?
- Which acceptance criteria passed? Which remain unverified?
- What did AI get wrong, and how did you discover it?
- What would prevent real users from using this safely?
- What is the next smallest useful increment?

Use synthetic data. Never expose secrets. Do not publish without reviewing access, cost and privacy. The organiser's actual hackathon rules take precedence over this workbook.
