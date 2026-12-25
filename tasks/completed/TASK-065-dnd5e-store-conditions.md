# TASK-065: Store and show conditions on the D&D sheet

Owner role: Implementer
Assigned agent: openai-coder (Codex CLI); Claude reviews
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

- [x] An SRD condition can be added from the picker, and its summary shows when
      no effect is typed.
- [x] A condition of the user's own can be added with an effect and until note.
- [x] Exhaustion shows its level, accepts only 1 to 6, and cannot be added twice.
- [x] The owner and the DM can edit conditions; another player gets 403.
- [x] The editable and read-only sheets show the same rows; the first two fill
      the `condition_*` fields.
- [x] Adding a condition changes no other sheet field and no combatant.
- [x] A character saved before this task loads with no conditions.
- [x] `npm test` passes.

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

Task: TASK-065
Implementer: openai-coder
Date: 2026-12-24

### Changes made

- Applied the approved Conditions and ongoing effects body to CONTRACT-006
  verbatim, marked Q3 done by TASK-065, and added the related task and amendment
  note. Compared the resulting body to the task's approved quotation exactly.
- Added all 15 SRD conditions as `condition` options with full rules text,
  source pages and one-line summaries; validated the new option shape and
  bumped only the content revision to `5.2.1-task065`.
- Added document-only `conditions` storage, defaulting to an empty array when
  absent. Both character list and detail hydration include stored rows, so the
  browser's initial full sheet can show them before the server fill arrives.
- Added POST/PUT/DELETE routes through `system-resource.js`, protected by the
  existing campaign/character membership and `canModifyCharacter` checks and
  restricted to D&D. Validation canonicalizes SRD names, rejects unknown IDs,
  blank custom names and invalid text/levels, and permits only one SRD Exhaustion
  row. Ordinary conditions may repeat. PUT merges supplied fields; DELETE
  removes just the addressed row.
- Filled all condition list rows in insertion order and the first two sets of
  `condition_*` fields. Blank effects use content summaries; unavailable content
  falls back to stored text. Conditions never change another calculated value.
- Replaced the placeholder with an escaped table in both full-sheet views and
  added an add/edit/cancel/remove form to the editable sheet. The picker offers
  the 15 conditions plus Other; only Exhaustion shows a required level (1–6).
  Server errors remain in the form with the user's input intact. The sheet
  response includes small `conditionOptions` entries for the picker.
- Added `tests/dnd5e-conditions.test.js`, extended `tests/level-up-api.test.js`,
  and updated the existing content revision assertion.

### Validation performed

- Passed all **24 test files that do not start a server**, run together with
  `node --test`: ability-conversion, amber-wizard-steps, build-update-query,
  campaign-branding, capability-profile, dnd5e-armor-class, dnd5e-build-rules,
  dnd5e-class-choices, dnd5e-conditions, dnd5e-content, dnd5e-level-up-classes,
  dnd5e-sheet-fill, dnd5e-spells, dnd5e-wizard-steps, faserip-conversion,
  frontend-modules, map-geometry, migration, player-wizard-host,
  player-wizard-integration, public-guide-page, schema-sql-sync, shelvar-beasts,
  and system-registry (all filenames end in `.test.js` under `tests/`).
- The four new socket-free tests cover complete/separate condition content and
  validation; list order, overflow, field filling, summary/override/missing
  content and HTML escaping; jsdom form add/edit/cancel/delete, level controls
  and errors; and real in-memory SQLite storage/hydration, including a legacy
  document with no conditions and the initial read-only full sheet.
- Extracted SRD text with `pdftotext` separately for each column, then checked
  all entries against rendered PDF pages 177, 178, 181, 182, 184, 186, 187, 189
  and 191. In particular, Paralyzed/Petrified/Poisoned, Incapacitated,
  Grappled/Frightened and Exhaustion contain only their own complete text.
- Passed syntax checks for the new route, sheet endpoint and extended API test
  suite; `git diff --check` passed (read-only inspection).
