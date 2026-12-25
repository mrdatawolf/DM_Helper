# TASK-062: Store conditions and ongoing effects on D&D characters (needs planning)

Owner role: Architect
Assigned agent:
Proposed by: Claude with Patrick
Proposed date: 2026-12-23
Approved by: Patrick
Approved date: 2026-12-24
Related contracts: CONTRACT-006 (decision Q3)
Related ADRs:
Dependencies: TASK-060

## Desired outcome

A plan, and then a contract change, for storing a character's conditions and ongoing effects so the sheet's Conditions box can show them.

## Context

CONTRACT-006 leaves the sheet's two condition rows (condition, effect, interval or end) blank because nothing stores them. Patrick decided (Q3) this needs more planning before it is built.

## Scope

### Included

- Decide what is stored: free text, SRD conditions with their rules text, durations and who can set them (player, DM).
- Decide whether the DM's session tools should set them too.
- A proposed amendment to CONTRACT-006 and an implementation task.

### Excluded

- Implementing it in this task.
- Automating condition effects on rolls.

## Plan

Draft the options with Patrick, then a contract amendment.

## Acceptance criteria

- [ ] Patrick has chosen how conditions are stored and who sets them.
- [ ] A contract amendment and implementation task are proposed.

## Validation requirements

Patrick's review of the plan.

## Risks and assumptions

A new stored field is likely a y bump.

## Blocker

None.

## Implementation handoff

Not started.
