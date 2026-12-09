# Architecture specification

Astro generates static HTML, CSS and any approved downloads at build time. Use build-time content collections with schema validation and explicit publication filters. TypeScript extends Astro strict settings. Shared layouts and components render content with CSS custom properties. Markdown is the default; MDX requires an approved interactive use case and code review. Static HTML and normal links serve the core path with JavaScript disabled.

Generate directory and workshop routes from approved workshop records. Share route builders for navigation, resource URLs, assets, anchors and 404 recovery. Resolve canonical URLs against configured origin and base. Use directory output and trailing-slash links. A project Pages site generally uses `/<repository>`; a dedicated custom domain uses the root. Derive or verify both values from the approved hosting configuration.

## Proposed repository layout

```text
dees-tech-workshops/
├── AGENTS.md, README.md, CONTRIBUTING.md, SECURITY.md
├── LICENSE                           # after license approval
├── package.json, package-lock.json, astro.config.mjs, tsconfig.json
├── .github/workflows/                # PR validation and Pages deployment
├── public/assets/                    # directly served, reviewed site assets
├── src/
│   ├── components/, layouts/, pages/, styles/, config/
│   ├── content.config.ts             # schemas and loaders
│   └── content/workshops/            # structured event metadata and settings
├── workshops/vibe-coding-2026/
│   ├── README.md
│   └── presentation/, participant-workbook/, frameworks/, prompts/,
│       templates/, checklists/, hackathon-playbook/, demo-projects/
├── docs/                             # specification, architecture, decisions,
│                                     # delivery and quality
└── tests/unit/, tests/e2e/
```

G0 creates the root guidance and specification directories. G1 establishes app and test structure. The content loader reads approved files from the workshop tree. Copy only validated, approved files to generated `dist/downloads/` during the build. Directly served `public/` bypasses content checks, so keep workshop downloads out of it.

## Voting integration

Store a per-workshop state, provider name, approved HTTPS voting URL, scoring-method reference, optional reviewed results reference, ordered shortlist IDs and selected ID as applicable. Store a public description of provider privacy and accessibility implications before enabling voting.

- **Coming soon** shows the catalogue and rules. The voting link is absent.
- **Open** exposes the external CTA only when the provider, destination, methodology and required privacy information are valid.
- **Closed** reports voting ended and removes the CTA.
- **Results available** shows a reviewed shortlist of three distinct eligible IDs, with a reviewed results link when supplied.
- **Project selected** shows the shortlist and the selected ID, which must be on it.

The default with incomplete setup is coming soon. Reject invalid open/results/selected configurations at build time. If a previously verified provider fails live, the hub and local resources remain available. Include text directing attendees to the facilitator and a documented redeploy to close voting during an outage. No provider scripts, live health probing or collection of ballots by the hub.

## Dependency review

Public registry versions checked on 9 December 2026 were Astro 7.4.14, Astro Check 0.9.12, TypeScript 7.0.2, Playwright 1.65.2, Vitest 5.1.2, ESLint 10.16.0 and Prettier 3.10.2. TypeScript 7 falls outside Astro Check and typescript-eslint peer ranges. Propose Node 24 LTS at a current patch at or above 24.16.0 and a compatible TypeScript 6.0.x patch. G1 must recheck engines, peer constraints, advisories and install/build results before pinning versions. Vitest covers pure publication, route and voting logic.

- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro package metadata](https://registry.npmjs.org/astro/latest)
- [Astro Check peer compatibility](https://registry.npmjs.org/@astrojs%2Fcheck/latest)
- [TypeScript ESLint peer compatibility](https://registry.npmjs.org/typescript-eslint/latest)
- [Playwright supported environments](https://playwright.dev/docs/intro)
- [Node release schedule](https://nodejs.org/en/about/previous-releases)
