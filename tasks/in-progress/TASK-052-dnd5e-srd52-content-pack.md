# TASK-052: SRD 5.2 content data pack for D&D 2024

Owner role: Implementer
Assigned agent: openai-coder (Codex)
Proposed by: Claude with Patrick
Proposed date: 2026-12-19
Approved by: Patrick
Approved date: 2026-12-19
Related contracts: CONTRACT-004 (from TASK-051)
Related ADRs: ADR-008
Dependencies: TASK-051 (contract approved)

## Desired outcome

The `dnd5e` system ships SRD 5.2 rules content in the data shape defined by CONTRACT-004, with the required CC-BY-4.0 attribution, ready for the build-choice steps to consume.

## Context

`src/systems/dnd5e/content/player-wizard-data.js` holds only class basics. The build-choice tasks need classes (2024 level 1–20 progression, features, skill choice lists, proficiencies, Weapon Mastery counts, spellcasting tables), the SRD subclasses, species, backgrounds, feats, and the SRD spell list.

## Scope

### Included

- SRD 5.2 content for: the 12 classes and their progression tables, the SRD subclasses, species, backgrounds, feats (Origin, General, Fighting Style, Epic Boon as present in the SRD), and spells (with level, school, casting time, range, components, duration, concentration/ritual, class lists, and description).
- Replacement of the existing class entries in a way that preserves what current consumers read (`STAT_KEYS`, `STAT_FULL`, class `hitDie`/`saves`/`minStats`), or an update of those consumers in the same change.
- The SRD 5.2 attribution statement, in the content pack and visible in the app.
- Content integrity tests (every referenced id resolves, choice counts are satisfiable, spell class lists reference real classes).

### Excluded

- Any wizard UI or create-route change.
- Custom (non-SRD) content.
- Equipment items beyond what class or background data must reference by name.

## Plan

1. Implement the content shape from CONTRACT-004.
2. Enter the SRD 5.2 data, transcribed from the SRD document. Where the shape exceeds a direct reading of the SRD, record the call in the handoff.
3. Add integrity tests and attribution.

## Acceptance criteria

- [ ] All SRD 5.2 classes, subclasses, species, backgrounds, feats, and spells listed in Scope are present and conform to CONTRACT-004.
- [ ] No content beyond SRD 5.2 is included.
- [ ] The attribution statement is present in the pack and visible in the app.
- [ ] Integrity tests pass, and existing wizard and sheet tests still pass (`npm test`).

## Validation requirements

Content integrity tests; full `npm test`; spot-check a sample of entries (at least one per category) against the SRD document, recorded in the handoff.

## Risks and assumptions

- Data volume is large (spells especially). Transcription errors are the main risk, which is why integrity tests and spot-checks are required.

## Blocker

None.

## Implementation handoff

Assigned and initial required guidance read. Implementation is incomplete: no content pack, attribution UI, or integrity tests have been added, and npm test has not been run. The supplied local SRD text and PDF are accessible. No source or contract blocker has been identified. Keep this task in in-progress until implementation and validation are complete; it is not ready for review.

### Slice 1

Implementer: Codex. Date: 2026-12-19.

Changes made: added content/index.js assembler and structural validator; srd/metadata.js, species.js, backgrounds.js, feats.js, options.js; tests/dnd5e-content.test.js; exact attribution beside the landing-page version. Existing wizard exports and route remain unchanged. Classes and spells remain empty with incompleteSlices metadata.

Validation: new content tests pass. Full npm test attempted: sandbox denies API test listeners (listen EPERM). Requested escalation, but the tool rejected the approval request. Full suite has therefore NOT passed.

Spot-checks: Human size/Skillful/Versatile; Sage CON/INT/WIS, Arcana/History, Calligrapher’s Supplies and Wizard list; ASI level 4/max 20/repeatability; Magic Initiate distinct-list repeatability, checked against supplied SRD text pp. 83–88.

