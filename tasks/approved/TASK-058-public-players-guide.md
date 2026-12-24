# TASK-058: Let visitors read the Player's Guide without logging in

Owner role: Implementer
Assigned agent:
Proposed by: Claude with Patrick
Proposed date: 2026-12-23
Approved by: Patrick
Approved date: 2026-12-23
Related contracts: None
Related ADRs: None
Dependencies: None
Version: 1.7.1 (z bump: no breaking or rollback-affecting change)

## Desired outcome

A visitor on the home screen who is not logged in can click "Read the Player's
Guide" and read a guide. Logged-in users see exactly what they see today.

## Context

- `public/index.html` hides the guide link from logged-out visitors: it carries
  the `nav-dm-only nav-player-only` classes.
- `public/guide.html` builds the guide from `/api/system/content/guide` and
  `/api/universe/content/guide`. Both routes sit behind `authenticate` and
  `requireCampaignMembership`, because the guide depends on the user's current
  campaign (its rules system plus its setting). Logged out, there is no
  campaign, so both requests fail.
- Guides live in the registries: `src/systems/*/index.js` and
  `src/universes/*/index.js` expose `content.guidePath`. They are included in
  the Docker image.

## Scope

### Included

- A public, read-only guide API that needs no login:
  - list the available guides: each registered system and universe with a
    guide, by kind, id and display name;
  - return one guide's markdown by kind and id. Only registered guide paths
    can be served; no user-supplied file paths.
- `guide.html`: if the campaign guide requests come back unauthorized, show a
  picker of the public guides and render the one chosen. Logged-in behaviour is
  unchanged.
- `index.html`: show the guide link to logged-out visitors too.
- Tests for the public API: the list, a valid guide, an unknown id (404), and
  that no path outside the registered guides can be read.
- Version bump to 1.7.1 (`npm version patch --no-git-tag-version`).

### Excluded

- Any change to the existing authenticated guide routes.
- Serving `docs/notes` or other DM material on the site (dropped 2026-12-23;
  Patrick shares those through GitHub).
- Restyling the guide page.

## Plan

1. Add the public guide route (for example `src/routes/public-guides.js`,
   mounted without `authenticate`) built from the system and universe
   registries.
2. Update `guide.html` to fall back to the public list when logged out.
3. Remove the logged-in-only classes from the guide link in `index.html`.
4. Add tests, bump the version, run `npm test`.

## Acceptance criteria

- Logged out, the home-screen guide link is visible and opens a guide page that
  lists the available guides and renders the one picked.
- Logged in with a campaign, the guide page shows that campaign's guide as
  before.
- The public API serves only registered guides, and returns 404 for unknown
  ones.
- `npm test` passes; version is 1.7.1.

## Validation requirements

- `npm test`.
- Manual check in a logged-out browser window and a logged-in one.

## Risks and assumptions

- Assumes the player guides contain nothing that should be hidden from
  someone who has not logged in. Anyone who can reach the site will be able to
  read them.
- Assumes a picker of all guides is the right logged-out view, not one
  default campaign's guide.

## Blocker

None.

## Implementation handoff

Not started.
