# CONTRACT-006: Filling the D&D 5E character sheet

Status: Approved
Approved by: Patrick
Approved date: 2026-12-23
Amended: 2026-12-24 by TASK-061 (computed AC; see "Armor class"). The amendment is accepted with that task. Amended: 2026-12-24 by TASK-065 (stored conditions; see "Conditions and ongoing effects"). Amended: 2026-12-24 by TASK-068 (short imprint names in the imprint mastery field). Amended: 2026-12-29 by TASK-069 (current shadow comes from the campaign link).
Related tasks: TASK-059 (this contract's deliverable); TASK-060 (implements it); TASK-061 (computed AC); TASK-065 (stored conditions); TASK-068 (short imprint names); TASK-069 (current shadow source).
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
| **Character** | `characters` columns: name, level, species, class_type, subclass, background, languages, experience_points, points_to_next_level, feat_pool. |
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
| `character_class` (new; not on the sample PDF) | Character class_type and subclass | `<Class>`, with the subclass in brackets once chosen, for example `Ranger` or `Fighter (Champion)`. The sample's artist wrote the class into the header art, so the sample PDF has no field for it; the app's sheet adds a Class field in the header (decision Q1). On the sample PDF the class is not written. |
| `character_level` | Character level | The level number, for example `1`. |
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
| `ac` | Computed | See "Armor class" below. A hand-entered AC wins and is written with a "manual" marker (O2). |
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

#### Armor class

Added by TASK-061 (decision Q2). Rules are from the SRD, "Armor" (p. 92) and
"Calculating AC".

- **Equipped gear.** Only `gear` rows marked equipped (`is_equipped`) count. A
  row matches content armor by name, ignoring case, spaces, punctuation, a
  `+N`, and a final "armor" ("Leather" and "+1 Leather Armor" both match
  Leather Armor).
- **Base AC.** Exactly one applies, the best the character qualifies for:

  | Situation | Base AC |
  | --- | --- |
  | Light armor | Armor's AC + DEX modifier |
  | Medium armor | Armor's AC + DEX modifier, at most +2 |
  | Heavy armor | Armor's AC; DEX is ignored, bonus or penalty |
  | No armor | 10 + DEX modifier |
  | No armor, Barbarian (Unarmored Defense) | 10 + DEX + CON; a shield is allowed |
  | No armor or shield, Monk (Unarmored Defense) | 10 + DEX + WIS |
  | No armor, Sorcerer with Draconic Sorcery (Draconic Resilience) | 10 + DEX + CHA; a shield is allowed |

- **Shield.** +2, only with shield training. An untrained character gets
  nothing from it but is still wielding it.
- **Defense** (Fighting Style feat): +1 while wearing Light, Medium or Heavy
  armor.
- **Stored bonus.** A gear row's `ac_bonus` (a whole number, stored with the
  row) is added while the item is equipped, whatever the item is. Armor and
  shields with no `ac_bonus` use a `+N` in their name.
- **One at a time.** If several suits of armor or several shields are equipped,
  only the best of each counts, with a note.
- **Notes, not calculations.** The sheet states, but does not apply: missing
  armor training, a Strength score below the armor's requirement (speed 10 feet
  lower), and Disadvantage on Stealth. An equipped row of type Armor that
  matches no content and has no bonus is named as not counted.
- **Typed AC.** `armor_class` holds it and `armor_class_manual` records that it
  was typed. Clearing it returns to the computed AC. For characters saved
  before the flag existed, any stored AC other than 10 (the old default)
  counts as typed. A typed AC equal to the computed one is not marked.
- Spells that set AC (Mage Armor, Shield) are not applied; type the AC.

#### Conditions and ongoing effects

`condition_<row>_<column>`: 2 rows; columns 0 = condition, 1 = effect,
2 = interval or end. They are filled from the sheet's `conditions` rows in the
order they were added. Longer lists follow R2.

| Stored value | Rule |
| --- | --- |
| `condition_id` | The content ID of an SRD condition, or blank for the user's own. |
| `name` | For an SRD condition, the content name, set by the server. Otherwise the user's text, required. |
| `effect` | Free text, optional. |
| `until` | Free text, optional, for example `Save ends (CON 13)` or `Long Rest`. |
| `level` | Exhaustion only: a whole number from 1 to 6. Blank for everything else. |

