# TASK-053: Species and background choices in the D&D wizard

Owner role: Implementer
Assigned agent:
Proposed by: Claude with Patrick
Proposed date: 2026-12-19
Approved by: Patrick
Approved date: 2026-12-19
Related contracts: CONTRACT-004, CONTRACT-005 (supersedes CONTRACT-002)
Related ADRs: ADR-008
Dependencies: TASK-051, TASK-052

## Desired outcome

A player picks a species and a background from content instead of typing them in. They make each one's choices (background ability score increases, Origin feat options where the feat has choices, species options such as lineage or size), and the results are stored on the character's sheet.

## Context

Species is currently a free-text field in the identity step. Backgrounds do not exist. Under the 2024 rules the background supplies the ability score increases and an Origin feat, so this task also establishes the wizard-to-sheet data path defined in CONTRACT-004 for the first time.

## Scope

### Included

- Species selection showing traits, size, and speed, with any species-level choices.
- Background selection with: the ability score increase choice (+2/+1 or +1/+1/+1 among its listed abilities), two skill proficiencies, a tool proficiency, and the Origin feat including any choices that feat requires.
- Applying the ability score increases per CONTRACT-004's stacking rules with Amber modifiers.
- Implementing the CONTRACT-004 creation data path (client hand-off, server validation, sheet writes) as needed for these choices.
- Tests for validation, stacking, and persisted sheet results.

### Excluded

- Class skills and features (TASK-054), spells (TASK-055), level-up (TASK-056), equipment.
- Languages beyond what CONTRACT-004 assigns to this step.

## Plan

Implement per CONTRACT-004. Step order, field mapping, and validation messages come from the contract.

## Acceptance criteria

- [ ] Species and background are chosen from content, and free-text species entry is removed or retained only as CONTRACT-004 specifies.
- [ ] Background ability score increases are applied and persisted correctly, including with Amber modifiers.
- [ ] Background skill and tool proficiencies and the Origin feat appear on the created character's sheet.
- [ ] The server rejects choices not permitted by content.
- [ ] Existing characters still load and display correctly; `npm test` passes.

## Validation requirements

Focused unit and route tests; full `npm test`; manual browser walk-through creating one character in a no-universe campaign and one in an Amber campaign.

## Risks and assumptions

First user of the new creation data path. Bugs here affect every later task, so tests should target the path itself, not only this step.

## Blocker

None.

## Implementation handoff

Not started.
