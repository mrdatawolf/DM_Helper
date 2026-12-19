# ADR-008: D&D 5e uses the 2024 rules, SRD 5.2 content, and a level-1-plus-level-up build model

Status: Accepted
Date: 2026-12-19
Decision owners: Patrick
Related tasks and contracts: TASK-051 (build-choices contract, to become CONTRACT-004); TASK-052 through TASK-056.

## Context

The `dnd5e` system's character wizard (`public/js/systems/dnd5e/wizard-steps.js`) currently captures only name, free-text species, backstory, a standard-array ability assignment, a class, and a level from 1 to 20. Its content (`src/systems/dnd5e/content/player-wizard-data.js`) holds only class names, hit dice, saving throws, and suggested minimum stats. The player is never asked to choose skills, proficiencies, class options, feats, or spells, and choosing a level above 1 grants nothing.

The create route (`src/routes/characters/index.js`) also passes only `max_hp` and `current_hp` into the D&D sheet document, so even class saving throws already present in content never reach the sheet. The sheet document itself (`DND5E_CHARACTER_COLUMNS`, plus the `spells`, `feats`, and related arrays) can already store the results of a full build.

To fully build out character creation, three durable choices are needed: which edition's rules the build follows, where rules content comes from, and how characters above level 1 are built.

## Decision

1. **Rules edition: D&D 2024 (5.5e).** Character creation follows the 2024 rules: class, background, species, and ability scores. The background grants the ability score increases (+2/+1 or +1/+1/+1 among its three listed abilities), an Origin feat, two skill proficiencies, and a tool proficiency. The species grants traits, size, and speed but no ability score increases. Each class has Weapon Mastery and its 2024 level-1 options where that class has them.
2. **Content source: the System Reference Document 5.2 (CC-BY-4.0) only.** The repository ships SRD 5.2 content as the base data pack. No content beyond the SRD is copied from published books. Everything beyond the SRD, such as additional species, backgrounds, subclasses, feats, spells, and Amber/Shadow material, is custom content authored for this game.
3. **Custom content uses the same data shape as SRD content and lives in code-defined content files.** SRD and custom entries are indistinguishable to the wizard, except for a source label. Universe-specific custom content (for example Amber/Shadow species or backgrounds) belongs to that universe plugin, not to the `dnd5e` system. A runtime database and a DM authoring screen for custom content are explicitly deferred.
4. **Build model: create at level 1, then level up.** The creation wizard produces a complete, valid level-1 character. A separate, reusable level-up flow advances a character one level at a time (hit points, subclass, ability score improvement or feat, class features, spells). Creating a character above level 1 means creating at level 1 and applying the level-up flow until the target level is reached. The same flow serves leveling during play.
5. **Ability scores stay standard-array only** for this stage. Point buy and rolling remain possible future additions.
6. **Starting equipment is out of scope** for this initiative and is handled by a later decision.

## Alternatives considered

- **2014 rules (SRD 5.1).** Rejected: the table plays 2024, and the project already holds the 2024 character sheet. Mixing editions would produce wrong ability score sources and feat access.
- **Shipping full Player's Handbook content.** Rejected: it is copyrighted and cannot be distributed. SRD 5.2 is openly licensed.
- **Runtime database plus DM editor for custom content now.** Deferred, not rejected: it adds schema, validation, and UI before we know what custom content looks like in practice. Content files can later be imported into such a store if one is approved.
- **A creation wizard that directly builds any level 1–20.** Rejected: it duplicates the level-up logic inside creation, and creation would become a 20-way branching flow. Composing creation from level 1 plus repeated level-ups reuses one tested path.

## Consequences

### Benefits

- The wizard can present real, rules-correct choices that are limited to what the content offers.
- One level-up path serves both higher-level creation and play-time advancement.
- Custom game content uses the same path as SRD content and needs no special wizard code.

### Costs and risks

- SRD 5.2 is a subset: roughly one subclass per class and a limited set of species, backgrounds, and Origin feats. Until custom content is written, choices will feel thin in places. This is expected.
- CC-BY-4.0 requires an attribution notice for the SRD content. The content pack and the app (for example its about/footer area) must carry the SRD 5.2 attribution statement.
- The 2024 build order (background supplies ability score increases) interacts with the existing Amber universe's ability score modifiers (`state.abilityScoreModifiers`). The contract must define how the two stack, and in what step order.
- Existing characters were created with no recorded build choices. They keep working, but cannot be "re-derived". The level-up flow must work from a character's stored sheet state, not from a full recorded build history, unless the contract decides to start recording one.

## Follow-up work

- TASK-051: write CONTRACT-004, the D&D 2024 build-choices contract (wizard-to-sheet data path, choice model, step order, level-up behavior, Amber interplay).
- TASK-052: SRD 5.2 content data pack, with attribution.
- TASK-053: species and background choices.
- TASK-054: class choices (skills, proficiencies, level-1 class options, Weapon Mastery).
- TASK-055: level-1 spell selection.
- TASK-056: level-up flow and creation above level 1.
- Later: starting equipment; point buy and rolled ability scores; a custom-content authoring UI if wanted.
