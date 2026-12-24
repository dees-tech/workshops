# Dee's Technologies workshop resource hub

A reusable, public, mobile-first resource hub for Dee's Technologies workshops. The first workshop is **Vibe Coding: From Idea to Working Software** at the TWB AI Innovation Hackathon 2026 on 11 December 2026, facilitated by Oladipupo Aina, Founder & Director, Dee's Technologies.

The local repository is named `workshops`. G0 was approved on 9 December 2026. Start with the [product specification](docs/specification/product.md), [architecture](docs/architecture/system.md), [publishing contract](docs/specification/publishing.md), and [delivery plan](docs/delivery/plan.md). The [acceptance criteria](docs/quality/acceptance.md) define the evidence needed at release.

## Local development

Use Node 24.23.0 (`nvm use` or an equivalent version manager).

```sh
npm ci
npm run dev
```

To run the local checks:

```sh
npm run format:check
npm run lint
npm run check
npm test
npx playwright install chromium
```

Run the static build, link check, and browser tests with the same profile throughout. The origins below are test fixtures.

```sh
export WORKSHOP_BASE=/workshops WORKSHOP_SITE=https://example.github.io
npm run build && npm run check:links && npm run test:e2e

export WORKSHOP_BASE=/ WORKSHOP_SITE=https://workshops.example.test
npm run build && npm run check:links && npm run test:e2e
```

Use `npm run preview` after building to inspect the generated output. For local development without a hosting profile, unset both variables. The workshop hub includes the approved participant materials and eight candidate briefs. Forthcoming material appears without links. The Vibe Coding workshop is complete. Voting is closed and the 120-minute curriculum is available.

See [contributing](CONTRIBUTING.md), [security](SECURITY.md), and [deployment and distribution](docs/delivery/deployment.md). Repository licensing is pending owner approval. A license grant requires approval of the text and its scope.

## Workshop branding

The website and workshop share the pinned Dee’s theme and primary artwork. See [ADR 0005](docs/decisions/0005-workshop-brand.md) for provenance, verification and the public release boundary. Run `npm run check:brand` to verify local assets.

The corporate website's Resources pages use a versioned package exported from this repository. See [ADR 0006](docs/decisions/0006-resource-export.md) before changing published material. Run `npm run export:resources` to rebuild the package in `release/`.
