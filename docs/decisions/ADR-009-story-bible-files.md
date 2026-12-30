# ADR-009: Story Bible as read-only Markdown files

Status: Accepted
Date: 2026-12-29
Decision owners: Patrick
Related tasks and contracts: TASK-070

## Context

Patrick wants a "Story Bible" tab where chosen players can read parts of the
campaign's hidden story. Different people must see different parts, and must not be
told that other parts exist.

Patrick writes the text in an IDE or any Markdown editor and wants to keep doing so.
The live app runs in Docker on another machine, from an image that GitHub Actions
builds on each push to `main`.

Today the app has two levels of campaign access, `dm` and `player`. Neither fits a
player who knows some of the DM's secrets.

## Decision

1. **The text is Markdown files in git,** in `story_bible/`, with one folder per
   campaign ID. The files are built into the Docker image, so a deployment updates
   the text. No text goes in the database.
2. **The app only reads the files.** Patrick is the only editor. Players who want
   changes get a copy of a file, and Patrick merges their changes by hand and commits
   them.
3. **Access is stored in the database,** as pairs of file and user for each campaign.
   The campaign owner sets it in the app.
4. **Access is by person, never by role.** The campaign owner
   (`campaigns.owner_user_id`) can read everything. Anyone else needs a share and must
   be a member of the campaign. DM and admin roles grant nothing here.
5. **New files are private.** A file with no shares is visible only to the owner.
   Renaming a file drops its shares, so it becomes private again.
6. **Hidden means never sent.** The server filters files. A file someone cannot read
   gives the same "not found" answer as one that does not exist. Only the owner sees
   who a file is shared with.

This controls what the app shows. It does not make the text secret, because the
repository is public. Patrick has accepted that.

## Alternatives considered

- **Store the text in the database.** Rejected: Patrick wants to use ordinary editors.
- **Let players edit in the app.** Rejected: the live app is on another machine, so
  edits would have to be copied back into git, and two people could change the same
  file. Merging by hand keeps one owner and one history.
- **Keep access in a file beside the text.** Rejected: it would put usernames in the
  public repository, and a misspelled name would fail quietly.
- **Mount the files in Docker as a separate volume.** Not needed while the app only
  reads them.
- **Add a new campaign role.** Rejected: one role cannot describe two players who each
  know something the other does not.
- **Hide individual paragraphs inside one file.** Rejected: one mistake in the markup
  would reveal a secret. Separate files are easier to check.

## Consequences

### Benefits

- Any text editor works, and git holds the full history.
- There are no save conflicts and no player edits to back up.
- Access can change at once, without a commit or a deployment.
- Story secrets in the app do not depend on who holds the DM role.

### Costs and risks

- A text change reaches the live app only after a push, an image build, and a
  container update.
- Shares belong to one database. Setting them on a development copy does not affect
  the live app.

## Follow-up work

- TASK-070 builds the tab.
- Writing and splitting the story text is separate.
