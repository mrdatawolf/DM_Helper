# TASK-063: Let D&D characters take skills outside their class and background lists

Owner role: Architect
Assigned agent:
Proposed by: Claude with Patrick
Proposed date: 2026-12-23
Approved by: Patrick
Approved date: 2026-12-24
Related contracts: CONTRACT-004, CONTRACT-006 (decision D3)
Related ADRs:
Dependencies: None

## Desired outcome

The builder supports the campaign's option to add any skill, so characters like Shorven (Animal Handling, Insight, Investigation, Medicine, Perception, Stealth, Survival) can be built as played.

## Context

CONTRACT-006's validation found that Shorven's skills cannot be made from any SRD background with the Ranger's list. Patrick said (D3) the campaign had options to add any skill, and asked for a task to flesh this out later.

## Scope

### Included

- Work out with Patrick what the option is: how many extra skills, from what, and who allows it (DM setting, campaign house rule, custom background).
- A CONTRACT-004 amendment and an implementation task.

### Excluded

- Implementing it before Patrick decides the rule.

## Plan

Ask Patrick for the house rule, then draft the amendment.

## Acceptance criteria

- [ ] The house rule is written down.
- [ ] Shorven's seven skills can be built with it.
- [ ] A contract amendment and implementation task are proposed.

## Validation requirements

Patrick's review.

## Risks and assumptions

Changes to the build format need a content revision and may affect stored builds.

## Blocker

None.

## Implementation handoff

Not started.
