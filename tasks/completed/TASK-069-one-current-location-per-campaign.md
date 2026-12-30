# TASK-069: Keep one current location per character and campaign

Owner role: Implementer
Assigned agent: Claude (reassigned from openai-coder by Patrick, 2026-12-29)
Proposed by: Claude, at Patrick's request
Proposed date: 2026-12-24
Approved by: Patrick
Approved date: 2026-12-29
Related contracts: CONTRACT-006 (`current_shadow` source, see below)
Related ADRs: ADR-005 (a character's location belongs to its campaign link)
Dependencies: TASK-067 accepted (its Known Shadows route reads the location)

## Desired outcome

When the DM sets, changes or clears a character's current location, every part of
the app agrees on it.

## Context

The location is stored twice:

| Column | Written by | Read by |
| --- | --- | --- |
| `characters.current_shadow_id` | Character edits | Character list, details, D&D sheet, Known Shadows |
| `campaign_characters.current_shadow_id` | Only migration 013, once | `characters` in `GET /api/shadows/:id` |

Reproduced on 2026-12-24 with a new in-memory database: after the DM's save, the
character reported the new location, but `GET /api/shadows/:id` listed nobody
there.

**What users see today.** No page displays that list, so the mismatch is hidden.
In the local database the two columns still agree. The risk is to any future page
that uses the list, and to a character played in two campaigns, who would share
one location although ADR-005 says each campaign has its own.

**A related fault that is visible.** The DM's edit form offers "Unknown" for
Current Location and Shadow Origin, but `handleEditCharacter` drops empty values
before saving. Choosing "Unknown" therefore changes nothing. This was found by
reading the code.

## Scope

### Included

- `campaign_characters.current_shadow_id` becomes the only location in use.
- A migration that copies the current values across.
- Clearing the location or origin from the DM's edit form.

### Excluded

- Showing who is in a shadow on any page.
- Changing who may see or set a location.
- Removing `characters.current_shadow_id`. It stays, unused.
- Moving the home shadow, which lives in the Amber document.

### CONTRACT-006 amendment (approved together with this task)

The `current_shadow` source becomes the campaign link's `current_shadow_id`. The
"Character" row in the sources table no longer lists it. The displayed value does
not change.

## Plan

1. **Migration.** For each campaign link, copy `characters.current_shadow_id` when
   it names a shadow in that campaign; otherwise set the link to null. The
   character's value wins because it is the one the DM has been editing. Leave
   `characters` untouched.
2. **Read.** Take `current_shadow_id` and `current_shadow_name` from the campaign
   link in the character list and details (`src/routes/characters/index.js`), the
   sheet (`sheet.js`), `GET /api/auth/characters` and the Known Shadows route.
   Check for other places that return `c.*`, including the responses to create,
   edit, story and level-up requests, so none returns the old column.
3. **Write.** Take `current_shadow_id` out of the general character update fields.
   Save it to the link for the active campaign, in the same transaction as the
   rest of the edit. An edit that changes only the location must still work.
   Reject a shadow that is not in this campaign with a 400 and a clear message.
4. **Clear.** In `public/js/dm/dm-character-editor.js`, send null when "Unknown"
   is chosen. First confirm that the form preselects the stored origin and
   location, so saving an unrelated change cannot erase either.
5. Apply the contract amendment.

## Acceptance criteria

- [ ] After the DM sets a location, the character list, details, D&D sheet, Known
      Shadows tab and `GET /api/shadows/:id` all agree.
- [ ] Moving a character removes them from the old shadow's list.
- [ ] Choosing "Unknown" clears the location, and likewise the origin.
- [ ] Saving an unrelated edit changes neither.
- [ ] A character in two campaigns can have a different location in each.
- [ ] A shadow from another campaign is refused.
- [ ] Existing locations survive the migration.

## Validation requirements

- API tests for each criterion, including the two-campaign case.
- A migration test: matching values, differing values, and a shadow from another
  campaign.
- A test of what the DM form sends for "Unknown" and for an untouched field.
- Full `npm test`, run by the reviewer (the Codex sandbox blocks server sockets).
- Reviewer runs the migration on a copy of the local database, then sets and
  clears a location in Edge.

## Risks and assumptions

- **Version:** this needs a y bump, because it changes stored data. After a
  rollback, older code would show locations from before the upgrade.
- Back up the database before the upgrade.

## Blocker

None.

## Implementation handoff

Implemented by Claude, 2026-12-29. Ships in version 1.8.0 with TASK-070. Because Claude
wrote it, it has had no independent review.

- **Migration 023** copies the location to the campaign link, by the rule in the plan.
- **`src/utils/characterLocation.js`** reads, checks and saves the location.
  `hydrateCharacterForCampaign` applies it, so every response that returns a character
  uses the link and none returns the old column.
- **DM form:** "Unknown" sends null for location and origin. The stored shadow is always
  offered, so an unrelated save cannot erase it.
- **CONTRACT-006** is amended.
- **Added beyond the plan:** deleting a shadow first clears
  `characters.current_shadow_id` where it points to that shadow. That unused column has a
  foreign key that would otherwise block the delete. A shadow with a character in it can
  now be deleted, and the character's location becomes Unknown.

Checked:

- `npm test`: 464 passed, 8 of them new in `tests/character-location.test.js`.
- Migrations on copies of the local and `Samples` databases: locations unchanged, no
  foreign key problems.
- Edge, on the migrated copy: an unrelated edit, a move, and clearing the location and
  origin. Details, sheet, Known Shadows and shadow pages agreed each time.
