# TASK-052: SRD 5.2 content data pack for D&D 2024

Owner role: Implementer
Assigned agent:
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

Not started.
