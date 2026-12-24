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

- [ ] For every SRD class, a created level-1 character has the correct saves, proficiencies, hit die, max hit points, and level-1 features.
- [ ] Every level-1 class choice is offered, validated client- and server-side, and persisted.
- [ ] Duplicate skill grants are handled as CONTRACT-004 specifies.
- [ ] `npm test` passes; existing characters are unaffected.

## Validation requirements

Per-class creation tests; full `npm test`; manual walk-through for at least one martial class, one Expertise class, and one caster.

## Risks and assumptions

None beyond those in CONTRACT-004.

## Blocker

None.

## Implementation handoff

Not started.
