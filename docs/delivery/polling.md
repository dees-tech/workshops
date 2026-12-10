# Ranked polling configuration and rehearsal

The workshop uses eight candidate IDs, P01–P08. The countdown timer is a separate
introductory demo. Attendees rank candidates. Use the selected provider's
documented scoring to determine the top three. If a tie affects the shortlist,
the facilitator may choose between tied candidates based on technical
feasibility, time and available resources. The facilitator selects the live
build from the resulting three. Explain scoring, ranking limits and the
shortlist tie rule before voting opens.

## Configuration

Use `voting` in
[the workshop record](../../src/content/workshops/vibe-coding-2026.yaml).
Keep `state: coming-soon` while any required input is pending.

- **Open** requires `provider`, the verified HTTPS ballot `url`, the provider's
  HTTPS scoring `methodology`, and participant-facing `privacy` text. Explain
  data collection, sign-in and accessibility or alternative participation
  arrangements in that notice. Obtain approval of the provider, rank limits and
  the exact poll and scoring links.
- **Closed** removes the vote CTA. Stop submissions at the provider too.
- **Results available** takes an ordered `shortlist` of three distinct published
  project IDs. An optional `results` link must be reviewed for participant privacy.
- **Project selected** also takes a `selected` ID from that shortlist.

## Rehearsal

1. Set up an isolated practice poll with all eight candidate names and IDs.
   Confirm how many ranks are allowed, what happens to partial ballots and
   duplicate voting, and how the provider reports scores and ties.
2. Submit anonymous practice ballots from iOS and Android over mobile data.
   Verify keyboard and screen-reader use, submission feedback and any login or
   personal information requested. Confirm an accessible fallback with the
   facilitator if an attendee cannot use the poll.
3. Use practice ballots that produce a tie at the shortlist cutoff. Reconcile
   the provider's totals, apply the approved tie rule between tied candidates,
   record the three IDs in order and verify that the final pick is among them.
4. Rehearse closing at the provider and switching the hub through its closed,
   results and selection states. Check that any optional results link discloses
   only approved aggregate results.
5. Simulate an unavailable provider. Verify learning materials remain
   accessible. Have the facilitator announce the contingency, close submissions
   if possible and remove the CTA via the approved deployment workflow.
   Resolve any partial ballots before announcing results.
