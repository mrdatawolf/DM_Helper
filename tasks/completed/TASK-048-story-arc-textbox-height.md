# TASK-048: Taller text boxes on the Story Arcs tab

Owner role: Implementer
Assigned agent: Claude
Proposed by: Patrick
Proposed date: 2026-12-16
Approved by: Patrick (direct instruction in conversation)
Approved date: 2026-12-16
Related contracts: None.
Related ADRs: None.
Dependencies: None.

## Desired outcome

Every multi-line text box a DM uses on the Story Arcs tab is tall enough to
write a story in: about two thirds of the page.

## Context

The boxes were two to five lines tall, and Patrick ended up writing the story
outside the app. Patrick asked for at least 60em, aiming for two thirds of the
page, and asked whether `em` was a poor way to do it.

It is, for this purpose: `em` follows the font size, not the window. At these
boxes' font sizes 60em is roughly 860 to 960px, taller than the usable window
on many laptops. `vh` is a percentage of the window height, so `66vh` is two
thirds of the page on any screen.

## Scope

### Included

- The Grand Narrative, arc detail, and theme boxes on the tab.
- The boxes in the create/edit arc, add/edit chapter, and new beat modals.

### Excluded

- Single-line inputs, modal width, and modals belonging to other tabs.
- The text-loss problems found during validation (TASK-049).

## Plan

Add one `story-textbox` class with `min-height: 66vh` and apply it to every
textarea in the three Story Arcs modules.

## Acceptance criteria

- [x] Every textarea on the tab and in its modals is at least 66% of the window
      height.
- [x] The boxes can still be dragged taller.
- [x] Textareas elsewhere in the app are unchanged.

## Validation requirements

Measure the rendered boxes in a browser; run the existing test suite.

## Risks and assumptions

- "All" was applied literally, so the one-line arc theme/tagline box is also
  66vh. Removing `story-textbox` from the three theme boxes reverses that.
- The tab and its modals are now much longer to scroll.

## Blocker

None.

## Implementation handoff

Changed `public/css/style.css`, `public/js/dm/dm-story-arc-editor.js`,
`public/js/dm/dm-story-narrative.js`, and `public/js/dm/dm-story-beats.js`
(18 textareas).

Validated in Chromium at 1440x900 against a scratch database: all visible boxes
on the tab and all boxes in the five modals measured 594px (66% of 900px).
The existing suite was run on Node 22: 162 tests, 162 passed, 0 failed. `better-sqlite3` 12.4.6
does not build on the machine's default Node 26.14.0, so `npm ci` fails there.

No automated test was added; this is a CSS-only behavior that jsdom cannot
measure.
