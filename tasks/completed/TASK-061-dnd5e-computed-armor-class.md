# TASK-061: Compute D&D armor class from worn armor and shields

Owner role: Implementer
Assigned agent: Claude
Proposed by: Claude with Patrick
Proposed date: 2026-12-23
Approved by: Patrick
Approved date: 2026-12-24
Related contracts: CONTRACT-006 (decision Q2), CONTRACT-004
Related ADRs:
Dependencies: TASK-060

## Desired outcome

A D&D character's AC is worked out from the armor and shield they have equipped, their DEX and any features that change AC, instead of being typed by hand.

## Context

CONTRACT-006 keeps AC hand-entered (O1) because the app does not know what armor is worn. Patrick decided (Q2) that computing it is its own task. It needs SRD armor content (base AC, DEX cap, Strength requirement, Stealth disadvantage) and a way to mark a gear row as equipped.

## Scope

### Included

- SRD armor and shield content in the content pack.
- Marking gear as equipped (armor, shield).
- AC from armor + DEX (capped by armor type) + shield, and Unarmored Defense for Barbarian and Monk, and the Defense fighting style.
- A hand-entered override that wins and is marked "manual", like weapons (CONTRACT-006 O2).

### Excluded

- Magic item bonuses beyond a simple stored bonus.
- Spells that set AC (Mage Armor, Shield) as automatic effects.

## Plan

Amend CONTRACT-006 for the computed AC and the equipped flag, then implement.

## Acceptance criteria

- [x] The Shorven sample's AC 12 comes out as 10 + DEX with no armor.
- [x] Each SRD armor type gives the right AC with its DEX cap.
- [x] A hand-entered AC still wins and is marked manual.
- [x] `npm test` passes.

## Validation requirements

Unit tests per armor type and Unarmored Defense; full `npm test`.

## Risks and assumptions

Adding an equipped flag may be a stored-field change (a y bump).

## Blocker

None.

## Implementation handoff

Implemented by Claude, 2026-12-24. Reviewed by Codex the same day (see
"Independent review"). Version 1.7.5 -> 1.7.6.

### What changed
- **Contract:** CONTRACT-006 has a new "Armor class" section; the `ac` row, O2,
  Q2 and the sample check are updated to match.
- **Content:** `content/srd/armor.js` holds the 12 SRD armors and the Shield
  (p. 92), validated with the pack. Pack revision is now `5.2.1-task061`, so a
  character wizard or level-up panel open during the update must be reloaded.
- **Calculation:** `armorClass()` in `public/js/dnd5e-sheet-fill.js`, used by the
  sheet and by `hydrateSheet`, which adds a computed `ac` object to D&D
  characters. DM lists, summaries, edit forms and the PDF export use it, so they
  show the same AC as the sheet.
- **Typed AC:** typing an AC overrides; clearing it returns to the computed one.
  Both edit forms leave the box blank, with the computed AC as a hint, unless an
  AC was typed. Before, saving either form would have stored an AC every time.
- **Gear:** the existing "equipped" checkbox drives AC and now refreshes the
  sheet. Gear has a new optional whole-number `ac_bonus`.
- **Stored fields:** `armor_class_manual` (sheet) and `ac_bonus` (gear) are extra
  keys in the D&D document. No column or migration, and older code ignores them,
  so this is a z bump.

### Decisions for review
1. **Old characters:** a stored AC of 10 is treated as the old default, not as
   typed. Any other stored AC counts as typed until it is cleared.
2. **Draconic Resilience** is included. The scope names only Barbarian and Monk,
   but the desired outcome covers any feature that changes AC, and it is the only
   other SRD class or subclass feature that sets a base AC.
3. **Untrained shields** add nothing, as the SRD says.
4. **Matching is by name**, as for weapons. Equipped armor the rules content does
   not know is named in a note on the sheet; give it an AC bonus or type the AC.
5. **Notes only:** missing armor training, too little Strength and Stealth
   Disadvantage are stated on the sheet, but speed and rolls are not changed.

### Validation
- `npm test`: 392 passing.
- `tests/dnd5e-armor-class.test.js`: every armor at DEX 18, 12 and 8; shields,
  Unarmored Defense, Defense, bonuses, notes and typed AC.
- `tests/level-up-api.test.js`: equip, type and clear an AC through the API.
- `tests/frontend-modules.test.js`: the editable AC field in jsdom.
- The sample test in `tests/dnd5e-sheet-fill.test.js` now has no typed AC and no
  armor. Its fixture had Leather Armor equipped, which the sample's AC 12 does
  not include.
- A migrated copy of the local database: all six characters got 10 + DEX.
- **Not done:** checking the sheet and forms in a real browser.

### Independent review
Codex CLI (`codex exec review --uncommitted`), 2026-12-24: "No actionable
regressions were identified." Codex ran four focused test suites, which passed.
Its sandbox blocks server sockets, so it could not run the full suite; the 392
passing tests are from Claude's run.
