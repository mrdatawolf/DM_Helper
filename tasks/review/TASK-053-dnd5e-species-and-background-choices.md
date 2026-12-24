# TASK-053: Species and background choices in the D&D wizard

Owner role: Implementer
Assigned agent: Claude (Implementer; Codex hit its usage limit and Patrick assigned the remaining tasks to Claude on 2026-12-23)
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

- [x] Species and background are chosen from content, and free-text species entry is removed or retained only as CONTRACT-004 specifies.
- [x] Background ability score increases are applied and persisted correctly, including with Amber modifiers.
- [x] Background skill and tool proficiencies and the Origin feat appear on the created character's sheet.
- [x] The server rejects choices not permitted by content.
- [x] Existing characters still load and display correctly; `npm test` passes.

Still owed: the manual browser walk-through (see handoff) and the independent Codex review.

## Validation requirements

Focused unit and route tests; full `npm test`; manual browser walk-through creating one character in a no-universe campaign and one in an Amber campaign.

## Risks and assumptions

First user of the new creation data path. Bugs here affect every later task, so tests should target the path itself, not only this step.

## Blocker

None.

## Implementation handoff

Implementer: Claude. Date: 2026-12-23. `npm test`: 315 pass, 0 fail.

### What was built

- **Shared rules** (browser and Node, so the preview and the server cannot
  drift): `public/js/dnd5e-build-rules.js` evaluates a level-1 build: class
  identity and HP, background, species, origin languages and the non-spell
  choices of Origin feats. `public/js/amber-ability-modifiers.js` holds the
  Amber modifier rules, moved out of the Amber wizard module unchanged.
  Both sit next to `ability-conversion.js` because `public/js/systems/` is an
  ES-module folder that Node cannot `require`.
- **Server**: `src/systems/submission.js` (declare, check and resolve
  structured fields), `src/systems/dnd5e/build.js` (`dnd5e_build` resolver,
  campaign pack, the wizard's pack view), `src/universes/amber/build.js`
  (`amber_build` resolver). Manifests declare them under `submission`.
  `POST /api/characters` takes a new structured path in one transaction;
  requests without structured fields take the unchanged flat path. `PUT`
  rejects structured fields. `GET /api/system/content/build-pack` is new; the
  wizard content endpoints now report `submission.fields`/`derivedFields`.
- **Stored on creation**: character columns (species, class, level 1,
  background, size, languages, scores), the canonical profile, the D&D sheet
  (HP, hit dice, speed, proficiency bonus, skill flags, tools, species traits,
  feats summary), `document.feats` rows with content IDs, and `document.build`
  (IDs, base scores, increases, universe modifiers, selections, grant
  provenance, deferred choices, level-1 history). Amber stores its three
  choices as `document.build` in its extension document (decision 2).
- **Browser**: D&D steps at 10 (name, backstory; free-text species removed),
  21 class, 22 background (+2/+1 or +1/+1/+1, its choices, Origin feat
  choices), 23 species (its choices, nested feat choices, languages), 30
  scores (base, background and universe shown separately), 50 class options
  (chosen class and suggested minimums). The level input is gone; creation is
  level 1 (CONTRACT-004). Changing class, background or species prunes stale
  selections. Every step returns the whole `dnd5e_build`. The host routes a
  server error to the step that owns its `choiceId` (`ownsSubmissionError`);
  the Amber attributes step claims `amber_build` errors; the Amber advisory now
  attaches to class options.
- **Content**: added the SRD's origin-language rule (p. 20: Common plus two
  standard languages) to the pack as `rules.origin`, validated, and bumped
  the pack revision to `5.2.1-task053`.

### Decisions for Patrick and the reviewer

1. **Spell choices wait for TASK-055.** The task says the Origin feat "including
   any choices that feat requires", but CONTRACT-004 puts all spell choices,
   feat spells included, in the spells step (TASK-055). Magic Initiate's list
   and casting ability are chosen now; its cantrips and spell are recorded as
   deferred, and species spell grants (for example a Wood Elf's Druidcraft) are
   recorded in the build's grants but not yet written as spell rows.
   `document.build.pendingLater` names class choices (TASK-054) and spells
   (TASK-055), and the review tells the player these are not chosen yet, so a
   partial build is never presented as complete (CONTRACT-004 Interfaces).
2. **Two flat fields added to the "derived" list beyond CONTRACT-005's list:**
   `race` (the legacy alias of `species`) and `languages` (now filled from the
   build). Both follow CONTRACT-004's rule that conflicting derived fields are
   rejected, but they are not in CONTRACT-005's explicit list. Patrick should
   approve this as a contract clarification, or I remove them.
3. **Universe fields are required with a system build.** In an Amber campaign
   a request with `dnd5e_build` but no `amber_build` is a 400; otherwise a
   client could skip Amber's modifiers, Logrus penalties included. Likewise
   `amber_build` without `dnd5e_build` is a 400. CONTRACT-005 implies but does
   not state either.
4. **Undeclared objects on POST.** Any plain-object field the campaign does not
   declare is a 400, as CONTRACT-005 requires. This made one older test's way
   of forcing a 500 (`level: { bad: 'type' }`) return 400; that test now uses
   an array to reach the same unhandled database error.
5. **Trump eligibility can change**: background increases now count toward
   INT+WIS and DEX+WIS, so a character that was just under 30 may now be
   eligible. This follows from CONTRACT-004's score order.
6. **Class options (50)** shows only the class and its suggested minimums until
   TASK-054 adds the class's own choices; saving throws and class skills are
   not set yet.

### Validation done

- Unit tests (`tests/dnd5e-build-rules.test.js`): both worked examples
  (8/14/13/17/13/10, HP 7, 1d6; with Amber 9/14/13/18/13/10), standard array,
  background patterns and cap, uncapped universe modifiers and the 1–30 range,
  counts/eligibility/unknown/missing messages, owned-skill exclusion, the
  Repeatable rule and Magic Initiate's distinct lists, the house-rule
  replacement, lineage grants and speed, pruning, persistence mapping.
- Route tests (`tests/character-build-api.test.js`): content endpoints, the
  no-universe example end to end, derived-field rejection even when matching,
  undeclared fields and unknown keys, forged/unknown/stale input, PUT
  rejection, the Amber example and a Logrus penalty shift, every inconsistent
  `amber_build` case, a missing `amber_build`, and the unchanged flat path;
  each failure writes nothing.
- Browser-module tests (jsdom, real dynamic imports): the D&D-only and
  D&D-plus-Amber runs produce builds the server accepts, with preview equal to
  the server's result; the flat Amber fields are unchanged; stale selections
  are pruned; errors route to their step.
- Server smoke test on a scratch database: modules are served at their import
  paths, the pack view is 139 KiB, and a character is created over HTTP.

### Not done

- **Manual browser walk-through** (one no-universe and one Amber character):
  no browser is available in this environment. Patrick to do this.
- **Independent review**: Claude implemented this, so Codex reviews it
  (available after 11:40 PM on 2026-12-23).
