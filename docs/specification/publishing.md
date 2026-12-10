# Content publishing contract

## Canonical source and routing

Store public workshop metadata in `src/content/workshops/<workshop-id>.yaml`. Collection loaders read resource Markdown, metadata-only resource YAML and `.project.json` records from the corresponding `workshops/<workshop-id>/` tree. Place resource metadata in Markdown frontmatter or a standalone YAML file in the appropriate material category. Keep project JSON in `demo-projects/`. Store one canonical record per item. Resource cards, detail pages and download listings derive from it. Keep filenames and routes stable when display titles change.

## Contract fields

- Workshop records require an immutable lowercase kebab-case ID, title, event, date (ISO calendar date), facilitator name and designation, status and updated date. Approved agenda entries may carry an order, label and local time with an explicit timezone if times are supplied. Voting config follows the architecture specification.
- Resource records require a workshop ID, immutable lowercase kebab-case ID unique within the workshop, title, type, summary, status, integer order, ISO updated date, SemVer content version and public author attribution. Sort by order then ID. Types cover agenda, slides, workbook, framework, explainer, prompt, template, checklist, playbook, demo and further learning. Use metadata-only records for links or downloads.
- A published resource requires at least one approved delivery format: Markdown body, approved download, or HTTPS external link. File metadata names the workshop-relative source path, public basename, media type and visible link label. External metadata names the HTTPS destination and label. Reject credentials in URLs and local paths escaping the workshop root, symlinks, missing files, unsupported formats and duplicate output paths. Approve any document metadata, macros and embedded links before copying.
- Project records require stable ID (P01–P08 initially), name, short description and status. Support problem statement, intended users, core user journey and optional AI capability. An optional `briefResourceId` links to the canonical brief in the same workshop. The catalogue shows the link when both the project and the brief are available. Summary-only entries can appear after approval while details are forthcoming. Publishing a detail page requires the supplied problem, users and journey. Store no private scoring data in public candidate records.

Stable HTML detail URLs use `/<workshop-id>/resources/<resource-id>/`. Generated downloads use `/downloads/<workshop-id>/<resource-id>/<version>/<basename>`. Prefix all site-relative URLs with the deployment base. Keep stable card links current, and retain earlier file versions only when explicitly approved. Increment patch for corrections, minor for compatible additions and major for incompatible revisions. Given an approved slug migration, preserve a static redirect or recovery link.

## Publication and availability

Describe the kinds of resources available in participant-facing copy. Omit fixed totals and counts by resource type so the copy stays accurate as materials change.

- `draft` and `archived` produce no cards, routes, search/sitemap entries or files. Use an approved replacement notice if an archived item needs an attendee-facing explanation.
- `coming-soon` exposes approved listing metadata only and never emits a body, destination or file.
- `published` permits reviewed content and configured destinations. A non-published parent prevents child routes and files.
- Display **Available** for a working destination, **Coming soon** for approved forthcoming metadata and **Unavailable** for an explicitly withdrawn or inaccessible resource. Use a metadata-only published record with `unavailable: true` and separately approved public copy. It has no detail route, destination or file.

Git history, pull requests and artifacts have their own visibility. Website status cannot protect a tracked file. Keep private drafts, facilitator notes and original submissions outside any checkout or workflow that might become public. Only public-safe metadata and approved release copies may enter the publishable repository. Review commits and history before changing repository visibility.