Assumptions and deviations / unresolved risks: this is a partial Slice 1 implementation, not ready for review. Species trait and option mechanical values still need fuller structured transcription; descriptions extracted from two-column text require cleanup and verification. Feat descriptions likewise need extraction review. Spell choices intentionally deferred, but lineage spellcasting metadata still needs completion. Fighting-style option refs and complete language coverage remain outstanding. Validator checks structural references/counts and kind allowlists, not character-dependent eligibility. No mastery weapons are required by the current small categories. No equipment awarded. Approved duplicate-proficiency house-rule metadata remains to be added.

Task remains in-progress; no acceptance claimed.

### Slice 1b

Implementer: Codex. Date: 2026-12-19.

Changes made: re-extracted all species, background, and feat descriptions from
srd52-flow.txt; removed page furniture and repaired split words. Explicitly
reassociated Sage and Soldier text because the clean extraction still displaces
those headings. Entry sources now carry kind, label, reference; metadata.js is
the pack license/attribution carrier and validation requires it. Added numerical
darkvision, fixed sizes, ancestry/legacy resistances, lineage speeds and 23 spell
grants with names, future spell IDs, level gates and casting/use metadata.
Existing Human and Elf skill choices cover the species proficiency traits;
these SRD species grant no additional tool or weapon proficiencies.
Added all nine rare languages, standard-language classification and Primordial
dialects. Added explicit duplicate-proficiency house-rule metadata: fixed skill
and tool duplicates get same-kind replacements; selection choices exclude owned
proficiencies, consistent with Q4.

Validation: node --test tests/dnd5e-content.test.js passes. Regression tests
cover description pollution, entry source shape, language counts, structured
mechanics, and removal of the deferred spell-reference exemption. Spot-checked
Human, Sage, Soldier, lineage tables and Boon of Fate against the clean source.
Full npm test left to reviewer as instructed.

Assumptions/deviations: spell grants use deferredUntil: slice3 and targetId
srd:spell:<lowercase-hyphenated-name>. Only those named spell grants bypass target
resolution while incompleteSlices includes spells; removing that marker restores
normal validation. Slice 3 must supply these IDs and resolve spell-list choices.
Feature grant objects use feature: darkvision (range in feet) and
feature: damageResistance (damageType). Casting ability comes from the owning
species choice. High Elf cantrip replacement is recorded as long-rest Wizard
level-0 replacement metadata. These records describe rules, not runtime effects.

Remaining: classes/spell definitions and runtime consumption belong to later
slices/tasks. No route/wizard changes or git writes. Task stays in-progress;
no acceptance claimed.

### Slice 2a (Fighter, Barbarian)

Implementer: Codex. Date: 2026-12-19.

Changes made: added Fighter and Barbarian class records with levels 1–20,
proficiency bonuses, table columns, feature descriptions, core proficiency grants,
skill choices, feat choices, and subclass links. Added Champion and Path of the
Berserker with their SRD feature progressions, including Champion's additional
Fighting Style and Barbarian's Primal Knowledge skill choice. Wired both
collections into the pack and added class/progression/subclass validation.
Legacy hitDie, saves, primary, secondary, minStats and desc values are preserved;
player-wizard-data.js is untouched.

Validation performed / acceptance evidence: passed
`node --test tests/dnd5e-content.test.js tests/dnd5e-wizard-steps.test.js`.
Regression coverage includes exact levels, proficiency bonuses, requested Fighter
features, both skill counts, all printed numeric table columns, subclass levels,
feat categories, legacy compatibility, and invalid deferred mastery choices.
Spot-checked both tables against srd52.txt pp. 28 and 47, and descriptions against
srd52-flow.txt pp. 28–30 and 47–49. Corrected the displaced Fighter ASI heading
and excluded the table-of-contents match for Berserker during extraction.
Full npm test was not run in this slice.

