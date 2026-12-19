# TASK-056: Level-up flow and creation above level 1

Owner role: Implementer
Assigned agent:
Proposed by: Claude with Patrick
Proposed date: 2026-12-19
Approved by: Patrick
Approved date: 2026-12-19
Related contracts: CONTRACT-004
Related ADRs: ADR-008
Dependencies: TASK-054, TASK-055

## Desired outcome

A player (or the DM) can level a D&D character up one level at a time, making that level's choices. A new character can be built above level 1 by creating it at level 1 and applying level-ups to the target level.

## Context

ADR-008 makes one level-up path serve both play-time advancement and higher-level creation. The 2024 per-level choices include hit points, subclass at the class's subclass level, ability score improvement or a feat at improvement levels, new class features and their options, and spell additions or changes for casters.

## Scope

### Included

- A level-up flow, reachable from the character sheet (player and DM views, per CONTRACT-004's permissions).
- Per-level choices: hit points (method per CONTRACT-004), subclass, ability score improvement or feat, class feature options, spells.
- An "advance to level N" path following character creation.
- Recording build/level history if CONTRACT-004 requires it.
- Behavior for existing characters with no recorded choices, per CONTRACT-004.
- Tests for each SRD class's level-up choices at representative levels (1→2, 2→3 subclass, 3→4 ability score improvement or feat, and the first new spell level).

### Excluded

- Multiclassing, unless CONTRACT-004 brings it in scope.
- Level-down or undo, unless CONTRACT-004 brings it in scope.
- The Amber house-rule point-based leveling ("rule changes for Amber"). This flow applies the rules once a level is granted, and does not decide when one is earned.

## Plan

Implement per CONTRACT-004.

## Acceptance criteria

- [ ] Each SRD class levels from 1 to 20 with the correct grants and choices.
- [ ] Creating a character at level N produces the same result as creating it at level 1 and leveling it N−1 times with the same choices.
- [ ] Existing characters can be leveled as CONTRACT-004 specifies.
- [ ] `npm test` passes.

## Validation requirements

Per-class level-up tests; full `npm test`; manual browser walk-through leveling a Fighter from 1 to 4 and a Wizard from 1 to 5.

## Risks and assumptions

This is the largest task in the set. If CONTRACT-004 shows it is too big to review as one change, split it (for example subclass and ability score improvement or feat first, spells second) before approval.

## Blocker

None.

## Implementation handoff

Not started.
