# TASK-055: Level-1 spell selection

Owner role: Implementer
Assigned agent:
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

- [ ] Each SRD caster class offers the correct cantrip and spell counts and lists at level 1.
- [ ] Non-caster classes skip the step.
- [ ] The created character has the correct spellcasting ability, slots, and spell entries, and the derived DC and attack bonus display correctly on the sheet.
- [ ] The server rejects spells outside the permitted list or count.
- [ ] `npm test` passes.

## Validation requirements

Per-caster tests; full `npm test`; manual walk-through for a Wizard, a Cleric, and a non-caster.

## Risks and assumptions

Depends on TASK-052's spell data accuracy.

## Blocker

None.

## Implementation handoff

Not started.
