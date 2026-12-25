# CONTRACT-004: D&D 2024 build choices

Status: Approved
Approved by: Patrick
Approved date: 2026-12-19
Amended: 2026-12-24, Patrick approved skill adjustments (TASK-066)
Related tasks: TASK-051; TASK-052 through TASK-056; TASK-066
Related decisions: ADR-008 (Accepted), ADR-005, ADR-006
Related contracts: CONTRACT-005 (supersedes CONTRACT-002, retired 2026-12-23), CONTRACT-003

## Purpose

Define a content-driven, server-validated level-1 build and reusable advancement
flow. Patrick resolved Q1–Q8 on 2026-12-19; see "Human decisions and SRD
verification" below. Where those decisions differ from a candidate policy in
the body of this contract, the decisions section governs.

### Repository baseline and evidence

- `src/systems/dnd5e/content/player-wizard-data.js` contains only STAT_KEYS,
  STAT_FULL and twelve class summaries (hitDie, saves, primary, secondary,
  minStats, desc). It does not establish SRD coverage or progression rules.
- `public/js/systems/dnd5e/wizard-steps.js` collects identity at 10, scores at
  30, class/level at 50. Species is free text; class minimums are suggestions.
- `public/js/universes/amber/wizard-steps.js` contributes shadow 15,
  attributes 20, flaws 40, advisory 49 attached to class-selection, Trump 60.
  Its private draft contains no-imprint bonus and penalty-shift choices that
  `collect` does not serialize. Thus persisted imprint fields alone cannot
  reconstruct every Amber score modifier.
- `public/js/player/player-wizard-host.js` shallow-merges plain collect objects,
  supports shouldSkip, and folds advisories into their target page.
- `src/routes/characters/index.js` POST creates the profile, campaign link,
  claim pool and extension documents transactionally, but passes only HP to
  system.sheet.createDocument. PUT splits recognized scalar fields; neither
  route validates builds against content.
- `src/systems/dnd5e/index.js` creates schema_version 1 with sheet, gear,
  powers, spells, feats, weapons. Migration 014 defines the sheet fields.
  There is no background, size, language, mastery or build-history field there.
- `public/js/dnd-computed-character.js` derives modifiers, saves, skills,
  initiative, passive perception and spell DC/attack from projected abilities
  and stored proficiency inputs. It reads proficiency_bonus rather than deriving
  it from level. `capability-projection.js` owns profile conversion and edits.
- `src/routes/characters/spells.js` and `feats.js` establish the existing array
  row shapes; these manual CRUD endpoints do not validate rules eligibility.

## Scope

### Included

Content interfaces, creation transport and persistence, generic choices,
background/universe stacking, level advancement, legacy compatibility, failures
and review examples for TASK-052–056.

### Excluded

Code changes here; equipment acquisition; point buy and rolls for initial
scores; multiclassing; level-down/undo; deciding when a level is earned;
runtime content authoring. HP rolling is separately unresolved in Q3.

## Actors

Player or authorized DM; campaign-selected system and optional universe;
browser wizard host; server build validator; canonical capability service;
Patrick as rules/policy approver. Reuse campaign membership, character linkage
and canModifyCharacter checks for advancement, subject to Q7.

## Inputs and outputs

### Proposed content shape (Q1)

A versioned pack is `{id, revision, rulesEdition: '2024', source,
classes, subclasses, species, backgrounds, feats, spells, options}`. Collections
contain entries with unique stable namespaced IDs, name, description, source,
grants and choices. Source is `{kind: 'srd'|'custom', label, reference,
license, attribution}`; SRD references identify the verified section/page,
custom references identify the authoring plugin. No entry silently overrides
another ID. Labels are display text, never lookup identity.

