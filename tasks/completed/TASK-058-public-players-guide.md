# TASK-058: Let visitors read the Player's Guide without logging in

Owner role: Implementer
Assigned agent: openai-coder (Codex)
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

Task: TASK-058
Implementer: openai-coder (Codex)
Date: 2026-12-23

### Changes made

- Added unauthenticated `GET /api/public/guides` returning kind, id and name,
  and `GET /api/public/guides/:kind/:id` returning markdown. Both use only
  the system/universe registries and their `content.guidePath`; unknown
  kinds/ids return 404, and request values never become file paths.
- Added a public guide picker on campaign-guide 401/403 responses, with
  selection loading/error handling and protection against stale responses.
  Successful campaign guides retain system-first rendering and heading anchors.
- Made the home guide link visible without role-specific navigation classes.
- Left both existing authenticated guide route files unchanged.
- Corrected only the two root package-lock version fields to 1.7.1 by hand;
  package.json was already 1.7.1 and was not changed.
- Added API and DOM regression tests and documented the public endpoints.

### Validation performed

- `node --test tests/public-guides.test.js tests/public-guide-page.test.js`:
  page tests passed; API suite could not start its listener.
- Diagnostic rerun with `node --test --test-isolation=none --test-reporter=spec
  tests/public-guides.test.js`: all 17 cases blocked by the setup hook's
  `listen EPERM: operation not permitted 127.0.0.1`. A standalone listener
  check confirmed the sandbox restriction. API behavior is not claimed tested.
- `node --test --test-isolation=none tests/public-guide-page.test.js
  tests/system-registry.test.js`: all 7 tests passed.
- `git diff --check`: passed.
- Full `npm test` left for the reviewer per the direct assignment to run
  specific test files and report sandbox listener restrictions.
- Manual logged-out/logged-in browser checks were not performed; DOM tests
  cover those rendering paths using mocked responses, not a real browser session.

### Acceptance criteria evidence

- DOM tests verify the unrestricted home link, picker on both 401 and 403,
  selection rendering, unchanged campaign order, and missing-setting behavior.
- API tests cover the registry-derived list, exact markdown for both registered
  guides, unknown kinds/ids, traversal/absolute path attempts, wrong-kind IDs,
  prototype-like keys, extra path segments and query path overrides.
- Route inspection confirms paths are read only after registry lookup.
- package.json and both root package-lock versions are 1.7.1.

### Assumptions and deviations

- Both 401 (no login) and 403 (invalid/expired authorization or denied campaign
  access) trigger the public picker; other failures retain campaign behavior.
- As approved, registered player guides are suitable for public reading.
- No scope deviations. Direct version/testing instructions supersede the task's
  original npm version and full-suite commands.

### Unresolved risks

- Reviewer must run the API tests/full suite where listeners are permitted and
  perform the requested logged-out and logged-in browser checks.
- No implementation blocker remains; review and human acceptance are pending
  through the lifecycle directory, not asserted by this handoff.

### Documentation updated

- `docs/ARCHITECTURE.md`: public endpoint contract and guide-page fallback.
- This task: assignment and implementation handoff.


## Review

Reviewer: Claude (claude-reviewer). Date: 2026-12-23.

- Full `npm test` passes: 242 tests, 0 failures, including the new
  `tests/public-guides.test.js` and `tests/public-guide-page.test.js`.
- Scope matches the task. The authenticated guide routes are unchanged. The
  public route reads a path only after a registry lookup by kind and id; the
  request never supplies a path. Traversal, encoded-path, prototype-key and
  query-override attempts are covered by tests and return 404 or are ignored.
- `jsdom`, used by the page test, is already a dev dependency.
- Version: `package.json` and `package-lock.json` both read 1.7.1.

Findings:

- **Minor (behaviour, not a defect in scope):** a user who is logged in but has
  no campaign selected gets 409 from the campaign guide routes, so the page
  shows "No player guide is available for the active campaign" instead of the
  public picker. This matches the task's wording (picker on 401/403 only).
  Patrick may want 409 to show the picker too.
- Not done by the reviewer: the manual logged-out and logged-in browser check.
  Left for Patrick's acceptance.
