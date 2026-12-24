# CONTRACT-006: Filling the D&D 5E character sheet

Status: Proposed
Approved by:
Approved date:
Related tasks: TASK-059 (this contract's deliverable); TASK-060 (implements it).
Related ADRs: ADR-008.
Related contracts: CONTRACT-003 (capability profile), CONTRACT-004 (D&D build
choices), CONTRACT-005 (character wizard).

## Purpose

Say, for every field on the two-page sheet in
`Samples/Liminal_Ranger_Woodland_Depth_v1.1.pdf`, where its value comes from,
how it is worked out and how it is written. Then the app can fill the sheet,
on screen and later as a PDF, without guessing.

## Scope

### Included

- All 199 named form fields in the PDF (190 text fields and 9 checkboxes,
  listed below by section) and the printed tables that carry no field.
- Source, calculation and display format for each field.
- Which fields belong to the D&D system and which to the Amber/Liminal
  universe.
- Rules for lists longer than the sheet's rows.
- What fills the class feature box.
- Which values may be typed by hand, and what wins when a stored value and a
  computed one disagree.

### Excluded

- Implementation (TASK-060).
- The top artwork and title, which Patrick will make generic later.
- New campaign rules. Where the Liminal rules behind a page-2 field are not
  written down, this contract records an open question.

## Actors

- **Player:** views their character; edits the values this contract marks as
  hand-entered.
- **DM:** views and edits any character, as today (`canModifyCharacter`).
- **Sheet renderer (TASK-060):** fills the fields from stored data and
  content.

## Inputs

| Source | What it holds |
| --- | --- |
| **Character** | `characters` columns: name, level, species, class_type, subclass, background, languages, experience_points, points_to_next_level, feat_pool, current_shadow_id. |
| **Profile** | The canonical ability profile (CONTRACT-003). Scores are read through the existing D&D projection (`scoreFromPercentile`). |
| **Sheet** | The `system:dnd5e` document's fields (migration 014): armor_class, current_hp, max_hp, temp_hit_points, speed, proficiency_bonus, initiative_bonus, hit_dice_total/current, death saves, heroic_inspiration, skill_*/save_* flags, armor/weapon training flags, tools_proficiency, spellcasting_ability, spell slot totals and expended counts, class_features, species_traits, currency. Its arrays: spells, feats, weapons, gear, powers. Its `build` record (CONTRACT-004). |
| **Content** | The campaign's D&D content pack (TASK-052): classes and level-1 progression, weapons and mastery properties, spells, feats. |
| **Universe** | The `universe:amber` document and the Amber tables: shadows, attribute_claims, claim_point_pools, claim_history, character_progress, campaign_sessions. |
| **Computed** | Values worked out at render time and never stored, as listed below. |
| **Free text** | Typed by the player or DM and stored as text. |

## Required behavior

### Format rules

These apply everywhere unless a field says otherwise.

- **F1, signed numbers:** modifiers, saves, skills, initiative, attack bonuses
  and proficiency are written with a sign: `+2`, `-1`, `+0`.
- **F2, ability modifier:** `floor((score − 10) / 2)`.
- **F3, training:** a skill is blank (untrained), `1x` (proficient) or `2x`
  (Expertise), from the sheet's `skill_*` value 0, 1 or 2.
- **F4, damage:** `<dice><sign><modifier> <type initial>`, for example
  `1d8+2 P`. The initials are P (Piercing), S (Slashing) and B (Bludgeoning);
  any other type is written in full. A zero modifier is left off (`1d6 P`).
- **F5, slots:** `<total> total / used: <expended>`. The expended count is left
  blank when it is zero, so the line can be marked by hand on a printed sheet.
- **F6, empty values:** a missing value is blank, never `null`, `undefined` or
  `0` standing in for "unknown".

### Page 1: D&D play (system)

#### Header

| Field | Source | Rule |
| --- | --- | --- |
| `character_name_1` | Character name | As stored. |
| `character_level` | Character class_type, subclass and level | `<Class> <level>`, with the subclass in brackets once chosen, for example `Ranger 1` or `Fighter (Champion) 3`. The PDF has no class field, so the class goes here (open question Q1). |
| `character_species` | Character species | As stored. |
| `character_background` | Character background | As stored. |

#### Attributes (`STR`, `DEX`, `CON`, `INT`, `WIS`, `CHA`)

| Field | Source | Rule |
| --- | --- | --- |
| `<STAT>_score` | Profile | The D&D score from the profile projection. |
| `<STAT>_modifier` | Computed | F2, written F1. |
| `<STAT>_save` | Computed | Modifier + proficiency bonus × `save_<stat>` (0 or 1), written F1. |

#### Skills (18 skills)

Each skill has `skill_<Name>` and `training_<Name>`, with spaces written as
underscores (`skill_Animal_Handling`, `skill_Sleight_of_Hand`). The printed STAT
column (DEX, WIS and so on) is fixed text.

| Field | Source | Rule |
| --- | --- | --- |
| `skill_<Name>` | Computed | Its ability modifier + proficiency bonus × the skill's value (0, 1 or 2), written F1. |
| `training_<Name>` | Sheet `skill_*` | F3. |

#### Combat and health

| Field | Source | Rule |
| --- | --- | --- |
| `ac` | Sheet armor_class | Hand-entered (O1). AC is not computed, because the app does not yet know what armor is worn (Q2). |
| `init` | Computed | DEX modifier + sheet initiative_bonus, written F1. |
| `speed_ft` | Sheet speed | Number of feet, set from the species at creation (CONTRACT-004). |
| `prof` | Computed | `2 + floor((level − 1) / 4)`, written F1. See R3 for the stored proficiency_bonus. |
| `passive_perception` | Computed | 10 + the Perception skill total. |
| `max_hp` | Sheet max_hp | Set at creation and level-up (CONTRACT-004). Hand-editable by the DM (O1). |
| `current_hp` | Sheet current_hp | Hand-entered during play. |
| `temp_hp` | Sheet temp_hit_points | Hand-entered; blank when 0. |
| `hit_dice` | Sheet hit_dice_total | As stored (`1d10`). The app also shows hit_dice_current when it differs. |
| `checkbox_68` | Sheet heroic_inspiration | Inspiration: checked when 1. |
| `checkbox_69`, `checkbox_71`, `checkbox_73` | Sheet death_save_successes | Successes, left to right: the first N are checked. |
| `checkbox_70`, `checkbox_72`, `checkbox_74` | Sheet death_save_failures | Failures, left to right: the first N are checked. |

The checkbox meanings come from their positions on the page. The top row sits
under "Success" and the bottom row under "Failure".

#### Conditions and ongoing effects

`condition_<row>_<column>`: 2 rows; columns 0 = condition, 1 = effect,
2 = interval or end. These are hand-entered and are not stored today (Q3).

#### Weapons and attacks

`weapon_<n>_name`, `weapon_<n>_hit`, `weapon_<n>_dmg`, `weapon_<n>_mastery`
for n = 0, 1, 2, from the sheet's `weapons` rows in `sort_order`.

A weapon row **matches content** when its name equals a content weapon's name,
ignoring case, spaces and hyphens (so "Short Sword" matches "Shortsword").
Once TASK-060 stores a weapon's content ID, the ID is used instead of the name.

| Field | Matched weapon | Unmatched weapon |
| --- | --- | --- |
| `name` | The row's name. | The row's name. |
| `hit` | Ability modifier + proficiency bonus if proficient, written F1. The ability is STR for melee and DEX for ranged; a Finesse weapon uses the higher of the two. The character is proficient if the build or the sheet's training flags cover the weapon's category, including limited proficiencies such as "Martial weapons that have the Light property". | The stored attack_bonus, written F1. |
| `dmg` | The content damage dice + the same ability modifier, written F4. | The stored damage_type text. |
| `mastery` | The content mastery property, but only if the build's `masteries` include this weapon; otherwise blank. | Blank. |

If a matched weapon has a non-zero stored attack_bonus that differs from the
computed one, the stored value is shown with a "manual" marker (O2).

`ammo___special_arrows`: hand-entered text (Q4).

#### Class feature box

The box on the right of page 1 shows the class's signature level-1 feature.
Its printed text on the sample (Hunter's Mark) is artwork, not a field, so
TASK-060 draws this box itself. `field_notes` is a hand-entered text field
under it.

| Class | Box shows | Uses from content (level-1 column) |
| --- | --- | --- |
| Barbarian | Rage | `rages` (2), rage damage `rageDamage` (+2) |
| Bard | Bardic Inspiration | `bardicDie` (d6); uses equal to the CHA modifier |
| Cleric | Divine Order: the chosen option | none at level 1 |
| Druid | Primal Order: the chosen option | none at level 1 |
| Fighter | Second Wind | `secondWind` (2) |
| Monk | Martial Arts | `martialArts` die (1d6) |
| Paladin | Lay On Hands | pool of 5 × level HP |
| Ranger | Hunter's Mark (from Favored Enemy) | `favoredEnemy` free casts (2) |
| Rogue | Sneak Attack | `sneakAttack` (1d6) |
| Sorcerer | Innate Sorcery | 2 uses per Long Rest |
| Warlock | Eldritch Invocations: the chosen ones | `eldritchInvocations` (1) |
| Wizard | Arcane Recovery | once per day |

The box text is a short summary of the feature's content description. At
higher levels the uses come from the matching level's progression columns.
This table is a proposal (Q5).

#### Spellcasting and combat-ready powers

| Field | Source | Rule |
| --- | --- | --- |
| `spell_ability` | Sheet spellcasting_ability | The abbreviation (`WIS`). Blank for a character with no class spellcasting (CONTRACT-004: feats and species never set it). |
| `save_dc` | Computed | 8 + proficiency bonus + spellcasting modifier. Blank when `spell_ability` is blank. |
| `spell_attack` | Computed | Proficiency bonus + spellcasting modifier, written F1. Blank when `spell_ability` is blank. |
| `level_1_slots` | Sheet spell_slots_1_total and _expended | F5. Blank when the total is 0. A Warlock's Pact Magic slot is shown here too (TASK-055). |
| `hunter_mark_spell` | The class's always-prepared feature spell | `<Spell> (always)`, for example `Hunter's Mark (always)`. In general this row holds the first always-prepared spell from the class group (TASK-055); it is blank when there is none. |
| `hunter_mark_free_1`, `hunter_mark_free_2` | Free casts used | One box per free cast the feature gives at this level (2 for Hunter's Mark at level 1). Checked boxes are casts used since the last Long Rest (Q6: not stored today). |
| `spell_<n>_name`, `spell_<n>_effect` (n = 0–2) | Sheet `spells` rows | Names: cantrips first, then prepared spells by level, then name. Unprepared spellbook spells and the always-prepared row above are left out. Effect: `<casting time> / <range> / <Conc. if concentration> / <summary>`, with the summary taken from content when the row has a content ID, otherwise from the row's notes. |

#### Extraordinary actions (universe)

| Field | Source | Rule |
| --- | --- | --- |
| `feat_points_available` | Character feat_pool | Number. |

The action table (Known 0 / Automatic, and so on) is printed text from the
Liminal rules. It is universe content, not D&D.

### Page 2: Birthright, progression, claims and supplies

| Field | Owner | Source | Rule |
| --- | --- | --- | --- |
| `character_name_2` | System | Character name | Same as `character_name_1`. |
| `blood_purity` | Universe | Amber blood_purity | As stored (`Pure`, `Half`, `None`). |
| `pattern` | Universe | Amber pattern_imprint, pattern_type, pattern_mastery_level | `<pattern_type>` and `mastery <n>` when imprinted (for example `Pattern, mastery 1`), otherwise `None`. |
| `logrus` | Universe | Amber logrus_imprint, logrus_mastery_level | `Logrus, mastery <n>` when imprinted, otherwise `None`. |
| `argent_refrain` | Universe | None today | Q7. |
| `trump_artist` | Universe | Amber trump_artist, trump_mastery_level | `Yes, mastery <n>` or `No`. |
| `origin_shadow` | Universe | Amber shadow_origin_id → shadows.name | Name. |
| `current_shadow` | Universe | Character current_shadow_id → shadows.name | Name. |
| `imprint_mastery___broken_status` | Universe | Amber broken_imprint and mastery levels | `Broken` when broken_imprint is 1, otherwise the highest imprint mastery, for example `Pattern mastery 1`. |
| `current_balance` | Universe | Amber order_chaos_value | The number on the 0 (Chaos) to 100 (Order) track. The printed track is artwork; TASK-060 marks the value on it on screen. |
| `level_points_(xp)` | Universe | Character experience_points | Number. |
| `next_level_target` | Universe | Character points_to_next_level | Number (Q8). |
| `session_balance_change` | Universe | The latest character_progress row's order_chaos_shift | F1. |
| `feature_<n>_name`, `feature_<n>_effect` (n = 0–4) | Universe and system | Amber traits, then Amber flaws, then the sheet's `powers` rows | Name from content or the power's name. Effect: effect, trigger and uses, for example `Once per session`. In a D&D campaign with no universe, only `powers` rows fill this section. |
| `d&d_feats___origin_feat` | System | Sheet `feats` rows | `<Feat> (<source>)` joined with `; `, for example `Magic Initiate (Sage); Alert (Human (Versatile))`. |
| `available`, `invested` | Universe | claim_point_pools available_points and spent_points | Numbers. |
| `claim_<n>_name`, `claim_<n>_points` (n = 0–3) | Universe | attribute_claims, by points_spent, highest first | Attribute name and points. |
| `item_<n>_name`, `item_<n>_qty`, `item_<n>_type` (n = 0–9) | System | Sheet `gear` rows | Name, quantity, then type with notes (`Armor; equipped`, or the description). |
| `copper`, `silver`, `gold`, `platinum` | System | Sheet currency | Numbers, blank when 0. Electrum has no field (Q9). |
| `languages` | System | Character languages | As stored. |
| `tools___other_proficiencies` | System | Sheet tools_proficiency, armor and weapon training | Tools, then `Armor: Light, Medium, Shields`, then `Weapons: Simple, Martial` (plus any limited proficiency), joined with `; `. |
| `ledger_<row>_<column>` (3 rows, 7 columns) | Universe | character_progress with its campaign_sessions row, newest first | 0 session number; 1 `Solo` or `Group` from is_solo_session; 2 experience_gained; 3 feats_earned; 4 feats spent (Q10); 5 that session's claim change, the sum of claim_history.points_change for the session; 6 order_chaos_shift. Numbers in 2–6 are written F1. |

### Rules

- **R1, system and universe:** a D&D campaign with no universe shows page 1
  without "Extraordinary actions". Its page 2 shows the header, feats, gear,
  currency, languages, tools, and traits and powers with only `powers` rows.
  The universe-owned fields above appear only when the campaign's universe
  provides that data; the Amber universe provides all of them.
- **R2, longer lists:** on screen, every list shows all its rows: weapons,
  spells, conditions, traits, claims, gear and the session ledger. On a filled
  PDF, the sheet's rows take the first entries in the order given above, and
  the rest go on a continuation page that repeats the section heading. Nothing
  is dropped. The PDF itself is not in TASK-060 (TASK-060, "To decide before
  approval").
- **R3, computed values win:** modifiers, saves, skill totals, initiative,
  passive Perception, proficiency bonus, spell save DC and spell attack are
  always computed and cannot be typed (CONTRACT-004: derived values are never
  authoritative). The stored proficiency_bonus is a legacy projection. If it
  disagrees with the level, the level's value is shown.
- **R4, spell slots:** `level_1_slots` covers level 1 only. On screen, every
  level with a total above 0 gets its own line in the same format. A PDF
  continuation page lists levels 2–9 (R2).
- **R5, read-only views:** the read-only "View As" card shows the same values
  and formats; it just cannot edit.

### Hand-entered values

- **O1:** players and the DM can type current HP, temp HP, hit dice current,
  death saves, inspiration, conditions, ammo, field notes and free casts used.
  The DM can also type AC, max HP and speed. Players can type those three too,
  as now, unless Patrick decides otherwise (Q11).
- **O2:** a weapon's stored attack bonus is a hand-entered override. It wins
  over the computed value and is marked "manual" so it is not mistaken for
  the rules value.
- **O3:** everything else on the sheet comes from the build, content or
  universe data. It is changed by editing that data (for example the level-up
  flow, TASK-056), not by typing on the sheet.

## Postconditions and invariants

- Filling the sheet never writes data. Showing the sheet changes nothing.
- The same character gives the same field values in the editable view, the
  read-only view and a filled PDF.
- No D&D field reads universe data, so the sheet works with no universe.

## Failure behavior

- Missing content, such as a weapon or spell that is not in the pack: use the
  stored row as written (the "unmatched" rules) and never fail the sheet.
- Missing universe data: leave its fields blank (F6).
- Missing score in the profile: blank, not 10.

## Validation requirements

TASK-060 must reproduce the Shorven sample's filled values exactly. I checked
each against the rules above:

| Field | Sample | Rule check |
| --- | --- | --- |
| STR / DEX / CON / INT / WIS / CHA scores | 8 / 15 / 14 / 10 / 17 / 12 | Stored. |
| Modifiers | -1 / +2 / +2 / +0 / +3 / +1 | F2. ✓ |
| Saves | STR +1, DEX +4, others equal the modifier | Ranger saves STR and DEX: -1+2, +2+2. ✓ |
| Perception, Survival, Insight, Medicine, Animal Handling | +5, `1x` | WIS +3 + 2. ✓ |
| Stealth `1x` / Investigation `1x` | +4 / +2 | DEX +2 + 2 / INT +0 + 2. ✓ |
| Untrained skills | the ability modifier | ✓ |
| AC | 12 | Hand-entered; it equals 10 + DEX, i.e. no armor (Q2). |
| Initiative / speed / proficiency | +2 / 30 / +2 | ✓ |
| Passive Perception | 15 | 10 + 5. ✓ |
| Max HP / hit dice | 12 / 1d10 | d10 + CON 2. ✓ |
| Longbow / Short Sword / Dagger hit | +4 each | DEX +2 + proficiency 2 (ranged; Finesse; Finesse). ✓ |
| Damage | 1d8+2 P, 1d6+2 P, 1d4+2 P | F4. ✓ |
| Mastery | Slow, Vex, Nick | The properties are right, but see disagreement D1. |
| Spell ability / DC / attack | WIS / 13 / +5 | 8+2+3, 2+3. ✓ |
| Level 1 slots | `2 total / used:` | F5. ✓ |
| `hunter_mark_spell` | `Hunter's Mark (always)` | ✓, with 2 free-cast boxes. ✓ |

Disagreements between the sample and the rules, for Patrick:

- **D1:** the sample shows mastery on three weapons, but a level-1 Ranger
  masters two (SRD Ranger table; TASK-054 enforces it). By rule, one of the
  three mastery fields would be blank.
- **D2:** the sample has no prepared spells, but a level-1 Ranger prepares two
  besides Hunter's Mark.
- **D3:** the trained skills (Animal Handling, Insight, Investigation,
  Medicine, Perception, Stealth, Survival) can't be made from any SRD
  background with the Ranger's list. Medicine is on neither, and no SRD
  background gives a pair from this set. Shorven may have a campaign
  background or hand-set skills; the sample's level, species and background
  fields are blank.
- **D4:** the sample writes "Short Sword"; the SRD name is "Shortsword". The
  matching rule accepts both.

## Open questions

- **Q1:** The PDF has no class field. Is `<Class> <level>` in the LEVEL field
  right, or should the generic top section add a class field?
- **Q2:** AC stays hand-entered for now. Should a later task compute it from
  worn armor and shields (that needs armor content and an "equipped" link)?
- **Q3:** Conditions and ongoing effects are not stored for characters today.
  Store them as a list in the D&D sheet document? That is a new stored field
  (a y bump), or they stay blank on the sheet until decided.
- **Q4:** Ammo and special arrows: free text in the sheet document (new stored
  field), or a summary of gear rows whose type is ammunition?
- **Q5:** Is the class feature table above the right choice per class, or
  should the box show something else (for example a feature the player
  picks)?
- **Q6:** Free casts used (and other per-rest uses) aren't stored today. Store
  a per-feature "used" count in the sheet document (new stored field)?
- **Q7:** The sheet has an ARGENT REFRAIN field, but the Amber data has no
  Argent Refrain imprint. What is stored for it, and who sets it? Until then
  it stays blank.
- **Q8:** Is "next level target" the stored points_to_next_level (default 10),
  or worked out from a Liminal level-point table? Nothing updates it today.
- **Q9:** Electrum has no field on the PDF. On screen it's shown with the
  others; on a filled PDF should it be left off, or noted beside gold?
- **Q10:** Feats spent (FEAT −) has no stored source. Is it recorded somewhere
  (feat_log has only earned feats), or should the column be blank until a
  spending record exists?
- **Q11:** May players edit AC, max HP and speed on their own sheet, or only
  the DM?
- **Q12:** In a plain D&D campaign, is XP shown at all? Today the level-points
  section is universe-only (R1).
- **D1 to D4:** confirm how to treat the four disagreements with the sample.