| Category | Required category data |
| --- | --- |
| Class | Preserve hitDie, saves, primary, secondary, minStats and desc compatibility; progression keyed by integer levels 1–20; subclassLevel; permitted subclass IDs; proficiency and spellcasting tables. |
| Subclass | classId; progression by class level; grants and choices. |
| Species | size options, speed, traits, grants and choices; no background-style ability increase. |
| Background | three eligible abilities; increase patterns `[2,1]` and `[1,1,1]`; two skill grants; tool grant; Origin feat ID; nested choices. |
| Feat | category (Origin, General, Fighting Style, Epic Boon where verified), prerequisites, repeatability, grants and choices. |
| Spell | level, school, castingTime, range, components, materialComponents, duration, concentration, ritual, classIds, description. |
| Option | typed stable ID for skills, tools, languages, mastery weapons, feature options or sizes; any eligibility and grants. Mastery references do not award equipment. |

Each progression row explicitly states new grants/choices, replacement
allowances, proficiency bonus, hit dice, slot totals and spell counts where
applicable. Spellcasting data separates cantrips, known/book entries and
prepared selections, eligible lists, casting ability and grant-specific uses.
Absent progression is missing content, not an empty level. Empty arrays or zero
counts explicitly mean no grant. Prerequisites use typed predicates (level,
class, ability minimum, proficiency, feat or option ID), combined by all/any;
unknown predicates fail content validation, never evaluate as true. No browser
code strings are executed from content.

Grants are `{id, kind, targetId, value}` with kinds for skill, save, armor,
weapon, tool, language, expertise, mastery, feature, feat, spell, size, speed,
ability increase and spellcasting. Choice selections resolve to these same
grants. Unknown kinds block the entry until supported. Feature text alone
must not imply an implemented numerical effect.

Universe manifests may contribute a proposed optional
`content.dnd5eBuild` pack, assembled with the base pack only for the active
campaign. Missing contribution means an empty pack. The system consumes the
same schema without branching on `amber`. Server and browser receive the same
resolved IDs and revision; server independently resolves the campaign pack.
TASK-052 must preserve existing class consumers or update them as its task
allows. Actual SRD text and attribution must be verified there, not invented here.

### Proposed build request (Q1, Q2)

A system step returns `{dnd5e_build: completeCurrentBuild}` as a plain collect
object, replacing that nested object in full because the host shallow-merges.
The object is `{version:1, contentRevision, classId, backgroundId, speciesId,
baseScores, backgroundIncreases, selections}`. Scores use the six STAT_KEYS;
selections maps stable choice-instance IDs to distinct option-ID arrays.
Choice-instance IDs include grant source and level so repeated choices cannot
collide. Universe-owned modifier inputs use a separate validated universe
payload; abilityScoreModifiers remains transient preview state.

POST /api/characters carries this object alongside existing identity/universe
fields. No client-supplied skill flags, HP, feats, spell rows or final score
claims are authoritative for a build. Conflicting derived fields are rejected
rather than allowing merge order to decide. Server resolves selections, computes
grants and scores, then creates all records in the existing transaction.

## Preconditions

Campaign system is dnd5e; actor has existing creation/edit permission; content
revision and all required references resolve; approved decisions below have
been encoded in content/validation. Every standard-array value
15,14,13,12,10,8 is assigned exactly once. Class minStats remain advisory as
in current code, unless verified content defines a separate prerequisite.

## Required behavior

### Composition and abilities (candidate order, Q2)

Keep identity at 10 (name/backstory only), Amber 15/20, then class-selection 21,
background 22, species 23, abilities 30, Amber flaws 40, class options 50,
spells 55, Amber Trump 60, host review last. Thus class/background/species/
abilities follow ADR-008 while universe attributes precede score calculation.
Background and species collect nested non-spell choices; languages belong to
species/origin selection as their verified grant sources require. Class options
resolve after background grants; all spell choices, including feat spells, go
to 55. Skip spells only if there are no spell choices from any source.

The existing advisory at 49 follows its relativeTo target, not its numeric
position. Moving class-selection to 21 would render it before assigned scores.
Q2 proposes retargeting it to class options 50 and allowing Back to change
class. This is an explicit behavior change, not something current code does.

Compute each score from base + background increase + universe modifier, once.
Background increases use distinct eligible abilities; species adds no increase
under ADR-008. Show each component separately. Q2 determines caps and server
transport of Amber's otherwise private modifier choices. No silent clipping.
Final representable scores use profileFromScores at creation and editPercentile
on advancement, preserving CONTRACT-003's sole canonical profile and richer
aggregate differences. Historical base assignments are audit inputs only.

