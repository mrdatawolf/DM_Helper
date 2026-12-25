# TASK-062: Store conditions and ongoing effects on D&D characters (needs planning)

Owner role: Architect
Assigned agent: Claude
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

- [x] Patrick has chosen how conditions are stored and who sets them.
- [x] A contract amendment and implementation task are proposed.

## Validation requirements

Patrick's review of the plan.

## Risks and assumptions

A new stored field is likely a y bump.

## Blocker

None.

## Implementation handoff

Planned by Claude with Patrick, 2026-12-24.

### Decisions (Patrick, 2026-12-24)
1. **What is stored:** an SRD condition picked from a list, or the user's own
   text, plus a free-text "until" note.
2. **Who sets it:** the player and the DM, from the sheet only for now. The DM's
   session tools do not set conditions; that can be a later task.

### Deliverables
- TASK-065 (`tasks/proposed/`): the implementation task. It contains the proposed
  CONTRACT-006 amendment, so approving the task approves the text. CONTRACT-006
  itself is unchanged until then.

### Details Claude filled in, for Patrick to check in TASK-065
- Exhaustion carries a level from 1 to 6 and appears only once.
- Other conditions may repeat, because two sources can end at different times.
- The encounter tracker already has its own condition list per combatant. It
  stays separate and is not synced.
- The change adds a key to the sheet document with no migration, so it should be
  a z bump, not the y bump this task expected.

### Validation
Checked the SRD's 15 conditions and page numbers against
`Samples/SRD_CC_v5.2.1.pdf`. No code changed.