Assumptions and deviations: Weapon Mastery choices express the total selection
at each level (`selectionMode: total`), not additional weapons; they omit
optionIds and use `pendingOptions: weapons`. Validation permits this only for
positive-count mastery choices while weapons remains incomplete. Barbarian's
pool is marked meleeOnly. Core armor/weapon/save grants use null targetId and
literal values because these proficiency categories have no option records;
neither class grants tools. ASI choices use General feats and level 19 uses Epic
Boon feats as directed. Feature descriptions retain replacement/rest rules;
this slice supplies data, not runtime effects or eligibility evaluation.

Documentation updated / unresolved risks: pack revision is slice2a and
incompleteSlices retains classes and spells, adding subclasses and weapons.
Ten classes and their subclasses, weapon options, and spells remain outstanding.
Weapon Mastery choices cannot be presented as selectable weapons until their
option data is supplied. No route/UI changes or git writes in this run.
Task stays in-progress; no acceptance claimed.


### Slice 2 (Monk, Rogue)

Implementer: Codex. Date: 2026-12-19.

Changes made: added `srd/classes/monk.js`, `rogue.js`,
`srd/subclasses/warrior-of-the-open-hand.js`, and `thief.js`; wired both index
files. Added 18 proficiency-gated Expertise options to `srd/options.js`.
Class records preserve legacy fields and include all 20 progression rows,
core proficiencies, skill/tool/language choices, ASIs and Epic Boons.
Updated `srd/metadata.js` revision/source references and annotated
incompleteSlices: eight classes/subclasses, weapons, and spells remain.

Validation / acceptance evidence: initial Monk compatibility and progression
checks passed; `node --test tests/dnd5e-content.test.js tests/dnd5e-wizard-steps.test.js`
passes. Appended regressions cover compatibility, levels/proficiency bonuses,
subclass level 3, all table values (including full column objects and feature
names at levels 1, 4, 10, 20), choice counts and Expertise eligibility metadata.
Compared tables with supplied layout pp. 50/62 and descriptions with supplied
flow pp. 49–52/61–64; repaired displaced Unarmored Defense and Reliable Talent
headings and removed table/page furniture.

Assumptions / ambiguities: table dashes become numeric zero; movement bonuses
are feet, following existing numeric-column conventions. Rogue mastery remains
a total of two at each level, with pendingOptions: weapons and
requiresProficiency: true. Expertise options grant multiplier 2 and require the
referenced skill proficiency; duplicatePolicy excludes existing Expertise.
Monk tool pool contains 17 Artisan’s Tools and 10 Musical Instruments.
Combat-time selections (Open Hand effects, Cunning Strikes, etc.) remain in
feature descriptions rather than permanent build choices, matching the existing
classes. Thief's Use Magic Device permits INT-based scroll casting but grants
no spells, slots, or class spellcasting; its complete rules remain in the feature
text. No named spell grants require deferred references in these subclasses.
Starting equipment remains outside scope.

Unresolved risks: character-dependent eligibility and combat effects require
later runtime consumers; mastery weapon options remain deferred. Full npm test
was not run in this slice. Documentation updated here and in pack metadata.
Task remains in-progress; no acceptance claimed. No spells data entry, route/UI
changes, or git writes.

### Slice 2 (Paladin, Ranger)

Implementer: Codex. Date: 2026-12-19.

Changes made: added `srd/classes/paladin.js`, `ranger.js`,
`srd/subclasses/oath-of-devotion.js`, and `hunter.js`; wired both indexes.
Updated `srd/options.js`, content validator, metadata, and
`tests/dnd5e-content.test.js`. Both classes preserve the legacy basics and have
all 20 table rows, skill/save/armor/weapon proficiencies, mastery, ASI and Epic
Boon choices. Added Ranger Expertise/languages, both Fighting Style alternatives,
Hunter feature choices, and 13 deferred named spell grants.

