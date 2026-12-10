---
workshopId: "vibe-coding-2026"
id: "prompt-library"
title: "BUILD Quick Start prompt library"
type: "prompt"
summary: "Five Quick Start prompts covering the BUILD workflow."
status: "published"
order: 40
updated: "2026-12-09"
version: "1.0.0"
author: "Dee’s Technologies"
---

Use one prompt per BUILD phase. Review the output before moving on. Replace bracketed inputs with project-specific information.

## QS01 — Begin with the problem

**Tool:** ChatGPT, Claude or Gemini  
**Output:** Problem statement, users and outcomes  
**Review checkpoint:** Is the problem understood and worth solving?

```text
Act as a product discovery partner. I want to build software around [IDEA OR PROBLEM]. Identify the actual problem, affected users, current workflows, inadequacies, potential value and assumptions to validate. Propose a concise problem statement, intended users and measurable desired outcomes. Challenge assumptions; do not assume the initial idea is the best solution. Do not write code.
```

## QS02 — Understand and define requirements

**Tool:** ChatGPT, Claude or Gemini  
**Output:** Reviewed product specification  
**Review checkpoint:** Can the proposed solution be objectively tested?

```text
Act as a product manager and software analyst. Using the agreed problem and users, define the product objective, value proposition, one primary end-to-end journey and at most three core features. Include functional and essential non-functional requirements, business rules, data requirements, testable acceptance criteria, exclusions and unresolved questions. Keep scope achievable within [AVAILABLE TIME AND RESOURCES]. Distinguish mandatory features from enhancements. Use Given/When/Then where appropriate. Produce a concise specification for a coding agent. Do not implement yet.
```

## QS03 — Implement incrementally

**Tool:** Codex or Cursor  
**Output:** Locally executable application  
**Review checkpoint:** Can users complete the primary workflow?

```text
Act as a software engineer. PRODUCT SPECIFICATION: [PASTE APPROVED SPECIFICATION]. Inspect the repository, code, configuration and project instructions. Choose the simplest suitable architecture: responsive React/TypeScript/Vite web application, browser storage for single-user functionality, or Hono/Cloudflare D1 for shared data when using the full-stack starter. Use deterministic rules and synthetic data. Identify assumptions, dependencies, implementation plan, primary journey and test approach. Implement the agreed scope incrementally, prioritising actual functionality. Ensure interactions work, business rules are enforced, persistence meets requirements, inputs are validated, foreseeable errors handled and relevant tests included. Run locally. Do not add unrelated features, embedded AI or infrastructure. Do not deploy publicly or create billable resources without approval. Report changes, run instructions, tests, defects, limitations and incomplete requirements.
```

## QS04 — Learn and validate

**Tool:** Codex or Cursor and browser  
**Output:** Test evidence and corrected functionality  
**Review checkpoint:** Can we independently prove it works?

```text
Act as a software quality engineer. Evaluate the implementation against the approved specification and acceptance criteria. Do not infer functionality from an interface or source code. Identify and execute tests where possible; compare expected and actual results. Verify primary user journeys, calculations, valid/invalid inputs, persistence, duplicate submissions, failures, mobile usability and appropriate security/privacy. Correct confirmed defects without unrelated changes; rerun affected tests. Classify each criterion as Passed, Failed, Not implemented or Not tested. Provide evidence and manual browser tests. Do not claim untested functionality works or claim production readiness.
```

## QS05 — Deliver and demonstrate

**Tool:** Codex or Cursor, GitHub, Cloudflare  
**Output:** Verified deployed software if authorised  
**Review checkpoint:** Can intended users access and use it?

```text
Act as a software delivery engineer. Inspect the repository and approved Cloudflare architecture; determine static hosting, backend, database, secrets and migrations required. Confirm production build, acceptance test results, synthetic data, no exposed secrets, required account configuration, costs, public exposure and version being deployed. Prepare deployment commands; do not publish or create remote or billable resources until approved. After authorised deployment, provide public URL, check availability, retest primary journey and persistence, record differences and limitations. Prepare a short demonstration covering problem, users, solution, actual functionality, evidence and remaining work.
```
