# TASK-054: Class skill, proficiency, and level-1 option choices

Owner role: Implementer
Assigned agent:
Proposed by: Claude with Patrick
Proposed date: 2026-12-19
Approved by: Patrick
Approved date: 2026-12-19
Related contracts: CONTRACT-004, CONTRACT-005 (supersedes CONTRACT-002)
Related ADRs: ADR-008
Dependencies: TASK-053 (establishes the creation data path)

## Desired outcome

After choosing a class, the player makes that class's level-1 choices, and the created character's sheet reflects its full level-1 class grant: saving throws, armor and weapon proficiencies, tool proficiencies, chosen skills, class features, and Weapon Mastery choices.

## Context

Class data already lists saving throws, but they never reach the sheet. Level-1 class choices in the 2024 rules include skill picks from the class list, Weapon Mastery weapons (martial classes), and class options such as Fighting Style, Rogue Expertise, Cleric Divine Order, and Druid Primal Order.

## Scope

### Included

- Automatic grants: saving throws, armor, weapon, and tool proficiencies, hit die, and level-1 max hit points (per CONTRACT-004).
- Chosen grants: class skills (respecting duplicates already granted by background, per CONTRACT-004), Weapon Mastery, and each SRD class's level-1 options.
- Level-1 class features written to the sheet's feature data.
- Removing the 1–20 level input from creation, or restricting it to 1, per CONTRACT-004 and ADR-008.
- Tests per class for grants and choice validation.

### Excluded

- Spells and cantrips (TASK-055), subclasses and higher levels (TASK-056), equipment.

## Plan

Implement per CONTRACT-004.

## Acceptance criteria

- [x] For every SRD class, a created level-1 character has the correct saves, proficiencies, hit die, max hit points, and level-1 features.
- [x] Every level-1 class choice is offered, validated client- and server-side, and persisted.
- [x] Duplicate skill grants are handled as CONTRACT-004 specifies.
- [x] `npm test` passes; existing characters are unaffected.

## Validation requirements

Per-class creation tests; full `npm test`; manual walk-through for at least one martial class, one Expertise class, and one caster.

## Risks and assumptions

None beyond those in CONTRACT-004.

## Blocker

None.

## Implementation handoff

Assigned agent: Claude (Patrick reassigned implementation from Codex on 2026-12-23).
Independent review: still owed by Codex.

### What changed

- `public/js/dnd5e-build-rules.js`: the shared evaluator now applies the class first, then background, species and origin. It records saves, armor, weapon proficiencies, Expertise and Weapon Mastery. It evaluates option prerequisites generically, including the new `level` and `class` predicates. Expertise must name a skill the character is proficient in and not already expert in. A weapon picked for Weapon Mastery must be one the character is proficient with; this includes the Rogue's "Martial weapons that have the Finesse or Light property". Class choices are offered and checked last, so they see every earlier grant.
- `persistenceFor` writes `save_*`, the armor and weapon proficiency flags, and Expertise (skill value 2) to the sheet. Class features go to `class_features`, not `species_traits`. The masteries and limited weapon proficiencies are listed there too and kept in the stored build.
- `src/systems/dnd5e/build.js`: the wizard pack carries each class's grants, choices and level-1 progression row only.
- `public/js/systems/dnd5e/wizard-steps.js`: the Class Options step (order 50) shows the class summary and level-1 features, and offers every level-1 class choice with the same checks the server uses. Server errors on class choices go back to this step.

### Decisions to check

1. Spell-type class choices (Thaumaturge's extra cantrip, Magician, Pact of the Tome, class cantrips and spells) stay deferred to TASK-055, as in TASK-053. The review step lists them as still to pick.
2. Spellcasting ability and spell slots are left to TASK-055.
3. Weapon Mastery picks don't add weapons to the inventory.
4. A class skill that duplicates a background skill can't be chosen again; the player picks a different one. That is CONTRACT-004's rule for choices. The house-rule replacement only applies to fixed grants, such as a Rogue's thieves' tools with the Criminal background.

### Validation

- `npm test`: 333 tests pass.
- New `tests/dnd5e-class-choices.test.js` builds a level-1 character of each of the 12 SRD classes and checks saves, armor, weapons, hit die, max HP and features against the SRD. It also covers duplicate skills, Expertise, Weapon Mastery, the thieves' tools replacement, the Cleric and Druid orders, Fighting Style and Warlock invocations.
- Not done: the manual browser walkthrough (a martial class, an Expertise class and a caster). No browser is available to Claude here.

