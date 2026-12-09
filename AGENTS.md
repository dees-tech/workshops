# Agent instructions

Build a public, reusable workshop hub for attendees arriving by QR code on mobile devices. Read the product, architecture, publishing and acceptance specifications before changing behavior.

- G0 was approved on 9 December 2026. Record human approval before advancing past each subsequent gate. G5 requires explicit approval of the remote, visibility, production destination and approved content. Keep all work local until authorized.
- Use Astro static output, strict TypeScript, semantic HTML and shared CSS tokens. Use canonical workshop sources and base-aware URLs. Keep the public hub account-free and avoid backend services, analytics, embeds and client JavaScript by default.
- Use confirmed event facts, materials, assets and URLs. Keep private drafts outside this checkout and its Git history. Publish downloadable files only through the approved inventory. Use synthetic demonstration data.
- During implementation run formatting, lint, type, schema, unit, build, internal-link and browser checks. Include both hosting profiles, keyboard and screen reader checks, mobile voting and unavailable-provider behavior.
- Treat third-party links, materials and workflows as reviewable dependencies. Keep credentials, private documents and participant data out of source and artifacts. Restrict deploy permissions to the deployment job.
- Report the gate, changes, commands and evidence, open decisions and approval needed. Identify checks still pending and record new architectural decisions in an ADR.
