# TASK-066: Let players and DMs adjust skills freely in the character builder

Owner role: Implementer
Assigned agent: openai-coder (Codex CLI); Claude reviews
Proposed by: Claude with Patrick
Proposed date: 2026-12-24
Approved by: Patrick
Approved date: 2026-12-24
Related contracts: CONTRACT-004 (amended by this task, see below), CONTRACT-006 (decision D3)
Related ADRs: ADR-008
Dependencies: TASK-063 (the plan)

## Desired outcome

Whoever is building a D&D character can add any skill or drop any skill the rules
gave them. The rules fill in the suggestion; the person has the last word.

## Context

Patrick's house rule (TASK-063, 2026-12-24): players and DMs can override, because
the builder gives "help, not hard and fast rules".

Today the builder accepts only skills from the class and background lists. After
creation the Edit Character form already sets any skill to any training, so only
the builder needs to change.

## Scope

### Included

- The contract amendment below, applied to CONTRACT-004 on approval.
- An "Adjust skills" section in the wizard's class options step.
- Validating, storing and replaying the adjustments, including at level-up.

### Excluded

- Overriding anything other than skills. Other choices keep today's rules.
- A DM setting, limit or approval step for adjustments.
- Changing the Edit Character form.
- Reading skills edited by hand after creation into later level-up choices.

## Proposed amendment to CONTRACT-004

Approving this task approves this text, added as a new section "Skill adjustments
(house rule)", with a pointer to it from "Generic choices and duplicates".

> The class, background, species and feats suggest a character's skills. The player
> or DM may then adjust them freely, under a **house rule** labelled as such in the
> UI.
>
> - The build envelope may carry `skillAdjustments: {add: [], remove: []}`, two
>   lists of skill option IDs. It is optional; a missing value means no adjustments,
>   so builds stored before this change stay valid.
> - The normal choices are made first, unchanged. The adjustments then apply to the
>   level-1 result: `remove` takes away proficiency, whatever granted it, and `add`
>   gives it. There is no limit on either.
> - An added skill the character already has, or a removed one they do not have,
>   has no effect and is not an error. The same skill in both lists, a repeated ID,
>   or an ID that is not a skill is rejected with status 400.
> - Added skills count as proficiencies for later choices, such as Expertise and
>   prerequisites. A removed skill cannot take Expertise.
> - Adjustments never create, remove or refill another choice. In particular,
>   dropping a skill does not offer a replacement, and adding one does not make a
>   class choice unavailable.
> - The build record stores the adjustments, and level-up replays them.
>   Provenance for an added skill is "Adjusted by hand".
> - The review page lists the final skills and says which were added or dropped.

## Plan

1. `public/js/dnd5e-build-rules.js`: accept the optional key, apply the
   adjustments after level-1 skill choices and before Expertise is checked, and
   include them in the result and the build record.
2. `src/systems/dnd5e/build.js`: allow and check the optional envelope key.
   `src/systems/dnd5e/level-up.js`: pass it through when replaying a build.
3. `public/js/systems/dnd5e/wizard-steps.js`: an "Adjust skills" section below the
   class's skill choice, with all 18 skills, the current result ticked, and a note
   of what the rules suggested. Changing class, background or species keeps the
   adjustments.
4. Update `src/systems/dnd5e/content/PLAYER_GUIDE.md` to mention the option.

## Acceptance criteria

- [x] Shorven's seven skills can be built exactly: a Ranger choosing Animal
      Handling, Insight and Investigation, with the Criminal background (Sleight of
      Hand, Stealth), dropping Sleight of Hand and adding Medicine, Perception and
      Survival.
- [x] A build with no adjustments gives the same result as before.
- [x] A Rogue can take Expertise in an added skill, and not in a dropped one.
- [x] Bad input is rejected with status 400 and writes nothing.
- [x] Levelling up keeps the adjustments, and a build stored without them still
      levels up.
- [x] Both a player and a DM can use it.
- [x] `npm test` passes.

## Validation requirements

Build-rule unit tests, create and level-up API tests, a wizard step test, full
`npm test`, and a look at the wizard in a browser.

## Risks and assumptions

- No migration and no content change, so a z bump. Older code ignores the stored
  key, so after a rollback a character with Expertise in an added skill may not
  level up until the app is updated again.
- The wizard still asks for the class's normal number of skills before adjusting.

## Blocker

None.

## Implementation handoff

Task: TASK-066
Implementer: openai-coder
Date: 2026-12-24

### Changes made

- Applied the approved CONTRACT-004 amendment verbatim, with the new section,
  pointer from Generic choices and duplicates, Amended header note and related task.
- Added optional, strictly validated `skillAdjustments` to the shared evaluator
  and server envelope. Normal choices resolve first, including species and feat
  skills; adjustments apply once to the level-1 result, before Expertise and
  skill-dependent prerequisites. Added grants say "Adjusted by hand". Later
  levels can grant a dropped skill again.
