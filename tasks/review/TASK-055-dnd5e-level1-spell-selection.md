# TASK-055: Level-1 spell selection

Owner role: Implementer
Assigned agent: Claude
Proposed by: Claude with Patrick
Proposed date: 2026-12-19
Approved by: Patrick
Approved date: 2026-12-19
Related contracts: CONTRACT-004, CONTRACT-005 (supersedes CONTRACT-002)
Related ADRs: ADR-008
Dependencies: TASK-054

## Desired outcome

A spellcasting character chooses their level-1 cantrips and spells from their class's SRD spell list. The created character has the correct spellcasting ability, spell slots, and spell entries, and non-casters never see the step.

## Context

The sheet already stores `spellcasting_ability`, slot totals, and a `spells` array (route: `src/routes/characters/spells.js`). Spell save DC and attack bonus are derived in `dnd-computed-character.js`. In the 2024 rules, all level-1 casters choose a fixed number of prepared spells (Wizards also fill a spellbook), and cantrip counts come from the class table. Origin feats such as Magic Initiate also grant spell choices from a chosen list.

## Scope

### Included

- A conditional spell step (skippable for non-casters, per the existing conditional-step mechanism).
- Cantrip and spell choices limited by class, level, and count from content.
- Wizard spellbook handling, per CONTRACT-004.
- Spell choices granted by feats (for example Magic Initiate), if CONTRACT-004 assigns them to this step.
- Writing spellcasting ability, level-1 slot totals, and chosen spells (with prepared state) to the sheet.
- Tests per caster class.

### Excluded

- Spell changes on level-up (TASK-056).
- Spell components tied to equipment, such as a spellcasting focus.

## Plan

Implement per CONTRACT-004.

## Acceptance criteria

- [x] Each SRD caster class offers the correct cantrip and spell counts and lists at level 1.
- [x] Non-caster classes skip the step.
- [x] The created character has the correct spellcasting ability, slots, and spell entries, and the derived DC and attack bonus display correctly on the sheet.
- [x] The server rejects spells outside the permitted list or count.
- [x] `npm test` passes.

## Validation requirements

Per-caster tests; full `npm test`; manual walk-through for a Wizard, a Cleric, and a non-caster.

## Risks and assumptions

Depends on TASK-052's spell data accuracy.

## Blocker

None.

## Implementation handoff

Assigned agent: Claude (Patrick reassigned implementation from Codex on 2026-12-23).
Independent review: still owed by Codex.

### What changed

- `public/js/dnd5e-build-rules.js`: spell choices are no longer deferred. Every spell choice, whatever its source, is offered on the spells step and checked after all other grants. Sources are the class, class options (Thaumaturge, Magician, Pact of the Tome), feats (Magic Initiate) and species.
  - Each source is a separate group. A spell can't be picked twice in one group (so a Thaumaturge's extra cantrip, or Pact of the Tome's spells, can't repeat the Cleric's or Warlock's), but it may appear under two sources, as CONTRACT-004 allows.
  - The Wizard's prepared spells must come from that build's spellbook. An empty spellbook is reported as a missing choice, not a content error.
  - Fixed spell grants available at level 1 are added: Ranger's Hunter's Mark, Pact of the Chain's Find Familiar, and species cantrips. Species spells cast with the ability the player chose for the species. Spells that unlock at level 3 or 5 wait.
- `persistenceFor` sets `spellcasting_ability` and `spell_slots_N_total` from the class's level-1 row and returns `spellRows`. The route writes these to the sheet document's `spells`. The build record keeps each spell's ID, group, source, casting ability and book/prepared state.
  - Cantrips and prepared or always-prepared spells have `is_prepared` 1. A Wizard's unprepared spellbook spells are kept with `is_prepared` 0.
  - Notes give the source, the casting ability for non-class sources, "Always prepared", and free-use limits.
- `src/systems/dnd5e/build.js`: the wizard pack now carries each class's `spellcasting` and all 339 spells, each with a one-sentence summary instead of its full text. The pack grew to about 330 KiB.
- `public/js/systems/dnd5e/wizard-steps.js`: new Spells step (order 55), skipped when there are no spell choices. It shows the class's casting ability and slots, and each spell's level, school, ritual and concentration. The old "not yet chosen" footnote is gone.
- Player guide and ARCHITECTURE.md updated.

### Decisions to check

1. **Warlock Pact Magic:** its one slot is stored as `spell_slots_1_total = 1`, since the sheet has no Pact Magic field. A "Pact Magic: 1 level-1 slot, regained on a Short or Long Rest" line is added to class features.
2. **Feat-only and species casters:** they don't set `spellcasting_ability`, because CONTRACT-004 says only the class sets it. Their spells name their own ability in the notes, so the sheet's DC and attack bonus are for class casting only.
3. **Spell rows sent by the client** are ignored, not rejected. CONTRACT-004 says they aren't authoritative, and the flat-field path already ignored them.
4. **The build pack** sends spell summaries, not full descriptions, to keep it smaller. The full text is still in the content pack.

### Validation

- `npm test`: 353 tests pass.
- New `tests/dnd5e-spells.test.js` covers:
  - each of the 8 SRD casters: cantrip, prepared and spellbook counts from the SRD tables, list spot checks, ability, slots and sheet rows;
  - each of the 4 non-casters, which has no spell step or rows;
  - the spellbook and prepared rules, Hunter's Mark, the Thaumaturge's extra cantrip, Pact of the Tome, a feat-only caster and a species cantrip;
  - the sheet's DC 13 / +5 example.
- `tests/character-build-api.test.js`:
  - checks the created Wizard's slots and 12 spell rows;
  - checks that off-list or too-few spell picks, and prepared spells outside the spellbook, are rejected;
  - checks that client-sent spell rows are ignored.
- Not done: the manual walkthrough with a Wizard, a Cleric and a non-caster. No browser is available to Claude here.