| Field | Rule |
| --- | --- |
| Column 0 | The name; Exhaustion adds its level, for example `Exhaustion 2`. |
| Column 1 | The stored `effect`; if it is blank, the content summary of the condition; if there is none, blank. |
| Column 2 | The stored `until`. |

- Anyone who can edit the character can add, edit and remove rows (O1).
- The same condition may appear more than once, since separate sources can end
  at different times. Exhaustion may appear only once; its level changes instead.
- Conditions are shown, never applied: no other field changes because of one.
- The encounter tracker's combatant conditions are separate and are not synced.
- If the content for a stored `condition_id` is missing, the stored row is
  shown as written.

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

`ammo___special_arrows`: a summary of the sheet's `gear` rows whose type is
ammunition, as `<name> × <quantity>` joined with `; `, blank when there are
none (decision Q4).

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
Claude chose this table (decision Q5). A later task has a human review the
choice per class and decide whether to keep it.

#### Spellcasting and combat-ready powers

| Field | Source | Rule |
| --- | --- | --- |
| `spell_ability` | Sheet spellcasting_ability | The abbreviation (`WIS`). Blank for a character with no class spellcasting (CONTRACT-004: feats and species never set it). |
| `save_dc` | Computed | 8 + proficiency bonus + spellcasting modifier. Blank when `spell_ability` is blank. |
| `spell_attack` | Computed | Proficiency bonus + spellcasting modifier, written F1. Blank when `spell_ability` is blank. |
| `level_1_slots` | Sheet spell_slots_1_total and _expended | F5. Blank when the total is 0. A Warlock's Pact Magic slot is shown here too (TASK-055). |
| `hunter_mark_spell` | The class's always-prepared feature spell | `<Spell> (always)`, for example `Hunter's Mark (always)`. In general this row holds the first always-prepared spell from the class group (TASK-055); it is blank when there is none. |
| `hunter_mark_free_1`, `hunter_mark_free_2` | Free casts used | One box per free cast the feature gives at this level (2 for Hunter's Mark at level 1). Uses are not stored for now (decision Q6), so the boxes are blank on a filled sheet and are ticked by hand at the table. |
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
| `argent_refrain` | Universe | None | Blank; ignored for now (decision Q7). |
| `trump_artist` | Universe | Amber trump_artist, trump_mastery_level | `Yes, mastery <n>` or `No`. |
| `origin_shadow` | Universe | Amber shadow_origin_id → shadows.name | Name. |
| `current_shadow` | Universe | Campaign link `campaign_characters.current_shadow_id` → shadows.name (TASK-069) | Name. |
| `imprint_mastery___broken_status` | Universe | Amber broken_imprint and mastery levels | `Broken` when broken_imprint is 1, otherwise the highest imprint mastery, by its short name: `Pattern mastery 1`, `Dream mastery 1` (the Argent Refrain) or `Logrus mastery 1`. An imprint with no type stays `Pattern mastery <n>`. |
| `current_balance` | Universe | Amber order_chaos_value | The number on the 0 (Chaos) to 100 (Order) track. The printed track is artwork; TASK-060 marks the value on it on screen. |
| `level_points_(xp)` | Universe | Character experience_points | Number. |
| `next_level_target` | Universe | Character points_to_next_level | Number, as stored. How the target is worked out is decided later (decision Q8). |
| `session_balance_change` | Universe | The latest character_progress row's order_chaos_shift | F1. |
| `feature_<n>_name`, `feature_<n>_effect` (n = 0–4) | Universe and system | Amber traits, then Amber flaws, then the sheet's `powers` rows | Name from content or the power's name. Effect: effect, trigger and uses, for example `Once per session`. In a D&D campaign with no universe, only `powers` rows fill this section. |
| `d&d_feats___origin_feat` | System | Sheet `feats` rows | `<Feat> (<source>)` joined with `; `, for example `Magic Initiate (Sage); Alert (Human (Versatile))`. |
| `available`, `invested` | Universe | claim_point_pools available_points and spent_points | Numbers. |
| `claim_<n>_name`, `claim_<n>_points` (n = 0–3) | Universe | attribute_claims, by points_spent, highest first | Attribute name and points. |
| `item_<n>_name`, `item_<n>_qty`, `item_<n>_type` (n = 0–9) | System | Sheet `gear` rows | Name, quantity, then type with notes (`Armor; equipped`, or the description). |
| `copper`, `silver`, `gold`, `platinum` | System | Sheet currency | Numbers, blank when 0. Electrum has no field on the PDF and is left off it; the on-screen sheet shows it with the others (decision Q9). |
| `languages` | System | Character languages | As stored. |
| `tools___other_proficiencies` | System | Sheet tools_proficiency, armor and weapon training | Tools, then `Armor: Light, Medium, Shields`, then `Weapons: Simple, Martial` (plus any limited proficiency), joined with `; `. |
| `ledger_<row>_<column>` (3 rows, 7 columns) | Universe | character_progress with its campaign_sessions row, newest first | 0 session number; 1 `Solo` or `Group` from is_solo_session; 2 experience_gained; 3 feats_earned; 4 feats spent, hand-entered by the player per ledger row (decision Q10; see O1); 5 that session's claim change, the sum of claim_history.points_change for the session; 6 order_chaos_shift. Numbers in 2–6 are written F1. |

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
  The DM and players can both type AC, max HP and speed (decision Q11).
  Players also type the feats spent on each ledger row (decision Q10); it is
  stored with the sheet as a hand-entered value keyed by the progress row.
- **O2:** a weapon's stored attack bonus and a typed AC are hand-entered
  overrides. Each wins over the computed value and is marked "manual" so it is
  not mistaken for the rules value.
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
| AC | 12 | 10 + DEX 2, no armor. ✓ |
| Initiative / speed / proficiency | +2 / 30 / +2 | ✓ |
| Passive Perception | 15 | 10 + 5. ✓ |
| Max HP / hit dice | 12 / 1d10 | d10 + CON 2. ✓ |
| Longbow / Short Sword / Dagger hit | +4 each | DEX +2 + proficiency 2 (ranged; Finesse; Finesse). ✓ |
| Damage | 1d8+2 P, 1d6+2 P, 1d4+2 P | F4. ✓ |
| Mastery | Slow, Vex, Nick | The properties are right; by rule only two are filled and the third mastery field is blank (decision D1). |
| Spell ability / DC / attack | WIS / 13 / +5 | 8+2+3, 2+3. ✓ |
| Level 1 slots | `2 total / used:` | F5. ✓ |
| `hunter_mark_spell` | `Hunter's Mark (always)` | ✓, with 2 free-cast boxes. ✓ |