Validation / acceptance evidence: passed
`node --test tests/dnd5e-content.test.js tests/dnd5e-wizard-steps.test.js`.
Coverage includes levels/proficiency bonuses, legacy fields, subclass level 3,
full columns/features at levels 1/4/10/20, cantrips/prepared/slots at
1/5/11/20, choice counts, spell grants and invalid caster values. Transcribed
all numeric table rows from supplied layout pp. 53/58; feature descriptions
from supplied flow pp. 53–61. Rejoined displaced Abjure Foes text and removed
page/table furniture. Full npm test was not run in this slice.

Assumptions / ambiguities: caster `spellcasting` records ability, list ID, focus,
preparation summary, zero known/book counts and Long Rest slot recovery.
Rows give base cantrips (zero), prepared totals and level-keyed slot totals;
columns repeat printed prepared/slot values. Dashes become zero; absent slot
levels 6–9 mean zero. Blessed/Druidic Warrior grants separately add two cantrips.
Prepared spell choices use total selections. Spell choices retain exact counts,
list IDs and level bounds with `deferredUntil: slice3`, omitting optionIds until
spells exist. Validator permits these only while spells is incomplete; Slice 3
must resolve them. Named grants use the existing slice-1b deferred mechanism;
Hunter’s Mark reserves `srd:spell:hunters-mark` and records scaling free uses.
Always-prepared grants do not consume the class prepared total. Hunter choices
can change on Short or Long Rest; combat-time effect selections stay in text.

Documentation / unresolved risks: metadata revision is slice2c; incompleteSlices
still marks classes, subclasses, weapons and spells (six class/subclass pairs
remain). Selection eligibility and effects require future consumers. Task stays
in-progress; no acceptance claimed. No spell definitions, route/UI changes or
git writes.

### Slice 2 completion (Cleric/Druid fix; Bard, Sorcerer, Warlock, Wizard)

