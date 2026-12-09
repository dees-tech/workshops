# G2 Workshop experience review

G2 was authorized and implemented locally on 9 December 2026. G3 remains pending approval.

## Delivered

- Featured workshop, directory, About and confirmed contact links, plus 404 recovery to the hub and directory.
- A reusable workshop page with event facts, facilitator, agenda status, jump links, voting, materials, project catalogue, further learning and contact. The workshop route is `/workshops/vibe-coding-2026/` relative to the configured base. Under the `/workshops` Pages repository base the two path segments are intentional.
- Eight candidate summaries from the brief and forthcoming resource records. The workshop record is published in the local static model so attendees can see the hub structure. The live poll state is coming soon and no provider or vote URL is configured.
- Publication filtering, versioned static downloads, Markdown resource pages and public unavailable notices. Full educational content and candidate details require G3 inputs.

## Evidence

- Formatting, lint, strict type checking and 15 unit tests passed. Four mobile Chromium tests passed under each local hosting profile, with JavaScript disabled. Both generated sites passed checks for 33 internal references.
- A temporary multi-workshop build exercised all five voting states, shortlist and selection labels, the open CTA, unavailable notices and the published-parent requirement. Published Markdown and a download were emitted. Forthcoming bodies and URLs were withheld, and draft and archived entries emitted neither routes nor files.
- A synthetic open poll link was intercepted in mobile Chromium to simulate a provider outage. Its facilitator guidance remained visible on the hub. A separate browser check retrieved the exact bytes of a generated download whose SemVer version included a plus sign. Synthetic source inputs were removed and the site rebuilt.
- Production hosting, the real external ranked-poll flow and manual screen-reader verification remain pending.

## Operation

Change voting under `voting` in the workshop YAML. Open voting requires a provider name, HTTPS voting and scoring URLs, and participant-facing privacy text. Results and selection require three published project IDs, and the selected ID must be one of them. If polling becomes unavailable, the facilitator can advise attendees in the room, set the state to `closed` and rebuild and redeploy through the approved workflow when available. Contact destinations are configured independently in `src/config/contact.ts`.

At G3, obtain approval for the agenda, reviewed learning materials and files, candidate details, confirmed contact destinations and voting provider settings before integrating them.
