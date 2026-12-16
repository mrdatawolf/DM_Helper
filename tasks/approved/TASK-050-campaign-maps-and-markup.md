# TASK-050: Campaign maps with DM and player markup

Owner role: Implementer
Assigned agent:
Proposed by: Claude with Patrick
Proposed date: 2026-12-16
Approved by: Patrick
Approved date: 2026-12-16
Related contracts: None yet. The acceptance criteria below are intended to be
sufficient; Patrick may ask for a contract.
Related ADRs: ADR-007 (proposed; must be accepted first), ADR-004, ADR-005.
Dependencies: ADR-007 accepted. TASK-049 recommended first.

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

- [ ] A DM can upload a map, attach it to a chapter, and open it from that arc.
- [ ] A player cannot list, open, or fetch the image of an unshared map, even
      with its direct URL; nor can a member of another campaign.
- [ ] DM-only marks, and names of linked items the player cannot otherwise see,
      are absent from the player's API responses.
- [ ] Marks stay on the same map feature at any zoom or window size.
- [ ] With the switch off, a player's attempt to add a mark is refused by the
      server.
- [ ] A player can edit and delete only their own marks; the DM can delete any.
- [ ] Two people adding marks at the same time both keep their marks, and each
      sees the other's without reloading the page.
- [ ] Deleting a map removes its marks and file. Deleting a linked chapter, arc,
      beat, or shadow leaves the map and its pins in place, unlinked.
- [ ] Wrong file types and oversized files get a clear message.
- [ ] Viewing and adding a pin work with touch on a phone-sized screen.

## Validation requirements

API tests for permissions, visibility, campaign isolation, and deletion; schema
sync test; a two-browser check with one DM and one player.

## Risks and assumptions

- Map images must be on persistent storage in production (see ADR-007).
- SVG uploads are refused because they can contain scripts.

## Blocker

Needs Patrick's acceptance of ADR-007 and approval of this task.

## Implementation handoff

Not started.
