# Risks and dependencies

- **Event deadline, 11 December 2026.** Delivery owner must agree on a minimum event-day release and reserve time for gate reviews, deployment verification and QR scanning. Scope changes require owner approval.
- **Workshop materials and detailed project specs pending.** Facilitator supplies agenda, learning materials, downloads, eight detailed candidate specs and approved external resources. Use approved availability notices until supplied.
- **Polling provider and rules pending.** Facilitator selects ranked provider and confirms URL, anonymous access, scoring, tie rules, mobile accessibility, privacy and outage procedure. Rehearse opening and closing ahead of the workshop.
- **Branding and contact URLs.** Brand owner reviews the pinned workshop brand package under `vendor/design-system/` (checksums in `vendor/design-system/checksums.json`, decision in `docs/decisions/0005-workshop-brand.md`). When working from the Dee’s workspace checkout, the upstream design-system repository may also be available at `../../shared/design-system/`. Approve a release and asset usage before incorporating it. Company LinkedIn is supplied. Confirm the other destinations individually.
- **GitHub Pages destination and visibility pending.** Repository owner confirms account, plan, visibility, branch and domain. Plan limits and DNS affect the public launch. Keep deployment disabled until G5.
- **Draft leakage and licensing.** Content owner reviews source, history and build artifacts. Approve code/content licensing and third-party distribution rights before repository publication.
- **Static updates during voting.** Delivery owner measures build and deployment turnaround and nominates an operator. Facilitator communicates status in the room during provider or deployment outages.
- **Supply chain and compatibility.** Engineering checks supported Node and peer ranges, audits the lockfile and reviews pinned Actions before enabling deployment.
