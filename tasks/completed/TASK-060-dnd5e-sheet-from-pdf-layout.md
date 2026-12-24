# TASK-060: Base the D&D 5E character display on the Liminal Ranger sheet

Owner role: Implementer
Assigned agent: Claude (taking over implementation from Codex at Patrick's request)
Proposed by: Claude with Patrick
Proposed date: 2026-12-23
Approved by: Patrick
Approved date: 2026-12-23
Related contracts: CONTRACT-006 (from TASK-059), CONTRACT-003, CONTRACT-004
Related ADRs: ADR-008
Dependencies: TASK-059 (contract approved). Best after TASK-052 to TASK-056, so
the sheet can show the full D&D build.

## Desired outcome

A D&D 5E character in the app is shown in the layout of
`Samples/Liminal_Ranger_Woodland_Depth_v1.1.pdf`: page 1 for play, page 2 for
Liminal and Amber campaign data, filled by the rules in CONTRACT-006.

## Context

The current D&D sheet is `public/js/dnd-full-sheet.js` (editable),
`public/js/dnd-readonly-sheet.js` (read-only) and
`public/js/dnd-computed-character.js` (derived values). The PDF is a fillable
form with named fields, so the same mapping can fill the PDF itself.

## Scope

### Included

- A new on-screen sheet for D&D 5E characters following the PDF's layout and
  section order, for both the editable and read-only views.
- Values filled according to CONTRACT-006, including computed values.
- Universe sections (page 2) shown only when the campaign's universe provides
  that data; a plain D&D campaign gets page 1 and the general parts of page 2.
- A generic placeholder in place of the Ranger artwork and title, kept easy to
  replace when Patrick makes the top section generic.
- Tests for the field mapping, at least reproducing the Shorven sample's
  values.
- A z version bump (`npm version patch --no-git-tag-version`).

### Excluded

- Final generic artwork (Patrick, later).
- Changes to how characters are created or stored, unless CONTRACT-006 requires
  a new stored field. Any such change needs Patrick's approval first and would
  be a y bump.

### To decide before approval

- **Download as a filled PDF?** Should the task also let a user download their
  character as the filled PDF, using its form fields? This adds a PDF library
  dependency. Proposed: on-screen sheet only in this task; PDF download as a
  follow-up task if wanted.
- **Replace or add?** Proposed: the new sheet replaces the current D&D sheet,
  so there is one D&D display to maintain.

## Plan

1. Build the sheet layout from the PDF.
2. Implement the CONTRACT-006 mapping, reusing `dnd-computed-character.js`
   where it fits.
3. Wire it into the existing character views in place of the old D&D sheet.
4. Add tests, bump the version, run `npm test`.

## Acceptance criteria

- A D&D 5E character opens in the new layout, editable and read-only.
- Every field fills as CONTRACT-006 specifies; the Shorven sample's values are
  reproduced in a test.
- Non-D&D systems are unaffected.
- `npm test` passes.

## Validation requirements

- `npm test`.
- Manual comparison of Shorven's sheet in the app against the sample PDF.

## Risks and assumptions

- The PDF is a fixed print layout; the on-screen version must still work on a
  narrow screen. Matching the look is the goal, not pixel-for-pixel.

## Blocker

None (CONTRACT-006 approved 2026-12-23).

## Implementation handoff

Implemented by Claude, 2026-12-23. Not yet independently reviewed: a Codex
review is owed, since Claude wrote it. Version 1.7.2 → 1.7.3.

The two "To decide before approval" points took their proposed answers, as
the task was approved with them: on-screen sheet only (no filled-PDF
download), and the new sheet replaces the old D&D sheet.

### What changed
- **Fill** (`public/js/dnd5e-sheet-fill.js`): one pure function,
  `fillSheet({ character, document, pack, universe })`, that returns every
  CONTRACT-006 field by its PDF name, plus `lists` holding every row for the
  screen (R2) and `sections.universe`. It follows the format rules F1–F6 and
  the decisions. Some examples:
  - The Class field is new, and LEVEL holds the number only (Q1).
  - Only masteries in the build are shown, so Shorven's third is blank (D1).
  - Prepared spells are listed without the always-prepared row (D2).
  - "Short Sword" matches "Shortsword" (D4).
  - Ammo comes from gear (Q4); electrum appears on screen only (Q9).
  - A hand-entered weapon bonus wins and is marked "manual" (O2).
  - Without a pack it falls back to stored rows; without a universe, page 2's
    universe fields are blank.
- **Endpoint:** `GET /api/characters/:id/sheet` runs the fill with the content
  pack and the Amber data (pool, claims, progress with session numbers, claim
  history, flaw and trait text). It never writes.
- **Layout** (`public/js/dnd5e-liminal-sheet.js`):
  - Page 1: header, attributes, skills, combat and health, conditions,
    weapons, the class feature box with field notes, spellcasting, and
    Extraordinary actions (universe only).
  - Page 2: birthright, progression, traits and powers, feats, claims,
    supplies and the session ledger. Universe parts are shown only with a
    universe (R1).
  - A plain banner stands in for the artwork, ready to replace.
  - It is a responsive grid, so it works on narrow screens.
- **Editable sheet** (player view): `renderDndCharacterSheet` now loads the
  filled sheet. Inline editing covers only O1's fields: AC, max, current and
  temp HP, speed, hit dice left, inspiration, death saves, field notes,
  currency, and feats spent per ledger row (a prompt). Weapons and spells
  keep add, edit and remove. Level Up and Download PDF stay.
- **Read-only** "D&D 5e — Full Sheet" (View As, player and DM): the same
  layout and fill. It is drawn from the character first, then replaced by the
  server's fill when the campaign is D&D.
- **Stored fields:** `field_notes` and `ledger_feats_spent` in the D&D sheet
  document only; no column or migration. Both are validated on
  `PUT /api/characters/:id`. As the contract requires them, I treated this as
  a z change: older code ignores the extra keys, so rolling back is safe.
- **Details:** age, appearance, personality, backstory and so on aren't on the
  sample, so they show in a "Details" section after page 2. Nothing the old
  sheet showed is lost.

### Decisions for review
1. **No typing derived values.** The sheet no longer edits ability scores,
   skill and save training, or the spellcasting ability (R3, O3). Those
   change through the Edit Character form or level-up, which are unchanged.
2. **Spellbook spells** that aren't prepared are listed by name under the
   spells table. The old sheet's "prepared" checkbox is gone, and preparing
   is a hand edit of the spell row.
3. **The "D&D 5e — Summary" card is unchanged.** It already uses the same
   computed modifiers, saves and skills, but not the new layout. R5 could be
   read as covering it too; it would be a small follow-up.
4. **Old Download PDF stays as is.** It still fills the older template, not
   the Liminal sheet; filling the new PDF was left out (see above).
5. **Weapon content IDs:** weapon rows still have no content ID, so they are
   matched by name. The contract allows this until IDs are stored.

### Validation
- `npm test`: 382 passing.
- `tests/dnd5e-sheet-fill.test.js`: the Shorven sample reproduced field by
  field, F1–F6, O2, levels, no-pack fallback and the Amber page 2 (claims,
  ledger with hand-entered feats spent, traits and flaws).
- `tests/level-up-api.test.js`: `GET /sheet` for a built Fighter, that filling
  writes nothing, and the new fields' validation and storage.
- `tests/frontend-modules.test.js`: the editable sheet in jsdom (scores
  shown as D&D scores, only O1 fields editable, an AC edit saved) and the
  read-only full sheet.
- **Not done:** the manual comparison of Shorven's sheet in the app against
  the sample PDF. No browser is available here.
