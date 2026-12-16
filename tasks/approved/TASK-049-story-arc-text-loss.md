# TASK-049: Stop the Story Arcs tab losing what the DM types

Owner role: Implementer
Assigned agent:
Proposed by: Claude
Proposed date: 2026-12-16
Approved by: Patrick
Approved date: 2026-12-16
Related contracts: None.
Related ADRs: ADR-005 (campaign as tenant root).
Dependencies: None. Recommended before TASK-050, and before more story text is
written in the app.

## Desired outcome

Text typed on the Story Arcs tab is either saved or visibly reported as not
saved. It never disappears silently.

## Context

Found while validating TASK-048. All three were reproduced in Chromium against a
scratch database.

1. **Moving between boxes erases typing.** Leaving a box saves it, then
   `saveArcField()` calls `loadStoryArcs()`, which rebuilds the whole tab. If the
   DM has already clicked into the next box and started typing, that box is
   replaced and loses focus. In the test, a full sentence typed into DM Notes
   straight after editing Description was saved as just "T".
2. **Grand Narrative can discard everything.** `PUT /api/arcs/grand-narrative`
   only updates row `id = 1` of the current campaign and returns 200 even when
   no row matched. The table allows only that one row
   (`CHECK(id = 1)`), so no campaign but its owner can save. On a freshly
   initialized database there is no row at all, so campaign 1 cannot save
   either. Only the legacy `migrate-story-arcs-v2.js` script ever created it.
3. **Clicking outside a modal throws the text away.** The shared modal closes on
   an outside click with no warning, discarding unsaved chapter, beat, or arc
   text.

Failed saves are also only logged to the browser console.

## Scope

### Included

- Save a field without rebuilding the box the DM is typing in.
- One grand narrative per campaign: a migration that removes the single-row
  limit and preserves any existing row, matching `schema.sql`, and a route that
  creates the row when missing.
- Story Arcs modals do not discard unsaved text on an outside click or the close
  button without confirmation.
- A visible message when a save fails, and a small "Saved" indicator.

### Excluded

- Modals on other tabs, autosave while typing, version history, and any redesign
  of the tab or of arc ownership by character.

## Acceptance criteria

- [ ] Editing one box and immediately typing in another keeps all text in both,
      on screen and in the database, and focus stays in the second box.
- [ ] Two campaigns can each save and reload their own Grand Narrative, and
      neither sees the other's.
- [ ] Grand Narrative saves on a freshly initialized database.
- [ ] An existing Grand Narrative survives the migration unchanged.
- [ ] An outside click on a Story Arcs modal with unsaved text does not lose it.
- [ ] A failed save shows a message and leaves the text in the box.

## Validation requirements

API and migration tests for the grand narrative; a browser check of the
two-box and modal scenarios.

## Risks and assumptions

- Rebuilding `grand_narrative` is a table rebuild; rehearse it on a copy of the
  production database, as was done for migration 019.

## Blocker

None.

## Implementation handoff

Not started.
