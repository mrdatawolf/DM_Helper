# TASK-059: Rules for filling the D&D 5E character sheet (contract)

Owner role: Contract Designer
Assigned agent: Claude
Proposed by: Claude with Patrick
Proposed date: 2026-12-23
Approved by: Patrick
Approved date: 2026-12-23
Related contracts: Creates CONTRACT-006. Reads CONTRACT-003 (capability profile) and CONTRACT-004 (D&D build choices).
Related ADRs: ADR-008
Dependencies: None to write the contract. TASK-060 depends on this task.

## Desired outcome

An approved `docs/contracts/CONTRACT-006-dnd5e-character-sheet.md` that says,
for every field on the new sheet, where its value comes from and how it is
written. With it, the app can fill the sheet (on screen, and as a PDF if
TASK-060 includes that) without anyone guessing.

## Context

`Samples/Liminal_Ranger_Woodland_Depth_v1.1.pdf` is a two-page fillable PDF,
filled in for Shorven of Shelvar. Patrick wants it to become the basis for
how the app shows a D&D 5E character. Its form fields have stable names, for
example `STR_score`, `STR_modifier`, `STR_save`, `skill_Animal_Handling`,
`training_Animal_Handling`, `ac`, `init`, `speed_ft`, `prof`,
`passive_perception`, `max_hp`, `hit_dice`, `weapon_0_name`, `weapon_0_hit`,
`weapon_0_dmg`, `weapon_0_mastery`, `spell_ability`, `save_dc`,
`spell_attack`, `level_1_slots`, `character_name_1`, `character_name_2`.

The sheet has two parts:

- **Page 1, D&D play:** character, level, species, background; the six
  attributes (score, modifier, save); 18 skills with roll and training (blank,
  1x, 2x); combat and health (AC, initiative, speed, proficiency, passive
  Perception, HP, temp HP, hit dice, inspiration, death saves); conditions;
  three weapons with hit, damage and mastery; ammo; a class feature box
  (Hunter's Mark on this sample); spellcasting (ability, save DC, spell attack,
  slots, spells/powers, free casts); and "Extraordinary actions" with feat
  points and the Liminal action table.
- **Page 2, Liminal and Amber campaign data:** blood purity, Pattern, Logrus,
  Argent Refrain, Trump Artist; origin and current shadow; imprint
  mastery/broken status; the Chaos–Order balance track (0–100), level points
  (XP) and next level target; traits, flaws and powers; D&D feats and origin
  feat; claims and mastery; gear; currency; languages; tools; session
  advancement log.

Patrick has said the top section (the Ranger artwork and title) will be made
generic later. The current D&D sheet code is in `public/js/dnd-full-sheet.js`,
`public/js/dnd-readonly-sheet.js` and `public/js/dnd-computed-character.js`.

## Scope

### Included

- A complete field list for both pages, read from the PDF's form fields.
- For each field: its source (stored character data, the CONTRACT-004 build,
  SRD content from TASK-052, a computed value, universe data, or free text the
  player types), the calculation if computed, and the display format. Examples
  of format rules: signed modifiers (`+2`, `-1`, `+0`); training as blank, `1x`
  or `2x`; damage as `1d8+2 P`; slots as `2 total / used:`.
- Which fields are D&D system fields and which belong to the Amber/Liminal
  universe, so the sheet still works for a D&D campaign with no universe.
- Rules for variable-length sections: more than three weapons, many spells,
  many traits or gear items (overflow, extra rows or a second sheet).
- What fills the class feature box for each class (Hunter's Mark for Ranger)
  or how it is chosen.
- Which values a player may override by hand, and what wins if a stored value
  disagrees with a computed one.
- An open-questions section for anything that needs Patrick's call.

### Excluded

- Any implementation (TASK-060).
- Making the top artwork generic (Patrick will do that later).
- New campaign rules. Where the Liminal rules on page 2 are not yet written
  down, the contract records the gap as an open question.

## Plan

1. Enumerate every form field in the PDF, both pages.
2. Map each field to its source, using CONTRACT-003, CONTRACT-004, the TASK-052
   content pack and the Amber universe data.
3. Write the format, overflow, override and system/universe rules.
4. List open questions and bring them to Patrick.

## Acceptance criteria

- [x] Every form field in the PDF is in the contract, with a source and format.
- [x] Each computed field has its formula, checked against the filled Shorven
  sample (for example WIS 17 gives +3, Perception +5 with proficiency +2,
  passive Perception 15).
- [x] System and universe fields are clearly separated.
- [ ] Patrick approves the contract.

## Validation requirements

- Check the contract against the Shorven sample values field by field.
- Review by Patrick.

## Risks and assumptions

- Some page 2 fields (balance track, claims, feat points) depend on Liminal
  campaign rules that may not be written down yet. Those become open
  questions, not invented rules.
- The Shorven sample is treated as correct unless checking it against the
  rules shows otherwise; any disagreement goes to Patrick.

## Blocker

None.

## Implementation handoff

Drafted `docs/contracts/CONTRACT-006-dnd5e-character-sheet.md` (Status: Proposed).

- I read the field list from the PDF's own form objects: 199 named fields (190 text, 9 checkboxes). I also used the printed text and the field positions. The positions show that `checkbox_68` is Inspiration, 69/71/73 are death-save successes and 70/72/74 are failures.
- Each field is mapped to stored character, sheet, content or universe data, or marked as computed or hand-entered, with format rules F1–F6, rules R1–R5 and hand-entry rules O1–O3.
- The computed fields are checked against the Shorven sample. They all match, except four disagreements listed as D1–D4: three masteries where the Ranger gets two, no prepared spells, skills no SRD background explains, and "Short Sword".
- Open questions Q1–Q12 need Patrick's answers. Several (conditions, ammo, free casts used, Argent Refrain) would need a new stored field.

