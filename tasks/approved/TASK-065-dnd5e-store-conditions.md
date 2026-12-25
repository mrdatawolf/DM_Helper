# TASK-065: Store and show conditions on the D&D sheet

Owner role: Implementer
Assigned agent: openai-coder (Codex CLI), proposed; Claude reviews
Proposed by: Claude with Patrick
Proposed date: 2026-12-24
Approved by: Patrick
Approved date: 2026-12-24
Related contracts: CONTRACT-006 (amended by this task, see below), CONTRACT-004
Related ADRs:
Dependencies: TASK-060, TASK-061, TASK-062 (the plan)

## Desired outcome

A player or DM can add, change and remove a character's conditions and ongoing
effects on the D&D sheet, and the sheet shows them in every view.

## Context

TASK-062 settled two points with Patrick on 2026-12-24:

- A row is either an SRD condition or the user's own text, plus a free-text
  "until" note.
- The player and the DM both set conditions, from the sheet only. The DM's
  session tools come later, if at all.

The encounter tracker already keeps a separate list of condition names per
combatant (`combatants.conditions`). This task does not touch or sync it.

## Scope

### Included

- The contract amendment below, applied to CONTRACT-006 on approval.
- The 15 SRD conditions in the content pack.
- Storage, API, sheet fill, and add/edit/remove on the editable sheet.
- The same rows, read-only, in the read-only full sheet.

### Excluded

- Applying a condition to rolls, speed, AC or any other value.
- Counting down or ending conditions automatically.
- The encounter tracker, session tools and live notifications.
- Non-D&D systems.

## Proposed amendment to CONTRACT-006

Approving this task approves this text. It replaces the body of "Conditions and
ongoing effects" and marks decision Q3 as done by TASK-065.

> `condition_<row>_<column>`: 2 rows; columns 0 = condition, 1 = effect,
> 2 = interval or end. They are filled from the sheet's `conditions` rows in the
> order they were added. Longer lists follow R2.
>
> | Stored value | Rule |
> | --- | --- |
> | `condition_id` | The content ID of an SRD condition, or blank for the user's own. |
> | `name` | For an SRD condition, the content name, set by the server. Otherwise the user's text, required. |
> | `effect` | Free text, optional. |
> | `until` | Free text, optional, for example `Save ends (CON 13)` or `Long Rest`. |
> | `level` | Exhaustion only: a whole number from 1 to 6. Blank for everything else. |
>
> | Field | Rule |
> | --- | --- |
> | Column 0 | The name; Exhaustion adds its level, for example `Exhaustion 2`. |
> | Column 1 | The stored `effect`; if it is blank, the content summary of the condition; if there is none, blank. |
> | Column 2 | The stored `until`. |
>
> - Anyone who can edit the character can add, edit and remove rows (O1).
> - The same condition may appear more than once, since separate sources can end
>   at different times. Exhaustion may appear only once; its level changes instead.
> - Conditions are shown, never applied: no other field changes because of one.
> - The encounter tracker's combatant conditions are separate and are not synced.
> - If the content for a stored `condition_id` is missing, the stored row is
>   shown as written.

## Plan

1. **Content:** add `content/srd/conditions.js` with the 15 conditions as options
   of kind `condition`, each with its SRD rules text, page and a one-line
   summary: Blinded (177), Charmed (178), Deafened (181), Exhaustion (181),
   Frightened (182), Grappled (182), Incapacitated (184), Invisible (184),
   Paralyzed (186), Petrified (186), Poisoned (186), Prone (186),
   Restrained (187), Stunned (189), Unconscious (191). Take the text from
   `Samples/SRD_CC_v5.2.1.pdf`; its two-column layout mixes neighbouring entries
   when extracted, so check each one against the page. Validate the new kind and
   bump the pack revision.
2. **Storage:** a `conditions` array in the `system:dnd5e` document, read as empty
   when absent. No column and no migration.
3. **API:** `POST /api/characters/:id/conditions` and `PUT` and `DELETE
   /api/characters/:id/conditions/:conditionId`, built on `system-resource.js`
   like gear, with the `canModifyCharacter` check. Reject an unknown
   `condition_id`, a blank name with no `condition_id`, a level outside 1 to 6 or
   on another condition, and a second Exhaustion, all with status 400.
4. **Fill and layout:** fill `lists.conditions` and the six `condition_*` fields,
   and replace the "not tracked in the app yet" note.
5. **Editing:** an add/edit form in the Conditions box with a picker (the 15
   conditions plus "Other"), effect, until, and a level shown only for
   Exhaustion. Use a small form, not a chain of prompts.

## Acceptance criteria

- [ ] An SRD condition can be added from the picker, and its summary shows when
      no effect is typed.
- [ ] A condition of the user's own can be added with an effect and until note.
- [ ] Exhaustion shows its level, accepts only 1 to 6, and cannot be added twice.
- [ ] The owner and the DM can edit conditions; another player gets 403.
- [ ] The editable and read-only sheets show the same rows; the first two fill
      the `condition_*` fields.
- [ ] Adding a condition changes no other sheet field and no combatant.
- [ ] A character saved before this task loads with no conditions.
- [ ] `npm test` passes.

## Validation requirements

Fill and content unit tests, API tests including permissions and bad input, a
jsdom test of the form, full `npm test`, and a look at the form in a browser.

## Risks and assumptions

- TASK-062 expected a y bump. This design only adds a key to the JSON document,
  which older code ignores, so rolling back is safe and a z bump should do.
- Players may expect the encounter tracker to match the sheet. The two stay
  separate until Patrick decides otherwise.
- The new pack revision means an open character wizard or level-up panel must be
  reloaded after the update.

## Blocker

None.

## Implementation handoff

Not started.
