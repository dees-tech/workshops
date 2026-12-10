---
workshopId: "vibe-coding-2026"
id: "technical-architecture"
title: "Standard technical architecture"
type: "explainer"
summary: "Choose a standalone or full-stack architecture for the demonstration."
status: "published"
order: 36
updated: "2026-12-09"
version: "1.0.0"
author: "Dee’s Technologies"
---

Choose the simplest architecture that satisfies the requirements.

## Pattern A — Standalone

```text
Browser: React / TypeScript → application logic → localStorage or IndexedDB
                      Cloudflare Workers Static Assets
```

React, TypeScript, Vite, browser persistence where required, GitHub and Cloudflare. Appropriate for single-user workflows. Data is tied to the browser/device; publishing does not make data shared.

## Pattern B — Full-stack

```text
Browser (React) → HTTPS / JSON API (Hono on Workers) → D1 database
                   One application deployment / URL
```

React, TypeScript, Vite, Hono, Workers and D1. Appropriate for shared data and server-side rules. Enforce validation and appropriate access controls server-side. Use synthetic data; do not expose unrestricted valuable data or credentials.

## Candidate mapping

| Standalone                                                                                       | Full-stack                                      |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| SmartSpend, StockWise (single-user), StudyBuddy (manual/sample quizzes), BizAssist (single-user) | SkillConnect, EventHub, CommunityCare, FoodLink |

## Delivery

Test locally, preserve changes with Git/GitHub, build, obtain approval for remote resources and deploy to Cloudflare, then repeat acceptance tests on the public URL. For shared data, create a record on one device and retrieve it on another. Direct Wrangler deployment is the intended live method; Git-based deployment is an optional follow-on.

Starter kits and simplified npm scripts are being implemented separately. Do not assume database bindings, migration scripts, credentials, public URLs or deployment commands are already available. Consult the validated starter README when published.

Prefer deterministic business logic for arithmetic, validation, scoring and inventory rules. Embedded AI is optional and outside the core workshop scope.