Implementer: Claude (claude-reviewer acting as implementer at Patrick's direction on 2026-12-19, because Codex hit its usage limit mid-run). **This part needs an independent Codex review**, per docs/AI_DEVELOPMENT_SYSTEM.md.

Changes made:
- The Codex Cleric/Druid run had finished both classes but stopped before updating the validator. Druid Wild Shape "known forms" use `pendingOptions: 'beastForms'`. The validator now accepts a table of pending-option markers (`weapons` for mastery, `beastForms` for features), each only while its slice is in `incompleteSlices`. `beasts` was added to that list. Four tests that asserted the old error wording were updated.
- Added Bard, Sorcerer, Warlock and Wizard (levels 1–20) and their SRD subclasses (College of Lore, Draconic Sorcery, Fiend Patron, Evoker), following the Paladin/Cleric class shape.
- Added options: Bard, Sorcerer and Warlock spell lists, 10 Metamagic options, 28 Eldritch Invocations (with level and pact prerequisites and the repeatable flag), and 5 Elemental Affinity damage types.
- Pact Magic extension: Warlock rows carry `pactMagic: {slots, slotLevel}` instead of `spellSlots`, with `spellcasting.type: 'pactMagic'` and `slotRecovery: 'shortRest'`. The validator checks those values. Wizard carries `spellcasting.spellbook {startingSpells: 6, startingSpellLevel: 1, spellsPerLevel: 2}` and a per-level `Spellbook Spells` choice (6 at level 1, then 2).
- Generated with a script from the SRD text. Table values were transcribed by hand from the SRD features tables and cross-checked row by row. Feature descriptions were extracted from a column-split version of the SRD text, with hand-written text for five passages the extraction scrambled (Cutting Words, Dark One's Own Luck, Evocation Savant, Draconic Spells and Fiend Spells intros).
- Metadata: `classes` and `subclasses` are no longer incomplete. `weapons`, `beasts` and `spells` remain.

Validation: full `npm test` passes (220 tests). New tests check all four classes against the SRD tables at levels 1, 4, 10 and 20, plus Metamagic counts, Mystic Arcanum levels, the spellbook, Fiend Spells, option counts, and Pact Magic validation.

Assumptions and deviations:
- Invocations with a cantrip prerequisite use a `proficiency` predicate with a description, because the predicate vocabulary has no "knows a cantrip of this kind" predicate.
- College of Lore Magical Discoveries lists all permitted spell lists in `spellListIds`, and keeps `spellListId` set to the first for validator compatibility.
- Long features (Spellcasting, Pact Magic) are capped at about 2,400 characters of description, as in earlier slices.

Out-of-scope change made at Patrick's direct request (not part of TASK-052): a D&D player guide (`src/systems/dnd5e/content/PLAYER_GUIDE.md`), served by `GET /api/system/content/guide`. The Guide page (`public/guide.html`) now shows the system guide and then the universe guide, whichever exist. An API test was added.

Remaining for TASK-052: slice 3 (spells). Then the task moves to review.

### Slice 3 (spells)

Implementer: openai-coder (Codex). Date: 2026-12-23.

Changes made:
- Added all 339 spell descriptions from SRD 5.2.1 pp. 107–175 in
  `srd/spells.js`, wired into the pack. Counts by spell level 0–9 are
  27, 57, 57, 42, 34, 38, 31, 20, 17, 16. Entries include all CONTRACT-004
  spell fields, stable reserved IDs, source page, empty grants/choices, full
  descriptions and separate `higherLevel` / `cantripUpgrade` text where printed.
  Upgrade text also remains in the complete description.
- Resolved 93 named grants (79 distinct reserved spell IDs) and 211 deferred
  spell choices across species, options, classes and subclasses. Removed every
  `deferredUntil: slice3` and `deferredSpellChoices` marker and both validator
  exemptions. Spell grants must resolve to actual spell entries. Choices have
  explicit eligible `optionIds`; existing list, level and Evocation school
  restrictions apply. Spell Mastery's pools additionally enforce the printed
  action casting-time restriction (SRD p. 79), including Action-or-Ritual spells.
- Added Magic Initiate's previously deferred two-cantrip/one-level-1-spell
  selections: two conditional choices for each of Cleric, Druid and Wizard,
  using existing option prerequisites to bind both choices to the same selected
  list. Background grants retain their fixed Cleric/Wizard list metadata.
- All eight caster spell lists already existed; none needed adding. Each now
  has a real `classId` and `spellIds`. Spells retain CONTRACT-004 `classIds`
  pointing to classes, plus `spellListIds` pointing to those list options.
  Validation checks reciprocal membership, required spell fields, components,
  school, level, typed concentration/ritual flags, and choice eligibility.
- Metadata revision is `5.2.1-slice3`; removed only `spells` from incompleteSlices.
  Added integrity and negative tests, retaining earlier progression tests.
  No route, wizard, UI, Samples, or git-writing operations were performed.

Validation performed / acceptance evidence:
- Passed `node --test tests/dnd5e-content.test.js tests/dnd5e-wizard-steps.test.js`.
  Also ran the content file directly to inspect individual results: 69 tests
  passed. `git diff --check` passed.
- Tests assert the overall/per-level counts, all 79 reserved IDs, all 93 named
  grants, all 217 resolved spell choices (including the six conditional Magic
  Initiate choices), all eight class lists, and rejected malformed spell data.
- Cross-checked all 339 spell bodies against the separately extracted column
  layout for word completeness; differences were only repaired compound words
  and extraction hyphenation. Count also matches 339 casting-time blocks in the
  supplied spell chapter. No description length cap was applied.
- Full `npm test` is left to the reviewer as instructed; this slice does not
  claim that the full wizard/sheet/API suite has passed.

Spot-checks against the supplied SRD (header fields, classes and mechanical text
are regression fixtures):

| Level | Spell | SRD page | Checked details |
| --- | --- | --- | --- |
| 0 | Acid Splash | 107 | Evocation, 60 feet, V/S, 5-foot Sphere, 1d6 and upgrades at 5/11/17 |
| 1 | Alarm | 107 | Ranger/Wizard, 1 minute or Ritual, bell/wire, 8 hours, audible/mental alarm |
| 2 | Aid | 107 | Five class lists, three targets, +5 current/max HP, +5 per higher slot |
| 3 | Fireball | 131 | 150 feet, bat guano/sulfur, 20-foot Sphere, 8d6 and slot scaling |
| 4 | Dimension Door | 123 | Four class lists, 500 feet, V, companion and failed-arrival 4d6 |
| 5 | Greater Restoration | 137 | Five class lists, consumed 100+ GP dust, removable effects |
| 6 | Heal | 139 | Cleric/Druid, 60 feet, 70 HP, conditions, +10 HP per higher slot |
| 7 | Resurrection | 158 | Bard/Cleric, 1 hour, consumed 1,000+ GP diamond, century limit/penalty |
| 8 | Sunburst | 167 | Four class lists, sunstone, 60-foot Sphere, 12d6 Radiant/Blinded |
| 9 | Wish | 175 | Sorcerer/Wizard, V, duplicate level 8 or lower, full alternatives/stress/33% loss |

Additional checks: Guidance concentration/skill choice (138); Shield's complete
Reaction trigger (161); Teleport outcome rows (168); Reincarnate species rows
(158); Find Steed ability table and actions (130–131); Summon Dragon stat block
(166). Tables were checked against `Samples/srd/srd52.txt` and retained with
row/column whitespace, avoiding flow-mode cell reordering.

Assumptions and deviations:
- Source is the supplied 5.2.1 PDF/text only. Flow text was repaired by extracting
  each PDF column separately with pdftotext; page furniture was excluded and
  wrap hyphenation repaired. Table/stat-block entries preserve layout in their
  description strings. Summoned creatures remain inside spell descriptions,
  not selectable Wild Shape beast records.
- `components` is an array of V/S/M; `materialComponents` is the complete printed
  material text (empty string without M), including cost/consumption. Casting
  time/duration keep their printed wording alongside boolean ritual/concentration
  flags. Apostrophes are omitted in stable slugs, preserving Hunter's Mark and
  Dragon's Breath reservations.
- Magic Initiate's option prerequisites describe conditional choices for a
  future runtime consumer, including a background's fixed list. Spellbook
  ownership, selected-list context, replacement rules, and character-dependent
  eligibility still require the build runtime in later tasks. This slice adds
  content and structural validation, not character selection execution.

Unresolved risks / lifecycle decision:
- TASK-052 remains in `tasks/in-progress/`: not all task-wide acceptance evidence
  is available. Full-suite validation and the independently requested review of
  Claude's slice-2 completion remain outstanding.
- Exactly two incomplete slices remain: **weapons**, covering 100 deferred
  Weapon Mastery choices across Fighter, Barbarian, Rogue, Paladin and Ranger;
  and **beasts**, covering 19 Druid Wild Shape known-form choices (levels 2–20).
  Their existing `pendingOptions` exemptions remain. These pools cannot yet
  satisfy the task-wide promise that all choices are resolved/selectable.
  No weapon inventory or additional creature catalog was added in this spells
  assignment. Reviewer and Patrick must decide whether those pools require a
  follow-up implementation before TASK-052 moves to review.
- The remaining class-feature modeling and earlier handoff assumptions still
  need independent review; this slice does not constitute that review or human
  acceptance. Large-scale transcription remains a review risk despite the
  completeness comparison, integrity tests and recorded spot-checks.

Documentation updated: this handoff and the pack revision/source metadata.

### Reviewer check of slice 3

Reviewer: Claude. Date: 2026-12-23. Not the task-wide review.

- Full `npm test` passes: 266 tests, 0 failures.
- Spot-checked Hunter's Mark, Cure Wounds, Magic Missile and Counterspell
  (level, school, casting time, range, components, duration, concentration,
  class lists, opening text): all match SRD 5.2.1.
- Before TASK-052 can go to review, Patrick needs to decide on the two
  remaining incomplete slices (weapons: 100 Weapon Mastery choices; beasts: 19
  Wild Shape known-form choices), and the independent Codex review of Claude's
  slice-2 completion is still owed.
