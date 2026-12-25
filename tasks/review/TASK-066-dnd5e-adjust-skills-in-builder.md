# TASK-066: Let players and DMs adjust skills freely in the character builder

Owner role: Implementer
Assigned agent: openai-coder (Codex CLI), proposed; Claude reviews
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

- [ ] Shorven's seven skills can be built exactly: a Ranger choosing Animal
      Handling, Insight and Investigation, with the Criminal background (Sleight of
      Hand, Stealth), dropping Sleight of Hand and adding Medicine, Perception and
      Survival.
- [ ] A build with no adjustments gives the same result as before.
- [ ] A Rogue can take Expertise in an added skill, and not in a dropped one.
- [ ] Bad input is rejected with status 400 and writes nothing.
- [ ] Levelling up keeps the adjustments, and a build stored without them still
      levels up.
- [ ] Both a player and a DM can use it.
- [ ] `npm test` passes.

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

Not started.
