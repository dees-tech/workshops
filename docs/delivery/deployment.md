# Deployment and distribution

Proposed production branch is `main`, subject to approval. Enable GitHub Actions as the Pages publishing source after G5 authorization. Protect the production branch and configure the `github-pages` environment to allow deployments only from that branch. Use required reviewers where supported and enforce the recorded release approval regardless.

PR CI should run `npm ci`, format and lint checks, strict type checking, schema and publication checks, unit tests, builds for both profiles, link and fragment checks against generated HTML, and relevant Playwright tests. Give PR jobs read-only repository access and no production credentials. Deployment runs from the approved production branch by push once enabled, or by manual dispatch restricted to that branch. Use a single environment concurrency group without interrupting an active deployment.

Configure Pages metadata, build from the approved revision, validate and upload only `dist/` with the official artifact action. Require a successful build before the Pages deploy job and grant only that job `pages: write` and `id-token: write`. Review and pin action revisions in G1. For a project site verify the repository prefix on internal links, assets, downloads and 404 recovery. For a dedicated custom domain verify DNS ownership, enable HTTPS and build with root base. Run local previews for both profiles at G4 and production smoke tests on whichever endpoint is approved at G5.

For manual deployment dispatch the workflow on the approved branch after validating its commit and hosting profile. Record the commit, artifact, Pages URL and smoke test results. For rollback, revert the faulty change on the production branch via the agreed review process, rebuild using the same hosting configuration and verify the resulting deployment against the last known-good release. Preserve the stable workshop route.

Use the canonical workshop path `/<workshop-id>/` relative to the deployment base. On GitHub project Pages, the resulting workshop URL is `https://dees-tech.github.io/workshops/vibe-coding-2026/`. Legacy workshop and resource paths still lead to their canonical destinations.

Once the confirmed production workshop URL works over HTTPS, use an approved offline QR tool to encode that exact URL. Export a print-quality SVG or PNG, add the readable URL alongside it and test the rendered code on iOS and Android, in print and on screen, over mobile data. Verify both scans reach the canonical workshop page without sign-in before distribution.

- [Astro Pages configuration](https://docs.astro.build/en/guides/deploy/github/)
- [GitHub Pages workflow permissions and artifacts](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)

## B-G5 publication checklist

- [ ] Record approval of the repository remote and visibility, release branch
      and revision, hosting destination and profile, and publication inventory.
- [ ] Confirm Pages availability for the approved repository and ensure intended
      public access. Set the production origin and the repository base or root
      base. Approve any domain and DNS changes separately.
- [ ] Review and pin the Pages actions. Keep validation read-only. Restrict
      deployment to the approved branch and environment, with only the deploy
      job receiving Pages write and OIDC permissions.
- [ ] Re-run clean validation on the exact revision. Inspect the generated
      artifact for private files, test fixtures and placeholders. Record the
      build settings and retain the approved revision and artifact for recovery.
- [ ] Confirm whether voting should stay Coming soon for the initial release.
      Follow the [polling rehearsal](polling.md) before opening it.
- [ ] Publish the approved static artifact. Check HTTPS, direct workshop access,
      internal navigation, each available material type, copy and manual
      fallback, expected voting state, and missing-page recovery on the actual
      endpoint.
- [ ] Put the readable HTTPS workshop URL next to the QR. Rehearse printed and
      on-screen scans and typed access over mobile data before distribution.

For a bad release, stop QR distribution, record the incident and revert by
reviewed change to the last known-good revision or redeploy its approved
artifact with the same base and origin. Verify the workshop URL, material
routes and poll state before resuming distribution. For an external poll
failure, also close submissions at the provider and reconcile the recorded
ballots before reopening. Rebuilding the hub only changes the hub's poll link
and instructions.
