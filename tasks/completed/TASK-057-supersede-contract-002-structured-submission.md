# TASK-057: Supersede CONTRACT-002 to admit structured system and universe build submissions

Owner role: Contract Designer
Assigned agent: Claude (Contract Designer)
Proposed by: Claude with Patrick
Proposed date: 2026-12-19
Approved by: Patrick
Approved date: 2026-12-19
Related contracts: Retires CONTRACT-002 and creates CONTRACT-005. Required by CONTRACT-004 (decision Q1).
Related ADRs: ADR-008, ADR-005
Dependencies: CONTRACT-004 approved (done 2026-12-19). This task blocks TASK-053.

## Desired outcome

An approved `docs/contracts/CONTRACT-005-composable-character-wizard.md` that carries CONTRACT-002 forward unchanged except for its submission/data-routing rules. It admits CONTRACT-004's structured `dnd5e_build` object, and a validated universe payload for the Amber choices that are currently browser-only (no-imprint bonus, penalty shift and justification), as server-validated submissions. CONTRACT-002 is marked retired per `docs/contracts/README.md`.

## Context

CONTRACT-002's "Data routing" rule says the caller filters the merged `wizardState` down to recognized flat fields before submission. `public/js/player/player-wizard-integration.js` implements this as `SYSTEM_FIELDS = { dnd5e: ['max_hp', 'current_hp'] }`. CONTRACT-004 requires a nested, server-validated `dnd5e_build` object instead, and Q2 requires the Amber modifier inputs to reach a server-side universe validator rather than only a precomputed `abilityScoreModifiers` value. Q1 decided this is a contract retirement, not an in-place edit.

## Scope

### Included

- CONTRACT-005: CONTRACT-002 carried forward with a corrected data-routing and submission section covering:
  - how a system or universe declares a structured (nested) submission field alongside flat fields;
  - that structured fields replace in full under the host's shallow merge;
  - that the server, not the client, computes derived results from them;
  - how unknown or forged fields are rejected;
  - how validation failures map back to a step for the player to fix.
- Moving the advisory target to class options and relocating the class gate warnings, per CONTRACT-004 Q2, if these touch CONTRACT-002's advisory rules.
- Marking CONTRACT-002 `Retired — superseded by CONTRACT-005`, with a short reason note.
- Updating references to CONTRACT-002 in CONTRACT-004 and TASK-053 to TASK-056 so they point to CONTRACT-005.

### Excluded

- Any code changes. TASK-053 implements the new submission path.
- Changes to step ordering, skipping or advisory semantics beyond what CONTRACT-004 Q2 already decided.

## Plan

1. Read CONTRACT-002, CONTRACT-004 (including its decisions section), `player-wizard-integration.js`, `player-wizard-host.js`, and the create route.
2. Draft CONTRACT-005, worked against the CONTRACT-004 Human Sage Wizard examples (no universe and Amber).
3. Retire CONTRACT-002 and update references.
4. List any open questions for Patrick.

## Acceptance criteria

- [x] CONTRACT-005 exists, follows the template, and differs from CONTRACT-002 only where this task's scope says it may.
- [x] CONTRACT-002 is marked retired with a reason and a link to CONTRACT-005, and its body is otherwise unchanged.
- [x] Both worked examples pass through the new submission rules without contradiction.
- [x] References in CONTRACT-004 and TASK-053 to TASK-056 are updated.
- [x] No code is changed.

## Validation requirements

Design review by Claude as reviewer, then Patrick's approval.

## Risks and assumptions

Small, focused retirement. The risk is accidentally changing unrelated wizard behavior while carrying text forward, which is why the "differs only where scoped" criterion exists.

## Blocker

None.

## Implementation handoff

Contract Designer: Claude. Date: 2026-12-23.

Draft written: `docs/contracts/CONTRACT-005-composable-character-wizard.md`
(Status: Proposed). It is CONTRACT-002 copied forward, with every change marked
"(revised in CONTRACT-005)" or "(added in CONTRACT-005)":

- header and a new migration note explaining the supersession;
- scope: structured submission fields added;
- inputs/outputs: POST carries declared structured fields; PUT unchanged;
- data routing rewritten: flat fields as before; structured fields declared by
  plugin, replaced in full under the shallow merge, resolved on the server
  (universe first, then system, universe modifiers added after the system's
  caps), unknown/forged input rejected, one transaction; the `amber_build`
  payload (no-imprint bonus, penalty shift, justification);
- failure routing: optional step method `ownsSubmissionError`, falling back to
  `host:review`;
- advisory: target example moved to class options, class gate warnings moved,
  per CONTRACT-004 Q2; advisory rules unchanged;
- `abilityScoreModifiers` stays preview-only;
- postconditions, failure behavior, interfaces and validation updated to match;
- worked examples: Human Sage Wizard with no universe, the same with Amber
  (9/14/13/18/13/10), and a routed failure.

Three open questions for Patrick are at the end of the contract.

Not yet done, waiting for Patrick's approval of CONTRACT-005: mark CONTRACT-002
retired, and update references in CONTRACT-004 and TASK-053 to TASK-056. Those
are done only once the retirement is approved, per docs/contracts/README.md.

### Completion (2026-12-23)

Patrick answered the three open questions (recorded in CONTRACT-005's "Human
decisions" section) and approved CONTRACT-005 on 2026-12-23. After that:

- CONTRACT-002's `Status:` is now "Retired — superseded by CONTRACT-005", with
  a retirement note and date. The rest of the file is unchanged.
- CONTRACT-004's "Related contracts" line now names CONTRACT-005. Its decision
  text about retiring CONTRACT-002 is left as written, as a record.
- TASK-053, TASK-054 and TASK-055 now list CONTRACT-005 in place of
  CONTRACT-002. TASK-056 never referenced CONTRACT-002, so it needed no change.
- No code changed.

Note on review: Claude both drafted and reviewed this contract, so there was no
separate reviewer. Patrick's approval of CONTRACT-005 is the design review that
counts. Ready for Patrick's acceptance.
