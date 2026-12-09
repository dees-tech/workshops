# ADR 0001 — Static Astro site on GitHub Pages

Status: Proposed for G0 approval.

The hub serves read-only educational material and primarily receives mobile QR traffic. Use Astro static generation and GitHub Pages with a lockfile-driven Actions build. This gives plain HTML entry points, reusable content layouts and a small operating surface. State changes require a rebuild and deployment. Revisit hosting if requirements introduce server-side access controls or updates faster than deployments can support.
