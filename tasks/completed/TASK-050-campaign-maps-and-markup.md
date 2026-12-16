# TASK-050: Campaign maps with DM and player markup

Owner role: Implementer
Assigned agent: Claude
Proposed by: Claude with Patrick
Proposed date: 2026-12-16
Approved by: Patrick
Approved date: 2026-12-16
Related contracts: None yet. The acceptance criteria below are intended to be
sufficient; Patrick may ask for a contract.
Related ADRs: ADR-007 (accepted 2026-12-16), ADR-004, ADR-005.
Dependencies: TASK-049 is built first.

## Desired outcome

A DM uploads a map, ties it to the part of the story it belongs to, pins and
draws on it, and shares it with players. When the DM allows it, players mark it
up too.

## Context

Maps are currently made and shared outside the app. ADR-007 holds the design
decisions; this task is the build.

## Scope

### Included

Built in three stages, each usable and reviewable on its own:

1. **Upload, attach, share.** A Maps tab for the DM: upload (JPEG, PNG, or WebP,
   up to 20 MB), name, attach to a shadow, arc, or chapter, share or hide,
   delete. Attached maps appear in the arc detail view. Players get a Maps
   section listing shared maps. Both can zoom and pan.
2. **DM markup.** Pins with a title, note, and optional link to a shadow,
   chapter, or beat; freehand lines; text labels; a few colors. Each mark is
   DM-only or visible to players.
3. **Player markup.** The per-map "players can mark" switch, author shown on each
   mark, and periodic refresh while a map is open.

### Excluded

- Tokens, grids, measurement, fog of war, and live cursors.
- Generating maps inside the app.
- Character positions on maps (waits for the multi-character story work).
- Moving existing character images.

## Plan

- Migration and matching `schema.sql` for `maps` and `map_marks`, both scoped to
  a campaign.
- `src/routes/maps.js` for maps, marks, and the protected image route, reusing
  the `multer` approach in `src/routes/characters/image.js`.
- One shared map viewer module used by both dashboards, drawing marks as SVG over
  the image. No new dependency.
- Update `docs/PROJECT.md`, `.env.example`, and deployment notes for
  `MAP_UPLOAD_DIR`.

## Acceptance criteria

- [x] A DM can upload a map, attach it to a chapter, and open it from that arc.
- [x] A player cannot list, open, or fetch the image of an unshared map, even
      with its direct URL; nor can a member of another campaign.
- [x] DM-only marks, and names of linked items the player cannot otherwise see,
      are absent from the player's API responses.
- [x] Marks stay on the same map feature at any zoom or window size.
- [x] With the switch off, a player's attempt to add a mark is refused by the
      server.
- [x] A player can edit and delete only their own marks; the DM can delete any.
- [x] Two people adding marks at the same time both keep their marks, and each
      sees the other's without reloading the page.
- [x] Deleting a map removes its marks and file. Deleting a linked chapter, arc,
      beat, or shadow leaves the map and its pins in place, unlinked.
- [x] Wrong file types and oversized files get a clear message.
- [x] Viewing and adding a pin work with touch on a phone-sized screen.

## Validation requirements

API tests for permissions, visibility, campaign isolation, and deletion; schema
sync test; a two-browser check with one DM and one player.

## Risks and assumptions

- Map images must be on persistent storage in production (see ADR-007).
- SVG uploads are refused because they can contain scripts.

## Blocker

None.

## Implementation handoff

Implemented by Claude, 2026-12-16. All three stages are built. Ready for review.

- Migration `021-campaign-maps.js`, `src/routes/maps.js`,
  `src/utils/mapImages.js`, the shared viewer in `public/js/maps/`, a Maps tab on
  both dashboards, and a Maps section in the arc detail view.
- `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `README.md`, and `.env.example`
  updated.

Validated: `tests/maps.test.js` (permissions, image access, campaign isolation,
leaks, validation, deletion) and `tests/map-geometry.test.js`; 18 browser checks
with a DM on desktop and a player on an emulated phone, including pinch zoom.
Not tested on a physical phone.

Decisions made while building:

- `MAP_UPLOAD_DIR` defaults to `map_uploads/` beside the database file.
- Turning player markup off makes players' existing marks read-only to them.
- Players' marks are always visible to the DM and other players. The DM can edit,
  hide, or delete any mark.
- Players see a linked shadow's name unless it is flagged as a spoiler. They never
  see linked arcs, chapters, or beats.

Deviation: the new tables are defined only by the migration, not repeated in
`schema.sql`, matching the other story tables they reference.

Risk for deployment: if production mounts only the database file and not its
folder, `MAP_UPLOAD_DIR` must be pointed at a mounted volume before maps are
uploaded.
