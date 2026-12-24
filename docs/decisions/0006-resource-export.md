# ADR 0006 — Versioned workshop resources for website review

13 December 2026 · DG-02C · Local implementation

The workshop repository owns the original teaching material, participant PDF and existing GitHub Pages routes. Run `npm run export:resources` to build the project site and produce a local review package in `release/vibe-coding-2026-1.0.0/`. The website consumes the JSON and PDF together. It links to 33 original pages and renders the BUILD stages from the same source. The closed voting page remains accessible through its original URL and stays out of the catalogue.

Review `release/compatibility.csv` against the previous inventory before handing off a package. Preserve the printed QR alias, the canonical URLs and the versioned PDF. JavaScript preserves query strings and fragments on aliases. Static fallback links guarantee the destination only.

For changed material, increment the package version in the exporter and compatibility check. Review changed IDs, rights and checksums before accepting a new version on the website. Keep the previous package available for rollback. Exporting does not publish any files.

## DG-02E · 14 December 2026

D05 approved the reviewed descriptions, BUILD derivatives and participant PDF for corporate use. Public package 1.0.1 retains the original material. The export checks its approved digest before writing. Future changes require a fresh review before updating the version and digest. The standalone workshop site remains unchanged.
