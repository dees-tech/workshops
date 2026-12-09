# Acceptance criteria and definition of done

## G0 acceptance

A local Git repository contains project guidance, product and architecture specifications, publication and deployment contracts, ADRs, a delivery plan, acceptance criteria and a risk register. Confirmed inputs and approval decisions are visible in the documentation. Review the document links and repository boundaries. G0 is complete for handoff when this evidence is available and the implementation decision is pending with the owner.

## Release acceptance

- **Routes and navigation.** Playwright visits home, directory, about, the canonical workshop, a resource and a missing path. A phone-sized viewport reaches voting and materials from the landing page. Exercise direct QR-equivalent entry without authentication and with JavaScript disabled.
- **Content integrity.** Schema checks reject duplicate IDs, invalid dates and versions, unsafe destinations, unavailable files and invalid state combinations. Build fixtures verify that draft and archived entries emit no routes, references or download bytes and forthcoming entries emit metadata only. A second fictional workshop works through the same templates.
- **Voting.** Tests exercise all five states, shortlist and selection validation, missing config and unavailable-provider guidance. During rehearsal, complete the real anonymous ranking flow from a mobile device and reconcile the top three with the provider's scoring and tie rules.
- **Accessibility and mobile.** Verify visible keyboard focus, logical tab order, skip link, semantic navigation and headings, text status announcements, accessible names and WCAG 2.2 AA contrast. Run an automated accessibility scan and record manual keyboard and screen reader findings. Inspect narrow layouts, zoom and print.
- **Links and downloads.** Scan generated internal links, anchor fragments and file references under both bases. Manually verify approved external destinations and access each download without credentials. Review link text and file labels.
- **Build and security.** Run format, lint, type, schema, unit and browser checks from a clean locked install. Verify both Pages base profiles, audit dependencies and inspect tracked history and release artifacts. Record privacy review, absence of private data and release approval.
- **Production.** Confirm the public canonical URL, correct asset and download paths and no sign-in requirement. Verify the published voting state, 404 recovery, HTTPS and QR scans on two mobile platforms.

A gate is done when its deliverables are available for review, relevant checks have recorded results and material issues have an owner and disposition. Release is done when G5 approval and smoke tests are recorded alongside the commit, URL and verified QR artifact. G0 provides specifications only. Implementation, browser checks, deployment and QR validation belong to later gates.
