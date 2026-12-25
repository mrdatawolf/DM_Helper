# TASK-061: Compute D&D armor class from worn armor and shields

Owner role: Implementer
Assigned agent:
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

- [ ] The Shorven sample's AC 12 comes out as 10 + DEX with no armor.
- [ ] Each SRD armor type gives the right AC with its DEX cap.
- [ ] A hand-entered AC still wins and is marked manual.
- [ ] `npm test` passes.

## Validation requirements

Unit tests per armor type and Unarmored Defense; full `npm test`.

## Risks and assumptions

Adding an equipped flag may be a stored-field change (a y bump).

## Blocker

None.

## Implementation handoff

Not started.