Changing an upstream choice invalidates dependent selections and refreshes
review, totals and eligibility. Never retain grants from the previous class,
background or species. Back navigation cannot apply a modifier twice.

### Generic choices and duplicates (Q4)

After normal choices, apply [Skill adjustments (house rule)](#skill-adjustments-house-rule).

A choice is `{id, label, kind, count, optionIds, prerequisites,
duplicatePolicy, replacementPoolIds}`. Count is an exact nonnegative integer;
resolved content supplies any level-dependent count. Select exactly N distinct
eligible IDs. Expertise requires an existing eligible proficiency and upgrades
its multiplier to 2; duplicate proficiency does not itself grant Expertise.
Mastery, Fighting Style, skills, tools, languages, cantrips and spells use the
same selection mechanism, with source-specific eligibility.

Candidate policy: apply fixed background/species grants before class skill
choices, exclude already-owned skills from class choices, and union repeated
fixed proficiency grants without stacking. A replacement is offered only when
verified content explicitly supplies a replacement pool. Never invent a free
skill or feat for a duplicate. Q4 must resolve unsatisfiable duplicate cases.
For repeatable feats validate each instance's prerequisites and distinctness
constraints. Spell grants retain source identity when the same spell is granted
by multiple sources with different abilities or uses.

### Skill adjustments (house rule)

The class, background, species and feats suggest a character's skills. The player
or DM may then adjust them freely, under a **house rule** labelled as such in the
UI.

- The build envelope may carry `skillAdjustments: {add: [], remove: []}`, two
  lists of skill option IDs. It is optional; a missing value means no adjustments,
  so builds stored before this change stay valid.
- The normal choices are made first, unchanged. The adjustments then apply to the
  level-1 result: `remove` takes away proficiency, whatever granted it, and `add`
  gives it. There is no limit on either.
- An added skill the character already has, or a removed one they do not have,
  has no effect and is not an error. The same skill in both lists, a repeated ID,
  or an ID that is not a skill is rejected with status 400.
- Added skills count as proficiencies for later choices, such as Expertise and
  prerequisites. A removed skill cannot take Expertise.
- Adjustments never create, remove or refill another choice. In particular,
  dropping a skill does not offer a replacement, and adding one does not make a
  class choice unavailable.
- The build record stores the adjustments, and level-up replays them.
  Provenance for an added skill is "Adjusted by hand".
- The review page lists the final skills and says which were added or dropped.

### Persistence mapping

All following new structured properties are proposals under Q1/Q5; they do not
exist in today's schema. Extend the system document with a versioned `build`
object containing selection IDs, revision, grant provenance, background ID,
size, languages, mastery selections, spell-grant metadata and optional history.
Do not add those objects to scalar sheet.fields merely to bypass filtering.

| Resolved result | Destination |
| --- | --- |
| Class/species display names, level, identity | Existing characters fields; stable IDs retained in build. |
| Six final abilities | Canonical profile via existing D&D projection API. |
| Skills / Expertise | sheet.skill_* = 0/1/2; saves sheet.save_* = 0/1. |
| Armor/weapon categories | sheet.armor_light/medium/heavy/shields and weapons_simple/martial flags; specific exceptions retained as structured grants and displayed. |
| Tools | sheet.tools_proficiency readable summary; IDs/provenance in build. |
| Features/species traits | sheet.class_features and species_traits readable summaries; structured grant records in build. |
| Feats | document.feats rows using feat_name, feat_description, source, acquired_at_level and server IDs; sheet.feats summary synchronized for existing consumers. |
| Spells/book | document.spells rows using spell_name, spell_level, casting_time, range, concentration, ritual, components, material_components, is_prepared, notes and server IDs. build metadata distinguishes book, known, prepared and grant-specific ability/uses. |
| Casting | sheet.spellcasting_ability for class casting; spell_slots_1…9_total from content; expended initially zero. Multiple casting sources require per-grant display, never overwrite class ability. |
| Speed / HP / hit dice | sheet.speed, max_hp/current_hp, hit_dice_total/current; proficiency_bonus refreshed from progression content. |

Do not create gear, powers or weapon inventory from a mastery choice. Preserve
unrelated arrays and manual additions during advancement. Derived modifiers,
skill/save bonuses, initiative, passive perception and spell DC/attack are never
stored as authoritative build results, even where legacy sheet columns exist.
Proficiency_bonus and slot totals are maintained projections of validated
progression; the current computed module still requires proficiency_bonus.

### Advancement (Q3, Q5, Q6, Q7)

Proposed command: POST /api/characters/:id/level-up with
`{version:1, expectedLevel, expectedRevision, contentRevision, selections,
hpChoice}`. Advance exactly one level, at most 20, in the existing class.
Re-read sheet and profile in a transaction; reject stale state before writes.
Return the hydrated character and new revision. Permission checks match
existing campaign linkage and canModifyCharacter; no new global DM privilege.

Apply that level's class and selected subclass progression, demand subclass
selection at content.subclassLevel, validate prerequisites for the offered
ability increase/feat alternatives, and apply nested choices. Ability changes
mutate the canonical profile. New spells, preparation, book additions and
replacements obey explicit per-level counts and lists; a replacement identifies
both removed grant and added spell. No unlimited spell swaps. Preserve unrelated
spell rows and spent resources unless an approved rule changes them.

Candidate HP method pending Q3: level 1 = hitDie + CON modifier; later levels
use fixed floor(hitDie/2)+1 plus CON modifier, minimum gain 1. CON modifier
changes adjust earlier levels by modifier difference times prior level. Preserve
current damage by adding the max-HP delta to current_hp; do not silently rest
or reset slots. Q3 must verify these rules and decide current/remaining hit dice.

Creation initially commits a complete level-1 character. Until TASK-056 the
level field is fixed at 1. Later, target level N launches N−1 uses of this same
flow. Each completed level is saved; cancellation/failure leaves the last
completed level visible, with a resume action (candidate Q6). Never label an
unfinished character as level N.

Candidate history (Q5): build.history stores level, class/subclass IDs, content
revision, selections, HP method/result, grant additions/removals and actor/time.
Record creation as level 1; never fabricate history for old levels or replay
historical abilities over the canonical profile. Current sheet/profile remain
the advancement baseline; history provides provenance, not competing truth.

Legacy characters load unchanged without build metadata. Q5 proposes a one-time
confirmation of class mapping, existing subclass where relevant and spell/book
classification when needed to validate the next level. Keep stored grants and
scores; do not reapply a background, species or earlier-level benefits. Missing
information blocks only advancement with an actionable explanation. Existing
manual edits remain supported; they must not silently regenerate a build.

### Worked examples (rules assumptions, not verified SRD fixtures)

**Human Wizard, Sage, no universe.** Repository Wizard has d6 and INT/WIS saves.
Assume TASK-052 verifies Human, Sage, Sage's eligibility for INT +2/WIS +1,
Arcana/History and its tool/Origin feat, plus Human's nested skill/feat choices.
Assign STR 8, DEX 14, CON 13, INT 15, WIS 12, CHA 10. Proposed results:
8/14/13/17/13/10; canonical profile created from those scores; INT/WIS saves 1;
Arcana/History 1; choose remaining class skills from the verified eligible pool
excluding those two. Resolve Sage and Human feats separately, including all
nested spell choices. Under candidate HP policy HP is 7, hit dice 1d6.
With proficiency 2, INT modifier 3 gives class spell DC 13 and attack +5 at
render time. Select the content-defined number of book spells, then prepared
spells from that book; unprepared book entries remain persisted. Exact feat,
tool, spell names/counts and Human benefits are deliberately pending Q8 rather
than falsely asserted from the current class-summary data.

**Same build with Amber.** Choose order/chaos 50, blood purity None, no imprint,
and the no-imprint +1 INT option. Actual Amber calculation grants STR +1 from
blood purity and INT +1 from no imprint. Candidate additive scores become
9/14/13/18/13/10, with the same CON and HP. INT modifier 4 yields class DC 14
and attack +6. INT+WIS=31 meets current Trump eligibility threshold 30;
no-universe build has no Trump step. This demonstrates why the private
no-imprint selection must reach a server universe validator, not merely trust
an abilityScoreModifiers object. No custom content is required for this pairing.

**Fighter 1→4.** Start CON 14, STR 15, level 1, d10 (verified class summary),
STR/CON saves and verified level-1 grants. Under candidate fixed HP policy:
12 HP at 1, 20 at 2, 28 at 3, 36 at 4 with unchanged CON. At each step apply
that row's features/choices. Assume the task's subclass-at-3 requirement is
verified in TASK-052: at 3 choose the sole available subclass explicitly if
only one exists. At 4 choose the content-offered ability improvement or eligible
feat. Candidate +2 STR gives STR 17, unchanged HP; a feat applies only its
verified grants. Alternative +2 CON gives CON 16 and HP 40 after retroactive
adjustment. These numbers depend on Q3; subclass/features/feat names are not
invented. Building directly to target 4 must yield the same persisted grants
and profile as these three advances with identical selections.

## Postconditions and invariants

A successful build is complete for its committed level, contains no unresolved
mandatory choice, and has one canonical capability profile. Every generated
grant traces to resolved content and a selection or automatic source. Universe
state stays universe-owned; no universe is a supported configuration. Failed
validation changes no character, resource, profile or history record. Repeated
submission of an already-applied expected level/revision cannot grant twice.

## Failure behavior

Use existing JSON `{error: message}` compatibility, optionally adding
`code` and `choiceId`. Invalid selection: 400, “Choose exactly N distinct
options for LABEL.” Ineligible option: “OPTION is not available for LABEL.”
Duplicate: “Already granted by SOURCE; choose another option.” Missing
required selection: “Complete LABEL before continuing.” No eligible options:
“Content cannot satisfy LABEL; ask the DM to review the content pack.”

Unknown client IDs/revision fail without substituting another entry. A broken
server pack is a configuration error, surfaced as such rather than blaming the
player. Stale character state returns 409 and requires reload/review; existing
authentication, 403 and 404 behavior is retained. A sole SRD subclass is shown
with its source and confirmed, with no fictitious alternatives. Zero required
subclasses blocks advancement. An absent universe/custom pack simply uses SRD
content. A previously stored missing content ID remains readable by its stored
label; dependent advancement blocks until resolved, never erases old data.

## Interfaces

Keep native browser step modules and server CommonJS manifests. Existing
content wizard endpoints may expose the resolved pack alongside compatibility
data. Server validation belongs to the selected system, with universe-owned
modifier validation delegated to that plugin.

The proposed dnd5e_build transport exceeds CONTRACT-002's allowlisted scalar
submission contract; collect's plain-object return itself need not change.
Q1 requires human approval of how CONTRACT-002 is superseded/retired under
`docs/contracts/README.md` before implementation. This document does not retire
or modify it. TASK-053 owns the new creation path; TASK-054 adds class grants;
TASK-055 spell persistence; TASK-056 advancement/history. Partial rollout must
not advertise a complete build until all mandatory grants are supported.

## UX expectations

Show source labels, automatic grants, remaining choice counts, disabled-option
reasons and score components. Review lists resolved names and effects rather
than raw payload bookkeeping. Validation identifies the choice needing repair
and preserves other valid inputs. Legacy sheets remain usable. Spell UI must
separate book/prepared and feat/class sources. Level-up previews the delta,
including HP and canonical ability changes, before save.

## Validation requirements

TASK-052: verify every category against SRD 5.2, attribution, references,
progression completeness, predicates and satisfiable choice counts.
TASK-053: route rollback, forged grants, invalid IDs/revisions, standard array,
background patterns, Amber stacking/private input validation, no-universe and
no-custom cases; back-navigation invalidation and profile round trips.
TASK-054: each class's saves/proficiencies/options, duplicate skills, Expertise,
mastery without inventory and exact level-1 HP.
TASK-055: counts/lists, feat-only casters, book/prepared distinction, multiple
casting sources and rejection of forged spell rows.
TASK-056: representative levels for every class, subclass/feat prerequisites,
CON changes, stale/repeated requests, cancellation, legacy onboarding and
manual-data preservation. Compare target-level creation against sequential
advancement. Follow-up tasks require their specified npm test and manual checks.
This documentation task requires internal consistency review, not runtime tests;
Patrick must approve content assumptions and policy decisions.

## Human decisions and SRD verification (2026-12-19)

Patrick's answers to Q1–Q8 are recorded below. The SRD facts were checked against
the published SRD 5.2.1 PDF (https://www.dndbeyond.com/srd). Page numbers are
the SRD's own.

1. **Q1, approved.** The content schema, universe contribution, `dnd5e_build`
   envelope, document `build` metadata and revision protocol are approved. The
   pack stays deliberately D&D-5e-specific. Future converters to other systems
   are planned: they will read the canonical capability profile (ADR-006 /
   CONTRACT-003) plus this pack's stable IDs and grant provenance. Content and
   build records must therefore keep stable, namespaced IDs and never key on
   display labels. CONTRACT-002 is to be **retired and superseded** under
   `docs/contracts/README.md` by a new contract (CONTRACT-005) that admits the
   structured `dnd5e_build` submission. CONTRACT-005 must be approved before
   TASK-053 begins. TASK-052 does not depend on it.
2. **Q2, approved, with caps defined.** Step orders 21/22/23 and moving the
   Amber advisory's target to class options (50) are approved. *Reviewer addition:*
   the class cards' own minimum-score warnings (`classGateStatus`) also need
   scores, so they move with the advisory to class options (or are shown at
   abilities 30), and are not shown on the class card at 21. **Caps:** each D&D
   increase obeys its SRD cap when it is applied. Background increases and
   Ability Score Improvement/General feats cannot raise a score above 20, and
   Epic Boons cannot raise one above 30 (SRD pp. 19, 83, 87–88). This is
   evaluated on the D&D score, meaning base plus D&D increases. Amber (universe)
   modifiers are added afterward and **may take the final score above 20**,
   bounded only by CONTRACT-003's representable 1–30 range. A universe modifier
   is never clipped to the D&D cap.
3. **Q3, candidate fixed HP approved.** Level 1 is the full hit die + CON
   modifier. Each later level gains the fixed value + CON modifier, with a
   minimum of 1. A CON modifier change adjusts max HP by 1 per level attained.
   All three rules are verified (SRD p. 23: Fixed Hit Points by Class, Barbarian
   7, Fighter/Paladin/Ranger 6, Bard/Cleric/Druid/Monk/Rogue/Warlock 5,
   Sorcerer/Wizard 4, which equals hitDie/2+1). Rolled HP is not offered. A max-HP
   increase is added to current_hp as well. A level-up adds one die to both
   hit_dice_total and hit_dice_current. It never triggers a rest.
4. **Q4, house rule (the SRD has no rule).** SRD 5.2.1 contains no rule for
   gaining a skill or tool proficiency you already have. Patrick's decision
   therefore stands as a **house rule**, and it must be labeled that way in
   content and UI. When a fixed grant (for example from background or species)
   duplicates a proficiency the character already has, the player picks a
   replacement of the same kind: any skill for a skill, any tool for a tool.
   Class skill choices exclude skills already owned. Feats follow the SRD
   "Repeatable" rule: a feat can be taken only once unless it says otherwise.
   Magic Initiate is repeatable with a different spell list each time (SRD p. 87).
5. **Q5, approved.** Record `build.history` and grant provenance as proposed.
   Legacy characters answer a one-time confirmation before their first level-up.
   Size, languages, Weapon Mastery and multiple casting sources get the proposed
   metadata and display support.
6. **Q6, approved.** Each completed level is saved, and the build is resumable.
7. **Q7, owner or DM, honor system.** Reuse existing `canModifyCharacter`
   permission. A player may level their own character without DM approval. No
   "level available" gate is added.
8. **Q8, verified for the worked examples.** The remaining category-wide
   verification moves to TASK-052, which is to work from the SRD 5.2.1 PDF.
   - The SRD version is **5.2.1**, the current release. ADR-008's "SRD 5.2" means
     this release.
   - Attribution statement, verbatim (SRD p. 1). It must appear exactly, and with
     no other Wizards attribution: "This work includes material from the System
     Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC,
     available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under
     the Creative Commons Attribution 4.0 International License, available at
     https://creativecommons.org/licenses/by/4.0/legalcode."
   - Species: Dragonborn, Dwarf, Elf, Gnome, Goliath, Halfling, Human, Orc,
     Tiefling. Backgrounds: Acolyte, Criminal, Sage, Soldier. There is one
     subclass per class (for example Champion, Evoker, Life Domain, Thief), and
     every class gains its subclass at **level 3**.
   - Human: Medium or Small (chosen); Speed 30; Resourceful; Skillful (one skill
     of choice); Versatile (one Origin feat of choice, Skilled recommended).
   - Sage: ability scores CON/INT/WIS; Magic Initiate (Wizard); Arcana and
     History; Calligrapher's Supplies. The worked example's INT +2 / WIS +1 is
     therefore valid.
   - Wizard level 1: saves INT/WIS; choose 2 skills from Arcana, History,
     Insight, Investigation, Medicine, Nature, Religion; 3 cantrips; 4 prepared
     spells; spellbook starts with six level-1 Wizard spells; two level-1 slots.
     In the Human Sage example, the class skill choice is therefore 2 from
     Insight, Investigation, Medicine, Nature, Religion. Human's Skillful
     proficiency and Versatile Origin feat are separate choices.
   - Fighter levels 1–4: L1 Fighting Style, Second Wind, Weapon Mastery (3);
     L2 Action Surge, Tactical Mind; L3 subclass (Champion is the sole SRD
     option); L4 Ability Score Improvement, Weapon Mastery 4. The example's HP
     of 12/20/28/36 is correct.
   - Ability Score Improvement: +2 to one score or +1 to two, max 20, repeatable,
     Level 4+. Epic Boons raise a score to a maximum of 30.

## Open questions

All resolved by the decisions above. The original questions are kept for the
record.

1. **Q1 — interface/storage approval:** approve the proposed content schema,
   universe contribution, build envelope/document metadata and revision protocol?
   Should CONTRACT-002 be retired and replaced to admit the structured command?
   No retirement or new plugin hook is implemented here.
2. **Q2 — Amber/order/caps:** approve orders 21/22/23 and retargeting advice to
   class options? Which score caps apply before/after Amber additions, including
   later feat increases? Approve explicit universe payload for no-imprint bonus
   and penalty-shift justification and server recomputation; current serialized
   Amber fields are insufficient. CONTRACT-003's representable 1–30 range is
   not itself a D&D rules cap.
3. **Q3 — HP/resources:** fixed gains or rolled HP, who controls rolls, minimum
   HP/gain, retroactive CON changes, current HP and remaining hit-dice policy?
   Candidate formulas above are assumptions requiring SRD verification and
   Patrick's product choice, not established current behavior.
4. **Q4 — duplicates:** verify SRD replacement rules for fixed duplicate skills,
   tools, languages, feats and spells. Approve explicit replacement pools and
   behavior when no legal replacement exists; do not silently invent one.
5. **Q5 — history/legacy:** record proposed history and grant provenance? Approve
   legacy confirmation and treatment of manual edits versus generated summaries;
   decide how users identify legacy subclasses and Wizard book/prepared spells
   without rebuilding past levels. Approve metadata/display support for size,
   languages, mastery and multiple casting sources missing from today's fields.
6. **Q6 — high-level creation:** approve saving each intermediate level and
   resume behavior, or require an all-or-nothing staged build instead?
7. **Q7 — advancement permission:** reuse owner/authorized DM edit permission,
   or require DM approval before a player applies an earned level? The flow
   must not infer that a character has earned a level from XP or Amber points.
8. **Q8 — offline verification:** no SRD document was supplied or fetched.
   ADR-008 specifies 2024/SRD 5.2 but current data does not verify Human/Sage
   coverage, specific traits/feats/tools, background ability lists, languages,
   spell counts/preparation/book rules, replacements, subclass progression or
   feat caps. The examples explicitly assume these where indicated. TASK-052
   must verify them and report discrepancies before they become test fixtures;
   Patrick must resolve any mismatch with the desired examples. TASK-055's
   assertion about all casters' preparation is not independently verified here.
