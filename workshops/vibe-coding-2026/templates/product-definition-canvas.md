---
workshopId: "vibe-coding-2026"
id: "product-definition-canvas"
title: "Product definition canvas"
type: "template"
summary: "Define problem, scope, user journey and acceptance criteria."
status: "published"
order: 6
updated: "2026-12-10"
version: "1.1.0"
author: "Dee's Technologies"
---

Complete with your team before implementation. Use QS01 and QS02 from the [Quick Start library](../prompt-library/). Record assumptions separately from evidence.

| Field                              | Your answer |
| ---------------------------------- | ----------- |
| Project name                       |             |
| Problem (not proposed solution)    |             |
| Intended users                     |             |
| Current workflow and pain points   |             |
| Evidence / assumptions to validate |             |
| Desired user outcome and value     |             |
| Primary end-to-end journey         |             |
| Feature 1 (must have)              |             |
| Feature 2 (if necessary)           |             |
| Feature 3 (if necessary)           |             |
| Explicitly out of scope            |             |
| Business rules and invalid inputs  |             |
| Data required; local or shared?    |             |
| Quality and safety constraints     |             |
| Time and team constraints          |             |
| Architecture choice and reason     |             |

## Acceptance criteria

| ID    | Given (initial condition) | When (action) | Then (observable outcome) |
| ----- | ------------------------- | ------------- | ------------------------- |
| AC-01 |                           |               |                           |
| AC-02 |                           |               |                           |
| AC-03 |                           |               |                           |
| AC-04 |                           |               |                           |

Include at least one invalid-input case and a persistence check if required. Example: Given stock of 15, when four units are sold, then stock becomes 11. Given stock of 11, when twelve units are sold, then reject the operation without changing stock.

**Review gate:** Can the team explain the problem, complete one meaningful journey, and independently test every mandatory requirement? Save approved answers in the repository's product specification and acceptance criteria documents.
