# G1 Foundation review

G1 implementation was authorized and completed locally on 9 December 2026. G2 is pending approval.

## Delivered

- Astro 7.4.14 static output, strict TypeScript 6.0.3, Node 24.23.0 and an npm lockfile. Rechecked toolchain engines and peer compatibility using registry metadata and a clean install.
- Shared layout, provisional CSS tokens and a static 404 with a base-aware recovery link. The shell uses plain HTML in the browser.
- Build-time workshop, resource and project collections with schema and cross-record checks for IDs, ownership, availability, download references and voting configuration. The workshop record contains supplied event facts. Resource and project collections are currently empty.
- Local formatting, lint, type, unit, static build, generated-link and Playwright checks. The pull request validation workflow runs those checks under root and repository-prefixed profiles using placeholder origins and read-only permissions.

## Validation

- `npm ci`, formatting, ESLint, and Astro type checking passed. Astro reported zero type errors, warnings or hints. `npm audit` reported zero known vulnerabilities.
- Six Vitest cases passed. A temporary valid Markdown and project fixture built without exposing its content in the output. Changing the fixture to reference an unknown workshop caused the build to fail as expected. The temporary inputs were removed.
- Both `/workshops/` and root profiles generated two static pages and passed checks for six internal references each.
- Two mobile Chromium Playwright cases passed per profile. They exercised JavaScript-disabled access, keyboard skip-link focus, viewport width, the confirmed LinkedIn destination and 404 recovery. Chromium required process permissions outside the managed macOS shell sandbox. The tests used a locally served static build.
- Astro emits expected warnings for the empty resource and project collections. The GitHub Actions workflow is committed locally. The equivalent checks above were run locally, and a hosted Actions run requires an approved remote.

## Next gate

G2 covers the workshop directory and workshop experience, including the candidate catalogue, voting UI, resource publication states and attendee routes. Download staging and review of actual workshop files belong to content integration. Brand treatment remains provisional pending approval.
