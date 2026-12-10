---
workshopId: "vibe-coding-2026"
id: "working-software-checklist"
title: "Working software checklist"
type: "checklist"
summary: "Assess a prototype and record what was verified."
status: "published"
order: 7
updated: "2026-12-10"
version: "1.1.0"
author: "Dee's Technologies"
---

Project: __________ Revision: __________ Tester/date: __________
Environment: local / deployed URL (if applicable): __________

Use the [working software guide](../working-software/) and QS04 and QS05 from the [Quick Start library](../prompt-library/). Record evidence, not merely agent claims.

Mark each applicable item Passed, Failed, Not implemented or Not tested. Mark an inapplicable item N/A with a reason; do not count it as passed.

| Check                                                | Status | Evidence / limitation |
| ---------------------------------------------------- | ------ | --------------------- |
| Application starts and renders                       |        |                       |
| Primary end-to-end journey completes                 |        |                       |
| Every mandatory feature works                        |        |                       |
| Calculations and business rules are correct          |        |                       |
| Invalid inputs are rejected                          |        |                       |
| Boundary cases and foreseeable failures handled      |        |                       |
| Duplicate/conflicting actions handled where required |        |                       |
| Records can be created and retrieved                 |        |                       |
| Persistence survives refresh/restart as required     |        |                       |
| Shared data verified on two devices if required      |        |                       |
| Mobile and keyboard usability checked                |        |                       |
| No exposed credentials or actual sensitive demo data |        |                       |
| Appropriate access controls for intended use         |        |                       |
| Build succeeds; relevant automated tests executed    |        |                       |
| Public URL loads after authorised deployment         |        |                       |
| Core tests repeated on deployed application          |        |                       |
| Known limitations documented                         |        |                       |

## Test evidence log

| Acceptance ID | Expected | Actual | Status | Evidence / next action |
| ------------- | -------- | ------ | ------ | ---------------------- |
| AC-01         |          |        |        |                        |
| AC-02         |          |        |        |                        |
| AC-03         |          |        |        |                        |

## Decision

- Working within agreed scope, with evidence.
- Partially working; explain gaps before demonstrating.
- Not yet verified.

Public deployment is a separate decision. Stop if secrets, inappropriate access, sensitive data exposure or unapproved costs are present. A passing prototype is not proof of production readiness. Browser-local storage is not evidence of shared persistence.