- **Did not run full `npm test` or the 13 server/socket suites:** api,
  character-build-api, character-image, character-story, error-handling,
  familiars, gear-powers, level-up-api, maps, public-guides, story-arcs,
  system-extension-runtime and tracker (all under `tests/`, `.test.js`). The
  sandbox blocks listening sockets, as identified in the assignment.
- **Browser visual check could not run:** attempted installed Edge in headless
  mode against a temporary local HTML form preview; it exited with
  `setsockopt: Operation not permitted`. jsdom checks passed, but are not a
  substitute for checking the live form visually.

### Acceptance criteria evidence

The passing unit/jsdom tests exercise content summaries, custom rows, Exhaustion
format/controls, read-only/editable rendering, escaping, legacy hydration and
unchanged non-condition fields/documents. The written API test covers owner and
DM CRUD, another campaign player's 403 responses, unauthenticated access,
invalid input without writes, duplicate Exhaustion, ordinary duplicates,
canonical names, persistence, missing rows and unchanged character/combatant
data. Non-D&D access is guarded but untested because no other system is
registered. Those API assertions have **not been executed** here.
Acceptance checkboxes remain for the reviewer.

### Assumptions and deviations

- No behavior/scope deviations. A missing/blank non-Exhaustion level is stored
  as `null`; custom condition IDs are stored as empty strings. An Exhaustion
  level must be a JSON integer, not a numeric string. Changing an Exhaustion
  row to another condition clears its level in the form's submitted payload.
- No migration or package version bump. No commit, staging, branch/index change,
  or change to `dm_helper.db`. The task stays in `tasks/in-progress/` as requested;
  the pre-existing assignment-line edit is preserved.
- Validation deviations are the blocked HTTP suites and browser visual check
  listed above. Claude must run full `npm test` and inspect the form in a browser.

### Unresolved risks

HTTP integration and visual layout still need reviewer validation. The pack
revision requires open wizard/level-up panels to reload. Sheet conditions remain
separate from the encounter tracker and are descriptive only, as approved.

### Documentation updated

CONTRACT-006 and this implementation handoff. No acceptance is claimed.

Reviewer correction: fixed all three campaign-switch URLs in level-up-api.test.js to /api/auth/campaigns/switch; the older permission test now requires a 200 switch, uses its token without fallback, and asserts exactly 403.

Browser-review correction: moved condition actions below the name with non-wrapping button labels, fixed the three-column table widths to fit Exhaustion 6, and used break-word wrapping to contain long user words; weapons and spells are unchanged.

## Independent review

Reviewer: Claude, 2026-12-24. Outcome: Pass, after three corrections by Codex.

### Corrections made during review
1. The API test called a campaign-switch URL that does not exist. An older
   level-up permission test had the same mistake, hidden by a fallback; both are
   fixed, and the older test now checks for exactly 403.
2. The API test's non-D&D case could not be set up, because dnd5e is the only
   registered system. It was removed. The route keeps its check, untested.
3. In a browser, the Edit and Remove buttons wrapped one letter per line. They
   now sit below the condition name.

### Validation performed
- Full `npm test`: 397 passing, including the server suites Codex could not run.
- Read the full change against the amended CONTRACT-006, and the 15 condition
  texts against text extracted from the SRD PDF.
- Edge (headless), against a throwaway server and database: added an SRD
  condition, Exhaustion and a custom condition; a second Exhaustion was refused
  with a message; removed a row; checked the box at 1300px and phone width.
- The same run checked TASK-061: equipping Leather Armor changed AC from 12 to
  13, a typed AC took over, and clearing it returned to 13.

### Remaining notes, not blocking
- The box is narrow, so "Disadvantage" can still split across two lines.
- A row whose SRD condition is missing from the content can be shown and removed,
  but not edited while it keeps that condition.
- Editing a row and the read-only view were tested in jsdom, not in Edge.
