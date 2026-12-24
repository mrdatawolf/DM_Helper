# TASK-056: Level-up flow and creation above level 1

Owner role: Implementer
Assigned agent: Claude (taking over implementation from Codex at Patrick's request)
Proposed by: Claude with Patrick
Proposed date: 2026-12-19
Approved by: Patrick
Approved date: 2026-12-19
Related contracts: CONTRACT-004
Related ADRs: ADR-008
Dependencies: TASK-054, TASK-055

## Desired outcome

A player (or the DM) can level a D&D character up one level at a time, making that level's choices. A new character can be built above level 1 by creating it at level 1 and applying level-ups to the target level.

## Context

ADR-008 makes one level-up path serve both play-time advancement and higher-level creation. The 2024 per-level choices include hit points, subclass at the class's subclass level, ability score improvement or a feat at improvement levels, new class features and their options, and spell additions or changes for casters.

## Scope

### Included

- A level-up flow, reachable from the character sheet (player and DM views, per CONTRACT-004's permissions).
- Per-level choices: hit points (method per CONTRACT-004), subclass, ability score improvement or feat, class feature options, spells.
- An "advance to level N" path following character creation.
- Recording build/level history if CONTRACT-004 requires it.
- Behavior for existing characters with no recorded choices, per CONTRACT-004.
- Tests for each SRD class's level-up choices at representative levels (1→2, 2→3 subclass, 3→4 ability score improvement or feat, and the first new spell level).

### Excluded

- Multiclassing, unless CONTRACT-004 brings it in scope.
- Level-down or undo, unless CONTRACT-004 brings it in scope.
- The Amber house-rule point-based leveling ("rule changes for Amber"). This flow applies the rules once a level is granted, and does not decide when one is earned.

## Plan

Implement per CONTRACT-004.

## Acceptance criteria

- [x] Each SRD class levels from 1 to 20 with the correct grants and choices.
- [x] Creating a character at level N produces the same result as creating it at level 1 and leveling it N−1 times with the same choices.
- [x] Existing characters can be leveled as CONTRACT-004 specifies.
- [x] `npm test` passes.

## Validation requirements

Per-class level-up tests; full `npm test`; manual browser walk-through leveling a Fighter from 1 to 4 and a Wizard from 1 to 5.

## Risks and assumptions

This is the largest task in the set. If CONTRACT-004 shows it is too big to review as one change, split it (for example subclass and ability score improvement or feat first, spells second) before approval.

## Blocker

None.

## Implementation handoff

Implemented by Claude, 2026-12-23. Not yet independently reviewed: a Codex
review is owed, since Claude wrote it.

### What changed
- **Evaluator** (`public/js/dnd5e-build-rules.js`): a build may carry
  `levels: [{ selections }]`, one entry per level after the first; the target
  level is 1 + its length (at most 20). Each level's grants, choices,
  subclass rows, spells and slots apply in order. "Total" choices (such as
  Weapon Mastery counts) ask only for the difference. Ability increases from
  a feat become a choice whose picks may repeat an ability (+2 to one score),
  checked against the feat's pattern and the 20 cap. Errors carry their level.
  The result adds `level`, `levels`, `subclassId`/`subclassName`, fixed-HP
  `maxHp`, `hitDice`, and proficiency bonus and slots for the final level.
- **Seed mode:** a build with `seed` (level, subclass, scores, proficiencies,
  feats, spells taken from an existing sheet) starts at the seed's level, for
  characters made before builds were recorded (CONTRACT-004 Q5).
- **Server** (`src/systems/dnd5e/level-up.js`, `src/routes/characters/level-up.js`):
  - `GET /api/characters/:id/level-up` returns the level and the stored build,
    or `legacy: true` with a suggested class and subclass.
  - `POST /api/characters/:id/level-up/confirm` records a legacy character's
    class and subclass once and changes nothing on its sheet.
  - `POST /api/characters/:id/level-up` takes
    `{ version, expectedLevel, contentRevision, selections }`. It replays the
    build to the current and next level and applies only the difference: HP
    (max and current), one hit die, proficiency bonus, armor and weapon
    training (only ever added), tools, new class features, feats, slots, spell
    rows, ability scores, subclass and languages. Hand edits elsewhere survive.
    A wrong level or content revision gets 409; a failure writes nothing.
  - Owner or DM only (honor system, CONTRACT-004 Q7).
- **Pack:** `GET /api/system/content/build-pack?levels=all` adds every level's
  progression, subclasses and the subclass level. It is about 1.1 MB, so only
  the level-up panel loads it; the wizard still gets the level-1 pack.
- **Content fix:** Cleric, Druid, Paladin and Ranger had no level-3 subclass
  choice. I added one to each (content revision `5.2.1-task056`), with a test
  that every class offers its subclass. This is a gap in TASK-052's content.
- **Browser** (`public/js/systems/dnd5e/level-up-panel.js`): shows the next
  level's choices (ability increases as two dropdowns), a preview of HP,
  proficiency, subclass, score, feature, spell and slot changes, then
  "Level up again". Opened from:
  - a **Level Up** button on the player's D&D sheet;
  - a **Level Up** button on the DM's character cards (D&D campaigns only);
  - **Save & Level Up →** at the end of the creation wizard (the "advance to
    level N" path).
- **Docs:** ARCHITECTURE.md and the D&D player guide.

### Decisions for review
1. **No optional swaps yet.** On gaining a level the SRD lets you swap one
   known cantrip, spell, invocation or Weapon Mastery choice. The panel only
   adds; swaps are left to hand-editing the sheet. A follow-up task could add
   them.
2. **Legacy characters' masteries are unknown**, since older sheets don't
   record them; a Fighter seeded at level 3 is asked only for masteries beyond
   the count the class already had.
3. **HP on level-up** raises both max and current HP by the gain.
4. **The level-up response** is the hydrated character, so the panel and
   sheet show the new values without another request.

### Validation
- `npm test`: 375 passing.
- `tests/dnd5e-level-up-classes.test.js`: every SRD class from 1 to 20
  through the evaluator, checking 1→2 (hit die, HP), the subclass at 3, a feat
  at 4, proficiency +3 at 5 and +6 at 20, fixed HP at 20, and the first new
  spell level (level-2 slots at 3 for full casters, at 5 for Paladin and
  Ranger; new Warlock spells at 3).
- `tests/level-up-api.test.js`: a Wizard levelled 1→5 equals the same build
  replayed to 5; a Fighter 1→4 (Champion, masteries, +2 STR, hand edits kept);
  request checks; ability-increase patterns and the cap; legacy confirm;
  permissions; and the browser panel in jsdom against the real server, taking
  a Fighter 1→4 and confirming an older Wizard.
- **Not done:** the manual browser walk-through (Fighter 1→4, Wizard 1→5).
  No browser is available here.
