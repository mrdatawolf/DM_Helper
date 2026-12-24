# TASK-060: Base the D&D 5E character display on the Liminal Ranger sheet

Owner role: Implementer
Assigned agent: openai-coder (Codex)
Proposed by: Claude with Patrick
Proposed date: 2026-12-23
Approved by: Patrick
Approved date: 2026-12-23
Related contracts: CONTRACT-006 (from TASK-059), CONTRACT-003, CONTRACT-004
Related ADRs: ADR-008
Dependencies: TASK-059 (contract approved). Best after TASK-052 to TASK-056, so
the sheet can show the full D&D build.

## Desired outcome

A D&D 5E character in the app is shown in the layout of
`Samples/Liminal_Ranger_Woodland_Depth_v1.1.pdf`: page 1 for play, page 2 for
Liminal and Amber campaign data, filled by the rules in CONTRACT-006.

## Context

The current D&D sheet is `public/js/dnd-full-sheet.js` (editable),
`public/js/dnd-readonly-sheet.js` (read-only) and
`public/js/dnd-computed-character.js` (derived values). The PDF is a fillable
form with named fields, so the same mapping can fill the PDF itself.

## Scope

### Included

- A new on-screen sheet for D&D 5E characters following the PDF's layout and
  section order, for both the editable and read-only views.
- Values filled according to CONTRACT-006, including computed values.
- Universe sections (page 2) shown only when the campaign's universe provides
  that data; a plain D&D campaign gets page 1 and the general parts of page 2.
- A generic placeholder in place of the Ranger artwork and title, kept easy to
  replace when Patrick makes the top section generic.
- Tests for the field mapping, at least reproducing the Shorven sample's
  values.
- A z version bump (`npm version patch --no-git-tag-version`).

### Excluded

- Final generic artwork (Patrick, later).
- Changes to how characters are created or stored, unless CONTRACT-006 requires
  a new stored field. Any such change needs Patrick's approval first and would
  be a y bump.

### To decide before approval

- **Download as a filled PDF?** Should the task also let a user download their
  character as the filled PDF, using its form fields? This adds a PDF library
  dependency. Proposed: on-screen sheet only in this task; PDF download as a
  follow-up task if wanted.
- **Replace or add?** Proposed: the new sheet replaces the current D&D sheet,
  so there is one D&D display to maintain.

## Plan

1. Build the sheet layout from the PDF.
2. Implement the CONTRACT-006 mapping, reusing `dnd-computed-character.js`
   where it fits.
3. Wire it into the existing character views in place of the old D&D sheet.
4. Add tests, bump the version, run `npm test`.

## Acceptance criteria

- A D&D 5E character opens in the new layout, editable and read-only.
- Every field fills as CONTRACT-006 specifies; the Shorven sample's values are
  reproduced in a test.
- Non-D&D systems are unaffected.
- `npm test` passes.

## Validation requirements

- `npm test`.
- Manual comparison of Shorven's sheet in the app against the sample PDF.

## Risks and assumptions

- The PDF is a fixed print layout; the on-screen version must still work on a
  narrow screen. Matching the look is the goal, not pixel-for-pixel.

## Blocker

Waiting on TASK-059 (CONTRACT-006).

## Implementation handoff

Not started.
