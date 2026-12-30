# TASK-070: Add a read-only Story Bible tab with per-person access

Owner role: Implementer
Assigned agent: Claude
Proposed by: Claude, at Patrick's request
Proposed date: 2026-12-29
Approved by: Patrick
Approved date: 2026-12-29
Related contracts: None
Related ADRs: ADR-009, ADR-005
Dependencies: ADR-009 accepted

## Desired outcome

Chosen people open a Story Bible tab and read only the files shared with them. Patrick
writes the files in an IDE and chooses in the app who can read each one.

## Context

See ADR-009. Tests use invented text, so they do not depend on the story files.

## Scope

### Included

- Reading Markdown files from `story_bible/<campaign id>/`.
- Sharing each file with chosen campaign members.
- The tab on both dashboards, using one shared module.
- An owner-only "View as" preview.

### Excluded

- Editing, creating, renaming or deleting files in the app.
- Writing or splitting the story text.
- Comments and notifications.
- Changes to who can see DM notes elsewhere in the app.

## Plan

1. **Database.** Add a migration for a table of campaign, file name and user, unique
   on all three. Remove a person's shares when they leave the campaign or are deleted.
2. **Files.** List the `.md` files directly inside the campaign's folder, sorted by
   file name. Use the first `#` heading as the title, or the file name if there is
   none. `STORY_BIBLE_DIR` can override the location, for tests and local use.
3. **Access.** Write one function that returns the files a user may read, following
   ADR-009. Every route uses it.
4. **Routes**, all requiring login and campaign membership:
   - list the files this user may read, and read one;
   - owner only: see and change shares, and view as another member.
5. **Tab.** Hide it until the list shows at least one file. The owner always sees it.
   The files use tables, which the dashboards' small Markdown functions do not
   support, so use the `marked` library as the guide page does, with raw HTML disabled.
6. **Sharing controls.** For each file, the owner sees a checkbox per campaign member,
   and a plain label when nobody else can read it. Shares left behind by a missing
   file are listed so they can be removed.
7. **Docs.** Update `README.md` and `docs/ARCHITECTURE.md`.

## Acceptance criteria

- [ ] Two players with different shares each see only their own files and the ones
      shared with both.
- [ ] A file a user cannot read never appears in any response to them: no title, count
      or hint. Asking for it directly looks the same as a missing file.
- [ ] A DM or admin who is not the owner and has no shares sees nothing.
- [ ] A user with no files does not see the tab.
- [ ] A new or renamed file is visible only to the owner.
- [ ] Adding or removing a share takes effect on that person's next load.
- [ ] Only the owner can see or change shares, or use "View as".
- [ ] "View as" matches what that person actually receives.
- [ ] A share in one campaign has no effect in another.
- [ ] No route can read outside the campaign's folder, including through `..` or
      symbolic links.
- [ ] Tables, headings, lists and quotes display correctly.
- [ ] The files are present in the built Docker image.

## Validation requirements

- API tests for each access and path criterion.
- A migration test.
- A browser-level test that the tab shows and hides correctly.
- Full `npm test`.
- Reviewer signs in as the owner and as two players with different shares.
- Build the Docker image and open a file in it.

## Risks and assumptions

- A mistake here reveals story secrets, so access rules need tests before the tab is
  built.
- `campaigns.owner_user_id` must be Patrick's account in the live app. Confirm this
  before release.

## Blocker

None.

## Implementation handoff

Implemented by Claude, 2026-12-29. Version 1.8.0 (database change).

- **Server:** migration 022 (`story_bible_shares`), `src/utils/storyBible.js` (the one
  access decision), `src/routes/story-bible.js`.
- **Browser:** `public/js/story-bible/`, `public/css/story-bible.css`, and the tab on both
  dashboards. Rendered text is rebuilt from a list of allowed tags instead of turning off
  raw HTML in `marked`, so it does not depend on that library's version.
- **Text:** first split in `story_bible/1/`, requested by Patrick alongside this task.

Checked:

- `npm test`: 456 passed, 14 of them new in `tests/story-bible.test.js`.
- Edge, with a temporary database and four test accounts: the owner and two players saw
  the right files, a third player had no tab, and sharing and "View as" worked. No page
  errors.
- Docker: the current files were layered onto the existing local image with the project's
  `.dockerignore`, and the app code listed all six documents. The full Dockerfile was not
  rebuilt.

Not checked: the live app, including that its campaign ID is 1 and that
`campaigns.owner_user_id` is Patrick's account.
