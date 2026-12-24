# TASK-051: Design the D&D 2024 build-choices contract

Owner role: Contract Designer
Assigned agent: openai-coder (Codex)
Proposed by: Claude with Patrick
Proposed date: 2026-12-19
Approved by: Patrick
Approved date: 2026-12-19
Related contracts: Deliverable is CONTRACT-004 (new). Builds on CONTRACT-002 (composable wizard) and CONTRACT-003 (capability profile).
Related ADRs: ADR-008 (proposed), ADR-005, ADR-006.
Dependencies: ADR-008 accepted.

## Desired outcome

An approved `docs/contracts/CONTRACT-004-dnd5e-build-choices.md` that defines exactly how a player makes D&D 2024 build choices in the wizard and in a level-up flow, and how those choices become stored sheet data. TASK-052 through TASK-056 are implemented against it.

## Context

See ADR-008. Today the wizard's D&D steps collect only identity, ability scores, class, and level. The create route writes only `max_hp`/`current_hp` into the `system:dnd5e` sheet document. There is no defined path for system-owned choices (skills, saves, proficiencies, feats, spells, features) to reach that document. That path is cross-cutting (wizard host, D&D steps, create route, system module) and is the main reason this needs a contract rather than per-task criteria.

## Scope

### Included

The contract must specify:

- **Content data shape:** the shape of classes, subclasses, species, backgrounds, feats, and spells as the wizard and level-up flow consume them. This includes the source label (SRD vs custom) and how universe plugins contribute custom entries.
- **The wizard-to-sheet data path:** how D&D steps hand system-owned results to the server at creation, how the server validates them against content (never trusting client-computed proficiencies blindly), and which sheet fields and document arrays each choice writes.
- **Derived vs chosen values:** which values are stored choices (for example skill proficiency), and which are derived and must not be stored as truth (for example skill bonus, spell save DC, already computed in `public/js/dnd-computed-character.js`).
- **Step order** for the 2024 build (class, background, species, abilities) relative to the existing Amber universe steps (orders 15/20/40/49/60), including how background ability score increases stack with Amber's `abilityScoreModifiers`.
- **Choice behavior:** the generic "choose N of these options" model (skills, tools, languages, Expertise, Weapon Mastery, Fighting Style, cantrips, spells), how duplicate grants are resolved (for example a background and a class offering the same skill), and validation messages.
- **Level-up behavior:** the inputs, per-level choices, the hit point method, subclass selection at the class's subclass level, ability score improvement vs feat, spell changes, and how creation above level 1 applies repeated level-ups. Also whether a build/level history is recorded on the character.
- **What happens to existing characters** that have no recorded choices.
- **Failure behavior:** missing content, a class with no SRD subclass beyond one option, and a campaign whose universe contributes no custom content.
- **Open questions** for the human, listed rather than resolved by assumption.

### Excluded

- Any code changes.
- Starting equipment, point buy, rolled scores (ADR-008).
- The actual SRD data entry (TASK-052).

## Plan

1. Read ADR-008, CONTRACT-002, CONTRACT-003, the current D&D wizard steps, the create/update routes, `src/systems/dnd5e/index.js`, and `dnd-computed-character.js`.
2. Draft the contract with a worked example: a level-1 Human Wizard (Sage background) in a no-universe campaign, and the same build in an `dnd5e` + `amber` campaign.
3. Work a level-up example: a Fighter from 1 to 4 (subclass at 3, feat or ability increase at 4).
4. List open questions for Patrick.

## Acceptance criteria

- [ ] CONTRACT-004 exists, follows `docs/contracts/TEMPLATE.md`, and covers every item in Scope, Included.
- [ ] It is concrete enough that TASK-052 through TASK-056 can be implemented without re-deriving design.
- [ ] Both worked examples and the level-up example are included.
- [ ] Open questions are explicit.
- [ ] No code is changed.

## Validation requirements

Design review by Patrick for internal consistency with ADR-008 and the existing wizard and capability contracts.

## Risks and assumptions

- The wizard-to-sheet path may need a change to CONTRACT-002's step `collect` semantics. If so, the contract states it, and the CONTRACT-002 retirement rule applies.
- Assumes SRD 5.2 coverage is what is listed in ADR-008. The contract designer verifies it against the SRD document itself.

## Blocker

None.

## Implementation handoff

Task: TASK-051
Implementer: openai-coder (Codex), Contract Designer
Date: 2026-12-19

### Changes made

Created Proposed CONTRACT-004 with content/choice schemas, creation transport,
field mapping, stacking/order, advancement, legacy handling and worked examples.
Moved this task approved → in-progress → review; no acceptance claimed.

### Validation performed

Read required guidance, ADR-008 (Accepted), ADR-005/006, CONTRACT-002/003,
named code, D&D projection, migration 014, spell/feat routes and TASK-052–056.
Checked template sections and field mapping against those sources. No network
used and no runtime tests run for this documentation-only deliverable.

### Acceptance criteria evidence

CONTRACT-004 follows the template and covers every Included topic. Required
Human Wizard examples and Fighter 1→4 example are in Required behavior.
Open questions Q1–Q8 explicitly identify approval and verification dependencies.
Implementation readiness remains conditional on those resolutions; this is a
Proposed contract for independent review and Patrick's approval, not acceptance.

### Assumptions and deviations

Offline instruction supersedes the task's request to verify against the SRD
itself. Unverified examples and rules are explicitly conditional (Q8).
Structured transport exceeds CONTRACT-002's existing filtering contract;
retirement/supersession requires human approval (Q1), not an edit here.

### Unresolved risks

Q1–Q8 cover storage/interface approval, Amber ordering/caps and private modifier
inputs, HP, duplicates, history/legacy, partial advancement, permissions and
SRD verification. Follow-up implementation must not silently choose policies.

### Documentation updated

Created docs/contracts/CONTRACT-004-dnd5e-build-choices.md.
Moved TASK-051 with its unchanged filename to tasks/review/ and filled this
handoff. No code, tests, other documents or git write operations changed.

## Review findings

Reviewer: Claude (claude-reviewer)
Date: 2026-12-19

- The contract's claims about the code were spot-checked and hold. The wizard
  payload filter admits only `max_hp`/`current_hp` for dnd5e
  (`public/js/player/player-wizard-integration.js`). The Amber penalty-shift
  and no-imprint choices exist only in the browser draft and feed
  `abilityScoreModifiers` without being sent to the server
  (`public/js/universes/amber/wizard-steps.js`).
- Gap found: moving class selection to order 21, ahead of abilities, also
  breaks the class cards' own `classGateStatus` minimum-score warnings, not
  only the Amber advisory. This is recorded under Q2 in the contract's
  decisions section.
- Patrick resolved Q1–Q8 on 2026-12-19. The answers, and SRD 5.2.1
  verification of the worked examples and the HP, cap and attribution rules,
  are recorded in the contract's "Human decisions and SRD verification"
  section. The SRD has no rule for duplicate proficiencies, so Q4 is a labeled
  house rule.
- Follow-up required before TASK-053: CONTRACT-005, which retires and
  supersedes CONTRACT-002 to admit the structured `dnd5e_build` submission.
- No remaining blocking findings. The contract is ready for Patrick's approval.
