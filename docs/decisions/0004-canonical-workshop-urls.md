# ADR 0004 — Single-prefix workshop URLs

GitHub Pages already adds the repository name to project-site URLs. Move workshop pages to `/<workshop-id>/` relative to the deployment base and the directory to `/catalogue/`. Resource pages use `/<workshop-id>/resources/<resource-id>/`. The existing download paths stay valid.

Generate static redirects for the previously published directory, workshop and resource URLs so saved links and distributed QR codes still reach the same pages. The redirect script preserves queries and fragments. When scripting is unavailable, an HTML refresh and a visible link provide access. Generate aliases only for content still available in the same build. New navigation, canonical metadata and QR artwork should use the shorter URLs.
