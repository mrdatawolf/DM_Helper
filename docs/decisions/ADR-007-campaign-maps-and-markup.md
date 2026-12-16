# ADR-007: Campaign maps with shared markup

Status: Accepted
Date: 2026-12-16
Decision owners: Patrick
Related tasks and contracts: TASK-050 (proposed)

## Context

Maps are made outside the app and are hard to share, pin, or connect to the
story. Patrick wants to upload a map, mark it up as DM, and sometimes let
players mark it up too.

Three existing positions bear on this:

- `docs/PROJECT.md` excludes "general-purpose VTT features (maps, tokens, ...)"
  and real-time collaboration.
- ADR-004 stores character images under `public/`, where anyone with the URL can
  open them without logging in.
- Campaign content is scoped and authorized per campaign (ADR-005).

## Decision

1. **Scope.** Add story maps: an uploaded image with marks, linked to story
   content. Tokens, grids, initiative, fog of war, and live cursors stay
   excluded. `docs/PROJECT.md` is amended to say so when this ADR is accepted.
2. **Image storage.** Map files live outside `public/`, in a directory set by a
   `MAP_UPLOAD_DIR` environment variable, and are served only through an
   authenticated route that checks campaign membership and map visibility.
   SQLite stores the filename, not the bytes.
3. **Marks are data, not pixels.** Each pin, drawn line, or text label is its own
   row with its author and visibility. The uploaded image is never altered.
   Positions are fractions of the image's width and height, so marks line up at
   any display size.
4. **Who can mark.** The DM always can. Each map has a "players can mark" switch,
   off by default. Players change or remove only their own marks; the DM can
   remove any.
5. **Visibility.** New maps are hidden from players until the DM shares them. DM
   marks are private until revealed. The server filters hidden maps and marks
   out of player responses rather than hiding them in the browser.
6. **Story links.** A map can be attached to a shadow, an arc, or a chapter. A pin
   can link to a shadow, chapter, or beat. Players never receive the name of a
   linked item they could not otherwise see.
7. **Sharing changes.** An open map checks for new marks every few seconds with
   ordinary requests. No websockets.

## Alternatives considered

- **Draw on the image and save a new picture.** Rejected: marks could not be
  hidden, undone, attributed, or linked, and two people would overwrite each
  other.
- **One JSON document of marks per map.** Rejected: two people saving at once
  would lose one person's marks.
- **Reuse the public upload folder from ADR-004.** Rejected: an unrevealed map is
  a spoiler, and anyone with its link could open it.
- **Embed an external map or whiteboard tool.** Rejected: marks could not link to
  chapters, shadows, or campaign permissions.

## Consequences

### Benefits

- Maps become part of the story the DM is already editing.
- Secret maps and pins stay secret by server rule.
- Any number of people can mark a map without overwriting each other.

### Costs and risks

- Map files need persistent storage and backup alongside the database. In Docker,
  `MAP_UPLOAD_DIR` must point at a mounted volume or maps are lost when the
  container is replaced.
- Marks appear after a few seconds, not instantly.
- Two image-storage approaches will exist until character images are revisited.

## Follow-up work

- Character positions on a map, once the multi-character story model is settled.
