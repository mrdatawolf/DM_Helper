# TASK-068: Show whether a character has the Pattern or the Dream imprint

Owner role: Implementer
Assigned agent: Claude (reassigned by Patrick 2026-12-24, Codex usage limit); Codex reviews
Proposed by: Patrick, written up by Claude
Proposed date: 2026-12-24
Approved by: Patrick
Approved date: 2026-12-24
Related contracts: CONTRACT-006 (amended by this task, see below)
Related ADRs: None
Dependencies: None

## Desired outcome

The DM can tell at a glance whether a character walked the primal Pattern or the
Argent Refrain. The short name for the Argent Refrain is **Dream**.

## Context

Characters already store which one they have, in `pattern_type` (`Pattern` or
`Argent Refrain`). The DM's character list and character details ignore it and
show "Pattern" for both. Lilly Lemondrop, for example, has the Argent Refrain
but shows as "Pattern". The player's character list and details show only "Yes".

The DM's create and edit forms have a "Has Pattern Imprint" checkbox and no
type, so a character made there has an imprint of unknown type.

"Dream" is Patrick's choice. It also fits the story bible, which ties the Argent
Refrain to dream.

## Scope

### Included

| Stored imprint | Short label | Tooltip |
| --- | --- | --- |
| `Pattern` | Pattern | The primal Pattern |
| `Argent Refrain` | Dream | The Argent Refrain |
| Imprint with no type | Pattern (type not set) | Edit the character to set the type |
| Logrus | Logrus | None |

- These labels in the DM and player character lists and details.
- Setting the type in the DM's create and edit forms.
- The contract amendment below.

### Excluded

- Renaming the stored value, or any database change.
- Changing the full name "Argent Refrain" in lore, the wizard, the player edit
  form, or the influence labels on shadows and creatures.
- Guessing the type for existing characters that have none.
- Imprint rules, such as ability bonuses.

### CONTRACT-006 amendment (approved together with this task)

In the `imprint_mastery___broken_status` row, the imprint mastery uses the short
label: `Pattern mastery 1`, `Dream mastery 1` or `Logrus mastery 1`. An imprint
with no type stays `Pattern mastery <n>`. The `pattern` row keeps the full stored
name (`Argent Refrain, mastery 1`), and `argent_refrain` stays blank (Q7).

## Plan

1. Add one shared helper for the short label and tooltip, usable by the DM pages,
   player pages and `public/js/dnd5e-sheet-fill.js` (which also runs in Node).
2. Use it in `public/js/dm/dm-lists.js`, `public/js/dm/dm-character-editor.js`
   and `public/js/player/player-characters.js`.
3. Add a `badge-dream` style in `style.css` and `dark-theme.css`, using the
   existing Argent Refrain colour `#5a5a9a`. The text, not only the colour, must
   tell the two apart.
4. In `dm-character-editor.js` and `dm-character-modals.js`, replace the Pattern
   checkbox with a select: None, Pattern (primal), Dream (Argent Refrain). Save
   `pattern_imprint` and `pattern_type` together; None clears the type. In the
   edit form, show "Pattern (type not set)" for a character in that state, and
   keep that state unless the DM changes it.
5. Apply the CONTRACT-006 amendment to the contract and the sheet fill.

## Acceptance criteria

- [ ] In the DM's list and details, Lilly Lemondrop shows "Dream" and a primal
      Pattern character shows "Pattern".
- [ ] An imprint with no type shows "Pattern (type not set)".
- [ ] Player lists and details use the same labels instead of "Yes".
- [ ] The DM can set, change and clear the type, and it is still right after
      reloading.
- [ ] Saving an unrelated DM edit does not change the imprint or its type.
- [ ] The D&D sheet matches the amended contract.
- [ ] No stored value is renamed.

## Validation requirements

- Unit tests for the helper and sheet fill, covering each row of the table.
- Tests that both DM forms send the right imprint and type.
- An API test that the DM's create and edit save and return the type.
- Full `npm test`, run by the reviewer (the Codex sandbox blocks server sockets).
- Reviewer check of the DM and player pages in Edge, in both themes.

## Risks and assumptions

- Shadows already have a "Dream" level. The badge appears only on characters, so
  the two should not be confused.
- The rules code treats an imprint with no type as the primal Pattern. That stays
  the same; only the label says the type is missing.

## Blocker

None.

## Implementation handoff

Implementer: Claude, 2026-12-24. Independent review: pending (Codex).

### What changed

- `public/js/imprint-labels.js`: the shared short label, tooltip and badge.
- `public/js/dm/dm-imprint-fields.js`: the DM badge, the form select, and saving
  the imprint and type together. Used by the DM list, details, create and edit.
- `player-characters.js`: the player list and details use the short labels; the
  old "Yes" helper in `player-core.js` is gone.
- `dnd5e-sheet-fill.js` and CONTRACT-006: "Dream mastery n", as amended.
- `public/js/dm/package.json`: marks the folder as ES modules, as the player
  folder already does, so tests can load the DM pages.
- `tests/imprint-labels.test.js`: 6 tests covering labels, sheet, forms and API.

### Validated

- Full `npm test`: 442 passing (includes TASK-067).
- Edge (headless), on a scratch copy of the local database: the DM list and
  details, setting and clearing a type, saving without changing it, and the
  result after a reload; the player list and details.
- Not checked in Edge: the DM create form and the D&D sheet's mastery line. Both
  have automated tests.

### Deviations and notes

- The Dream badge uses the existing `badge-argent` style, which already has the
  planned colour, instead of a new `badge-dream`.
- Both dashboards only have a dark theme, so there was no second theme to check.
- Older characters can store an imprint as a word such as "Basic". Without a
  type, a Pattern imprint like that shows "Pattern (type not set)".
