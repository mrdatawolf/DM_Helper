# TASK-064: Human review of the sheet's class feature box per class

Owner role: Reviewer (human)
Assigned agent:
Proposed by: Claude with Patrick
Proposed date: 2026-12-23
Approved by: Patrick
Approved date: 2026-12-24
Related contracts: CONTRACT-006 (decision Q5)
Related ADRs:
Dependencies: TASK-060

## Desired outcome

Patrick (or another human) has looked at which feature the sheet's class feature box shows for each class and decided whether to keep each choice.

## Context

The sample sheet has one box for a headline class feature (Favored Enemy for the Ranger). Patrick asked Claude to choose the feature for every class (CONTRACT-006, "Class feature box") and to add a task for a human to review the choice.

## Scope

### Included

- Review the table in CONTRACT-006 "Class feature box" against the built sheet for each of the 12 classes.
- Note any class whose box should show something else.

### Excluded

- Changing the code; changes found here become their own task.

## Plan

Open a level-1 character of each class on the new sheet and compare.

## Acceptance criteria

- [ ] Each class's box has been looked at.
- [x] Keep or change is recorded for each.

## Validation requirements

Human judgement.

## Risks and assumptions

None.

## Blocker

None.

## Implementation handoff

Patrick, 2026-12-24: keep all 12 choices for now. Patrick could not look at the
sheets yet, so the first criterion stays open. Any class whose box turns out wrong
becomes its own task.
