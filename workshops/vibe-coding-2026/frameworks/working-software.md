---
workshopId: "vibe-coding-2026"
id: "working-software"
title: "What is working software?"
type: "explainer"
summary: "Define working software and verify it with the validation checklist."
status: "published"
order: 30
updated: "2026-12-09"
version: "1.0.0"
author: "Dee’s Technologies"
---

Working software is an executable software solution that enables its intended users to perform defined tasks, produces the expected outcomes and satisfies agreed acceptance criteria under specified conditions.

| Dimension  | Question                                               |
| ---------- | ------------------------------------------------------ |
| Executable | Can it run?                                            |
| Functional | Can users complete intended tasks?                     |
| Correct    | Does it produce expected results?                      |
| Verifiable | Can we independently demonstrate that it works?        |
| Accessible | Can intended users use it under the agreed conditions? |
| Bounded    | Do we understand its limitations?                      |

An idea, specification, wireframe or unexecuted source code is not evidence of working software. A functional prototype can qualify within its scope; a clickable mockup does not necessarily qualify.

| Looks like it works        | Evidence it works                      |
| -------------------------- | -------------------------------------- |
| Form displays success      | Valid submission is actually processed |
| Dashboard displays numbers | Numbers reflect underlying records     |
| Search bar exists          | Relevant results are returned          |
| Record appears             | Data persists where required           |
| Button exists              | Intended operation occurs              |

## Defining done

Functional requirements state what software does; non-functional requirements state quality expectations or constraints. Acceptance criteria define observable success before implementation.

Example: Given stock of 15, when four units are sold, then stock becomes 11. Given stock of 11, when twelve units are sold, then the operation is rejected.

## Validation checklist

- Executability and primary end-to-end journey.
- Core features, calculations and business rules.
- Valid and invalid inputs, boundaries and failures.
- Data creation, retrieval and persistence where required.
- Usability, accessibility, proportionate security and privacy.
- Independent test evidence and known limitations.

Record each criterion as Passed, Failed, Not implemented or Not tested. Do not treat an agent's completion claim as evidence.

Working software is not necessarily valuable software or production-ready software.