Disagreements between the sample and the rules, decided under Decisions:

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

## Decisions

Patrick answered the open questions on 2026-12-23 when approving this
contract.

- **D1:** a level-1 Ranger masters two weapons; the third mastery field is
  blank. That is fine.
- **D2:** follow the rules. The SRD (Ranger, "Prepared Spells of Level 1+")
  has a level-1 Ranger prepare two level-1 spells besides Hunter's Mark, so
  the sheet shows them; the sample's empty spell rows are not followed.
- **D3:** the campaign allowed adding any skill. A later task works out how
  the builder offers that.
- **D4:** "Short Sword" and "Shortsword" are both accepted.
- **Q1:** the sheet gets a new Class field in the header; LEVEL holds the
  level number only.
- **Q2:** AC stays hand-entered. Computing it from worn armor and shields is a
  later task. (Done by TASK-061; see "Armor class".)
- **Q3:** conditions stay blank until a later task, which needs more planning,
  decides how they are stored. (Done by TASK-065; see "Conditions and ongoing effects".)
- **Q4:** ammo comes from gear rows whose type is ammunition.
- **Q5:** Claude decides the class feature table (as above); a later task has
  a human review it.
- **Q6:** per-rest uses are not stored for now.
- **Q7:** Argent Refrain is ignored for now.
- **Q8:** the next level target is the stored value; how it is worked out is
  decided later.
- **Q9:** electrum is left off the PDF.
- **Q10:** feats spent is typed by the player on each ledger row.
- **Q11:** players can edit AC, max HP and speed as well as the DM.
- **Q12:** whether a plain D&D campaign shows XP is revisited later; R1
  stands until then.
