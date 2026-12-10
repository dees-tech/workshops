---
workshopId: "vibe-coding-2026"
id: "hackathon-execution-playbook"
title: "Hackathon execution playbook"
type: "playbook"
summary: "Plan a team build and verify the primary journey before the pitch."
status: "published"
order: 8
updated: "2026-12-10"
version: "1.1.0"
author: "Dee's Technologies"
---

The aim is a compelling, verified core journey rather than a large number of incomplete features. Review the actual competition theme, judging criteria, AI requirements, permitted tools, submission format and deadline first. Building with AI may not satisfy a rule requiring runtime AI.

## Team operating rhythm

Agree one shared specification, acceptance criteria and GitHub repository. Assign product/scope, implementation, quality and pitch responsibilities; people can combine roles. Avoid simultaneous conflicting agent edits. Review changes and preserve recoverable commits.

| BUILD&nbsp;phase         | Suggested share of available time | Exit evidence                                                           |
| ------------------------ | --------------------------------: | ----------------------------------------------------------------------- |
| B&nbsp;—&nbsp;Begin      |                               10% | Problem, users, value hypothesis                                        |
| U&nbsp;—&nbsp;Understand |                               15% | Primary journey, maximum three must-have features, testable criteria    |
| I&nbsp;—&nbsp;Implement  |                               40% | Executable increment, actual business logic and persistence as required |
| L&nbsp;—&nbsp;Learn      |                               20% | Positive/negative tests, defects fixed or disclosed                     |
| D&nbsp;—&nbsp;Deliver    |                               15% | Verified delivery, pitch rehearsal, fallback                            |

These are suggested allocations, not organiser rules. Test during implementation too. Protect the final validation and pitch window; cut optional scope first if time slips.

## Execution gates

1. Use the [product canvas](../product-definition-canvas/) and [Quick Start prompts](../prompt-library/); validate assumptions with real feedback where feasible.
2. Select the simplest suitable architecture. Start from an [approved starter](../starter-repositories/). Save requirements and architecture in the repository.
3. Build the primary journey incrementally. Use deterministic rules for exact calculations. Use synthetic data and protect secrets.
4. Test actual behaviour; record passed, failed, not implemented and not tested. Verify persistence in the required environment.
5. Review public exposure and costs, obtain approval, deploy using the [validated starter instructions](../deployment-guide/). Repeat core tests on the deployed URL.
6. Use the [pitch template](../pitch-template/) to prepare a clear demonstration and a disclosed fallback (local build, recording or screenshots). Never claim simulated or untested functionality as working.

## Final submission check

- Organiser criteria and submission requirements met or gaps identified.
- Primary journey demonstrated with evidence.
- Source revision and instructions available as permitted.
- Public access and data safety reviewed.
- Demo URL tested; backup ready.
- AI contribution, limitations and next steps explained honestly.
- Pitch rehearsed within allocated time.