- Persisted the adjustments and passed them through `level-up.js`'s `envelopeOf`.
  Audited `pruneSelections`, wizard drafts/collect, Save & Level Up, the level-up
  panel and confirmed legacy seeds. Pruning changes only selections, the panel
  already spreads the envelope intact, and higher-level creation already uses
  the same create/advance requests; those paths needed no separate implementation.
  Seeds retain their confirmed sheet instead of replaying level-1 adjustments.
- Added all 18 native checkboxes below class skill choices, suggested-skill text,
  manual-change labels, focus restoration and responsive grid styles. Dropping
  a selected Expertise skill prunes that pick and displays a repair message.
  The review's existing footnote hook lists final skills and additions/removals.
  Text uses DOM textContent rather than HTML interpolation.
- Updated the player guide. Added shared-rule, wizard and level-up panel tests,
  plus create and level-up API regression cases for player and DM use.

### Validation performed

- Passed all **25 non-socket test files**, run together with `node --test` using
  the files under `tests/*.test.js` that do not reference `.listen(` or
  `src/server`. This includes the existing build, class, spell, content,
  level-1-through-20 progression, wizard, integration and frontend-module tests.
- Ran `node tests/dnd5e-skill-adjustments.test.js` directly: **21 tests passed**.
  Covers Shorven's exact seven skills; unchanged normal choices/counts; all 18
  additions or removals; no-op adjustments; Rogue Expertise and pruning; Human
  and Skilled; invalid shapes/IDs/duplicates/conflicts with server status 400;
  persistence and envelope replay; later grants; skill prerequisites; legacy
  seeds; and the actual level-up panel with a mocked HTTP transport.
- Ran `node tests/dnd5e-wizard-steps.test.js` directly: **8 tests passed**.
  Added checks cover control state, stale Expertise repair, focus restoration,
  changes of class/background/species, draft collection, review and escaped text.
- `node --check tests/character-build-api.test.js` and
  `node --check tests/level-up-api.test.js` passed. Checked API URLs and setup
  against `src/routes/auth.js`, `src/routes/characters/index.js`,
  `src/routes/characters/level-up.js`, the Amber resolver and existing API tests.
  Campaign switching uses POST `/api/auth/campaigns/switch`; all campaign setup
  uses the registered `dnd5e` system.
- `git diff --check` passed.

**Not run:** full `npm test` and the following socket-dependent suites, because
server sockets are blocked in this sandbox:
`api.test.js`, `character-build-api.test.js`, `character-image.test.js`,
`character-story.test.js`, `error-handling.test.js`, `familiars.test.js`,
`gear-powers.test.js`, `level-up-api.test.js`, `maps.test.js`,
`public-guides.test.js`, `story-arcs.test.js`, `system-extension-runtime.test.js`,
`tracker.test.js`. The new API assertions are written but have not executed.

**Browser inspection not performed:** no browser executable or browser tool is
available in this environment. JSDOM verifies interaction, focus and text safety;
actual keyboard navigation and phone/narrow-box layout still need browser review.

### Acceptance criteria evidence

Shorven, unchanged builds, added/dropped Rogue Expertise, malformed-input server
validation and replay compatibility have passing rule tests. Player/DM route
permissions and no-write failures have API coverage written for review, pending
execution outside this sandbox. Acceptance checkboxes remain for the reviewer.

### Assumptions and deviations

- No behavior or scope deviation. Missing adjustments normalize to empty lists;
  the wizard omits the key when empty, preserving its older payload shape.
- Used the existing review footnote hook instead of adding submission fields.
- Kept the task in `tasks/in-progress/` as Patrick instructed, overriding the
  usual implementation-to-review file move. Preserved the pre-existing assigned
  agent wording change. No package/content revision bump, commit or git-state
  mutation; no Edit Character form, content data pack or dm_helper.db changes.
- Validation deviations are the socket and browser limitations above.

### Unresolved risks

- Full API execution and real-browser keyboard/responsive inspection remain
  required before acceptance. DOM tests cannot establish visual layout.
- As identified in the task, rollback to older code can prevent advancement
  when Expertise depends on an added skill that older evaluators ignore.

### Documentation updated

CONTRACT-004, the D&D player guide and this implementation handoff.

## Independent review

Reviewer: Claude, 2026-12-24. Outcome: Pass. No corrections needed.

- Full `npm test`: 424 passing, including the server suites Codex could not run.
- Read the full change against the amended CONTRACT-004.
- Compared the new rules with the previous version on builds without adjustments:
  22,709 build states and 2,592 finished level-1 builds, covering every class,
  background and species. No differences.
- Edge (headless), against a throwaway server and database: built Shorven through
  the wizard, toggling the adjustments with the Space key. Focus stayed on the
  checkbox, the review page listed the changes, and the saved character and sheet
  had exactly the seven skills. The section fits at 1300px and at phone width.
- Not tried in Edge: Rogue Expertise and levelling up an adjusted character. Both
  have automated tests.
