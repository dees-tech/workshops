# ADR 0005 — Shared website branding for workshop pages

14 December 2026 · Standalone workshop release

Use the same generated theme CSS as the corporate website (theme-dees 0.2.0). Store only the verified stylesheet and public artwork in this repository. The source package and internal tooling stay outside the public history.

The hub uses the approved primary logo, matching icons, corporate web name and website link. Keep the compact wordmark available for old links. Map the two historic spellings of the organisational author when rendering resources. Preserve the original author metadata, original event flyer, participant slides, workshop facilitator title and URLs.

Keep the site independent, mobile first and usable without JavaScript. Use base-aware paths for all local assets. The slide checksum, closed voting state, project anchors and legacy redirects remain unchanged. Workshop navigation stays visible while reading. Scrollable table regions preserve native headings and keyboard access on narrow screens.

## Release checks

Run `npm ci` followed by `npm run build`. The build checks the generated theme and public artwork against the approved SHA-256 values in `vendor/design-system/checksums.json`. Review changes against the approved design-system release before updating the pins. Run both hosting profiles and keyboard checks before deployment.
