---
workshopId: "vibe-coding-2026"
id: "comprehensive-prompt-library"
title: "Comprehensive BUILD prompt library"
type: "prompt"
summary: "Sixteen prompts for discovery, implementation, validation and delivery."
status: "published"
order: 41
updated: "2026-12-10"
version: "1.1.0"
author: "Dee’s Technologies"
---

## Start with no project context

Project context is the information your AI tool needs about who the app is for, what it should do, what is out of scope and how you’ll tell that it works. If you only have an idea, follow [Set up your project](../project-setup/) to choose a starter, draft that information in a blank AI chat and save it in your starter folder.

For discovery prompts P01 and P02, you can start in a conversational AI tool with the project brief or a few sentences describing your user and problem. Paste that text before the prompt and ask the AI to flag assumptions for you to review. Save agreed decisions in `docs/product-specification.md`.

For implementation and testing prompts, open your starter folder in the coding agent first. Give it the task number and the requirement you want it to work on. Use this opening prompt once per new agent session.

```text
Read AGENTS.md, README.md, docs/product-specification.md and docs/acceptance-criteria.md in the current project folder. Tell me which files you could read, then summarise the approved user journey, scope and acceptance checks. Ask me about anything missing that changes the next step. Wait before editing files.
```

If the AI tool cannot read your workspace, paste the relevant excerpts. Replace any bracketed placeholders before sending a prompt. Use only the prompts that match your current task and record agreed changes in the project files.

## P01 — Problem discovery

**BUILD phase:** B · **Suggested tool:** Conversational AI

```text
Work from the approved project context. Identify affected people, current workflows, frustrations, frequency, impact, workarounds, desired outcomes and assumptions. Separate facts from assumptions; do not invent research or feedback. Propose validation with users and a problem statement.
```

## P02 — Solution exploration

**BUILD phase:** B · **Suggested tool:** Conversational AI

```text
Work from the approved project context. Compare three approaches using user value, complexity, time, accessibility, operating requirements, cost, risk and available resources. Recommend the smallest useful solution; explain trade-offs and assumptions. Do not implement.
```

## P03 — Product definition and MVP

**BUILD phase:** U · **Suggested tool:** Conversational AI

```text
Work from the approved project context. Define objective, target users, value proposition, primary journey, at most three essential features, future features, exclusions and success measures within available time/resources. Prioritise a complete workflow.
```

## P04 — Requirements

**BUILD phase:** U · **Suggested tool:** Conversational AI

```text
Work from the approved project context. Assign requirement IDs. Include user actions, expected behaviour, business rules, data, validation, errors, security, usability/accessibility, performance and persistence as relevant. Distinguish functional and non-functional requirements; classify must/should/could/out of scope; flag contradictions.
```

## P05 — Acceptance criteria

**BUILD phase:** U · **Suggested tool:** Conversational AI

```text
Work from the approved project context. For mandatory requirements, define initial condition, action, expected outcome, data changes, positive/negative and boundary tests. Use Given/When/Then. Ensure independent verification; identify untestable requirements; do not expand scope.
```

## P06 — Architecture

**BUILD phase:** I · **Suggested tool:** Coding agent

```text
Work from the approved project context. Assess interface, client logic, backend, shared storage, authentication/authorisation, integrations and file storage. Prefer standalone if sufficient; otherwise full-stack. Preferred stack React, TypeScript, Vite, Hono when required, Workers and D1. Provide diagram, recommendation, alternatives and limitations; do not implement.
```

## P07 — Implementation planning

**BUILD phase:** I · **Suggested tool:** Coding agent

```text
Work from the approved project context. Inspect repository, project instructions, requirements, criteria and architecture. Plan increments with objectives, requirement IDs, components, dependencies, deliverables, tests and completion criteria. Prioritise executable primary journey. Identify risks and assumptions; wait for plan approval.
```

## P08 — UI and UX

**BUILD phase:** I · **Suggested tool:** Coding agent

```text
Work from the approved project context. Implement only approved screens/interactions. Prioritise navigation, responsive layout, readable typography, contrast, feedback, loading/empty/success/error states and validation. Do not simulate successful unimplemented operations. Distinguish placeholders and verify primary journey.
```

## P09 — Core implementation

**BUILD phase:** I · **Suggested tool:** Coding agent

```text
Work from the approved project context. Implement [REQUIREMENT IDS AND DETAILS] against [ACCEPTANCE CRITERIA]. Inspect existing code, follow architecture/conventions, enforce actual behaviour, validation and error handling; add tests and run application/suites. Report changes, requirements, results, defects and deviations. No scope expansion.
```

## P10 — Data and business logic

**BUILD phase:** I · **Suggested tool:** Coding agent

```text
Work from the approved project context. Implement necessary data operations and deterministic business rules. Reject invalid data, handle duplicates/conflicts, verify persistence and cross-device sharing when required. Use constraints and transactions where appropriate. Avoid hosted DB for sufficient browser storage. Use synthetic data; test and document limits.
```

## P11 — Functional testing

**BUILD phase:** L · **Suggested tool:** Coding agent

```text
Work from the approved project context. Create and execute tests for journeys, features, business rules, valid/invalid inputs, boundaries, persistence and relevant browser/mobile behaviour. Record test ID, requirement ID, expected, actual, status and evidence. Identify manual checks; never claim an unexecuted test passed.
```

## P12 — Debugging

**BUILD phase:** L · **Suggested tool:** Coding agent

```text
Work from the approved project context. Investigate [OBSERVED DEFECT], [EXPECTED BEHAVIOUR], [EVIDENCE]. Reproduce where possible, identify root cause, apply smallest correction, add regression test where practical, rerun affected tests. Report cause, changes, verification and uncertainty; avoid unrelated refactoring.
```

## P13 — Security and quality

**BUILD phase:** L · **Suggested tool:** Coding agent

```text
Work from the approved project context. Review validation, exposed credentials, sensitive data, authentication/authorisation, unrestricted access, dependencies, errors, integrity, accessibility, maintainability and operational limitations. Classify severity, distinguish confirmed from potential, prioritise fixes and flag deployment blockers. Do not claim production readiness.
```

## P14 — Deployment preparation

**BUILD phase:** D · **Suggested tool:** Coding agent

```text
Work from the approved project context. Inspect repo and approved Cloudflare environment. Verify install, local run, tests, build, configuration, DB bindings/migrations, secrets and access controls. Provide simple scripts and manual steps; identify costs and exposure. No remote resources or deployment without approval.
```

## P15 — Deployment verification

**BUILD phase:** D · **Suggested tool:** Coding agent

```text
Work from the approved project context. At [PUBLIC URL], verify availability, loading, primary journey, rules, persistence, cross-device data where needed, mobile usability, failure handling and absence of sensitive data. Compare local/deployed results; record evidence and defects; distinguish automated from manual checks.
```

## P16 — Demonstration and pitch

**BUILD phase:** D · **Suggested tool:** Conversational AI

```text
Work from the approved project context. Using actual implementation, tests and limitations, prepare a demonstration within [TIME]: problem, users, value, primary journey, actual working functionality, evidence, AI contribution, technical trade-offs, limits and next steps. Do not claim unimplemented or untested features.
```
