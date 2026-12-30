# TASK-067: Make the Known Shadows tab reachable and reliable for players

Owner role: Implementer
Assigned agent: Claude (reassigned by Patrick 2026-12-24, Codex usage limit); Codex reviews
Proposed by: Claude with Patrick
Proposed date: 2026-12-24
Approved by: Patrick
Approved date: 2026-12-24
Related contracts: None
Related ADRs: ADR-001 (functions used by generated onclick HTML)
Dependencies: None

## Desired outcome

A player who opens Known Shadows sees their character's home world, current
location and visited shadows, without having to open the character first.

## Context

This is the backlog bug "Players can't reach their Known Worlds". It was
investigated on 2026-12-24 against a copy of the local database, in headless
Edge. The stored home worlds are correct. The faults are in the page:

1. **No character open (reproduced).** The tab only says "Select a character
   from My Characters". `state.currentCharacter` is set only while a sheet or
   edit form is open, and `closeCharacterSheet` and `closeEditCharacter` clear
   it. A player who goes back to the list loses the tab's content.
2. **Missing login header (reproduced).** `loadVisitedShadows()` sends the
   Authorization header for visited shadows but not for the home and current
   shadows, so those rely on the login cookie. With a valid stored token but no
   cookie, the server answers 401 and the whole tab becomes "Could not load
   shadow data". The rest of the character page still works. How often players
   lose the cookie is not known.
3. **Wrong label (found by reading the code).** With a current shadow but no
   home, the current shadow lands in the `originShadow` position. It is shown as
   "Home Shadow", and the button for setting a home is hidden.
4. **Misleading button.** "+ Add Known Shadow" sets the character's home.

With a character open and the cookie present, the home world does appear.

Visited shadows count only sessions that are in progress or completed. Both
sessions in the local database are planned, so every visited list is empty
there. That is the existing rule, not part of this bug.

## Scope

### Included

- Character selection inside the tab.
- One authorised server response holding home, current and visited shadows.
- Correct labels, and tests for each fault above.

### Excluded

- Changing which sessions count as visits.
- Listing more than one home, or letting players add visited shadows by hand.
- Changing what `GET /api/shadows` and `GET /api/shadows/:id` return.
- Changing spoiler rules. Home and current shadows stay visible, as today;
  spoiler covers still apply to visited shadows.
- Database changes.

## Plan

1. **Server.** Add `GET /api/shadows/character/:characterId/known` in
   `src/routes/shadows.js`, returning
   `{ home: shadow|null, current: shadow|null, visited: [...] }`.
   - Use the same campaign and owner/DM checks as `/visited`, and share its
     query. Keep `/visited` working.
   - Read the home and current ids from the hydrated character
     (`hydrateCharacterForCampaign`), not the legacy
     `characters.shadow_origin_id` column, which can be empty.
   - Return only the shadow fields the cards use, limited to this campaign. An
     id that no longer matches a shadow gives `null`, not an error.
   - `current` is `null` when it is the same shadow as home. `visited` leaves
     out the home and current shadows.
2. **Tab.** In `public/js/player/player-shadows.js`, make that one call, with
   the Authorization header.
   - The tab keeps its own selected character. It starts with the open
     character, if there is one. Otherwise it uses the player's only character,
     or the last one chosen in the tab, or the first in the list.
   - With more than one character, show a labelled character picker at the top.
   - With no characters, say so and point to character creation.
   - Choosing here must not open a sheet or change `state.currentCharacter`.
     Setting a home applies to the tab's character, and also refreshes
     `state.currentCharacter` when it is the same character.
   - Ignore a slow response for a character that is no longer selected.
3. **Wording.** Rename the button and its panel heading to "Set Home Shadow".
   Show the button only when there is no home. Give its shadow list request the
   Authorization header too.
4. **Failure.** Show "Could not load shadow data." with a Try again button.

## Acceptance criteria

- [ ] Opening the tab without opening a character shows a character's shadows.
- [ ] The tab still works after closing a sheet or the edit form.
- [ ] A player with several characters can switch between them in the tab.
- [ ] The home world shows with no session visits.
- [ ] The tab loads with a valid stored token and no login cookie.
- [ ] A current shadow without a home is labelled "Current Location", and the
      "Set Home Shadow" button is available.
- [ ] A shadow that is home, current and visited appears once.
- [ ] Another player gets 403 for the new route; the DM does not.

## Validation requirements

- API tests for the route: home from the universe document, current without
  home, duplicates, a missing shadow, another campaign's shadow, and permissions.
- jsdom tests for selection, the picker, the header, labels and failure.
- Full `npm test`, run by the reviewer (the Codex sandbox blocks server sockets).
- Reviewer check in Edge at desktop and phone width, with and without the cookie.

## Risks and assumptions

- Assumes players may always see their own home and current shadow, even one
  marked as a spoiler. That is today's behaviour.
- The bug was reported without a date or steps, so Patrick should confirm with a
  player that the fix covers what they saw.

## Blocker

None.

## Implementation handoff

Implementer: Claude, 2026-12-24. Independent review: pending (Codex).

### What changed

- `src/routes/shadows.js`: new `GET /api/shadows/character/:characterId/known`.
  `/visited` returns the same data as before; both share the permission check
  and query.
- `public/js/player/player-shadows.js`: the tab has its own selected character
  and picker, makes one authorised request, drops late responses and offers
  Try again. "+ Add Known Shadow" is now "Set Home Shadow".
- `player-core.js`, `player-dashboard.html` and `player-dashboard.css`: opening
  the tab prefers the open character, neutral first text, picker layout.
- `tests/known-shadows.test.js`: 12 API and jsdom tests.

### Validated

- Full `npm test`: 442 passing (includes TASK-068).
- Edge (headless), on a scratch copy of the local database at 1300px and 390px:
  the tab with and without the login cookie, switching character by keyboard,
  a current shadow without a home, setting a home, and reopening after closing
  a sheet.
- Not tried in Edge: Try again, spoiler covers, creating a new shadow as home,
  and reopening after the edit form. The edit form clears the same state as the
  sheet. Creating a new shadow as home has no automated test either.

### Decisions and risks

- The last chosen character is remembered per user in the browser. An id that is
  not one of the player's characters in this campaign is ignored.
- The current location is `characters.current_shadow_id`, the field the DM's edit
  form saves. `campaign_characters` has a second copy that no route updates, and
  the character list in `GET /api/shadows/:id` reads that one (no page shows it).
  This was already so, is out of scope, and is written up as TASK-069.
- In a campaign without a universe, a home shadow cannot be saved, so Set Home
  Shadow shows an error there. It did before too.
