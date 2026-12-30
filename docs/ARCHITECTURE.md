# Architecture

This describes the current system as implemented. Proposed changes belong in
`tasks/` and `docs/contracts/` until accepted; durable decisions belong in
`docs/decisions/` as ADRs.

## System boundaries

DM Helper is a single Node.js process (`src/server.js`) serving both a JSON API
and static frontend assets over HTTP, backed by a single local SQLite file
(`dm_helper.db`). There is no separate backend service, no external database
server, and no third-party integrations beyond the npm dependencies. It is
currently implemented around one implicit campaign, but its accepted direction
is a personal, self-hosted multi-tenant deployment for a small, trusted group of
DMs and players. The single-process and single-SQLite-file boundaries remain in
place as campaign tenancy is introduced.

Per `docs/decisions/ADR-005-campaign-system-universe-model.md`, Campaign is the
top-level tenant object. Each campaign has its own owner, members, and
campaign-owned data and independently selects a code-defined System (rules
engine) and Universe (setting/lore) plugin. Characters relate to campaigns
many-to-many and retain one shared character sheet. The current Amber
Diceless / D&D 5e campaign becomes the first campaign and the `amber` universe
plus `dnd5e` system become reference plugins as that decision is implemented
incrementally. Runtime-installed packs, public self-signup, and
production-grade SaaS tenant hardening are outside this architecture's scope.

## Major components

- **`src/server.js`**: entry point. Loads `.env`, opens the database connection,
  runs pending migrations, mounts middleware (CORS, cookie parsing, JSON body
  parsing, static file serving from `public/`), mounts each resource router
  under its API path, and starts listening.
- **`src/routes/*.js`**: one Express router per resource (16 files — admin,
  arcs, auth, beats, characters, claims, combats, journal, npcs,
  primal-patterns, progress, scenes, session-notes, sessions, shadows,
  tracker-shared). Each file currently combines SQL access, business/validation
  logic, and HTTP request/response handling inline — there is no separate
  data-access or service layer wired in (see below).
- **`src/middleware/auth.js`**: JWT issuance and verification.
  `authenticate` requires a valid token (cookie or `Authorization: Bearer`
  header) and populates `req.user`; `optionalAuth` does the same but does not
  reject missing/invalid tokens; `requireDM` and `requireAdmin` are separate
  role gates (DM-flag vs. admin/super-admin) applied after `authenticate`.
- **`src/database/`**: `connection.js` opens the SQLite handle; `init-db.js`
  creates a fresh database from `schema.sql`; `migrate.js` scans
  `migrations/*.js` in filename order, applies any not yet recorded in the
  `schema_migrations` table, and runs automatically at server startup;
  `legacy/*.js` are historical one-off scripts, confirmed to have zero
  references from `src/` or `package.json` — dead code kept only for reference
  (see `src/database/legacy/README.md`).
- **No data-access/model layer, by deliberate decision**: `src/controllers/`
  and `src/models/` — empty scaffolding from an earlier, unrealized intent —
  were removed per `docs/decisions/ADR-002-data-access-layer.md`. Routes
  remain the data-access layer; extract shared logic into `src/utils/` on a
  per-case basis (see below) rather than through a model/controller layer.
- **`src/utils/familiars.js`, `src/utils/buildUpdateQuery.js`**: the
  established pattern for extracting domain/data-access logic that's
  genuinely duplicated or complex enough to warrant its own reusable,
  independently testable module — a plain function, not a class or a new
  architectural layer. Reach for this per-case rather than building a
  general model layer (see ADR-002).
- **Campaign maps** (ADR-007): `src/routes/maps.js` owns maps and their marks and
  filters both by role before responding; `src/utils/mapImages.js` stores images
  in `MAP_UPLOAD_DIR`, outside `public/`, so they are only served through the
  authenticated route. `public/js/maps/` is the viewer both dashboards share.
- **Story Bible** (ADR-009): `story_bible/<campaign id>/*.md` holds the text, which the
  app only reads. `src/utils/storyBible.js` decides who may read each file, by campaign
  owner or a row in `story_bible_shares`, never by role. `public/js/story-bible/` is the
  tab both dashboards share.
- **`public/js/dm/dm-story-drafts.js`**: keeps unsaved Story Arcs text, focus, and
  cursor across re-renders, and runs saves one at a time. New text boxes on that
  tab should opt in with `data-draft-key` and save through `saveBoxes`.
- **`public/dm-dashboard.html`, `public/player-dashboard.html`**: the two main
  views, each loading a sequence of plain `<script>` tags (no bundler, no
  `type="module"`).
- **`public/js/dm/*.js`, `public/js/player/*.js`**: per-dashboard frontend
  logic, loaded via `<script type="module">` (`TASK-008`, `ADR-001`). Each
  dashboard has one `*-state.js` module exporting a single mutable `state`
  object (`dm-state.js`, `player-state.js`); every other file `import`s what
  it needs explicitly instead of reading implicit globals. Functions invoked
  from generated inline HTML (`onclick=` etc., which always run in the
  global scope regardless of module boundaries) are explicitly bridged onto
  `window` at their definition site.

## Data flow

1. Browser requests `dm-dashboard.html` or `player-dashboard.html` (static
   file, served directly by Express).
2. The page loads its script sequence; `dm-auth-guard.js` / equivalent player
   check verifies a valid session (calling an auth API route) before rendering
   protected content.
3. Frontend scripts call JSON API routes under `/api/...` (mounted per resource
   in `server.js`) via the shared `apiFetch` wrapper (`public/js/api.js`,
   `TASK-007`), which handles JSON parsing and error surfacing consistently
   (a small number of call sites deliberately keep raw `fetch()` where they
   need a behavior `apiFetch` doesn't provide — documented inline at each).
4. Route handlers in `src/routes/*.js` (or `src/routes/characters/*.js` for
   character sub-resources) authenticate/authorize the request via
   `src/middleware/auth.js`, run SQL directly against the `better-sqlite3`
   connection (no data-access layer — see `ADR-002`), and either return JSON
   or `throw`/reject; `src/middleware/errorHandler.js`'s `asyncHandler` +
   centralized `errorHandler` middleware turn any error into the JSON error
   response (`TASK-001`; status-code policy documented in
   `docs/DEVELOPMENT.md`, decided in `TASK-010`).
5. On success, frontend code updates the relevant dashboard's `state` object
   and re-renders the affected DOM sections via HTML-string templating
   functions.

### Character creation from a build (CONTRACT-004, CONTRACT-005; TASK-053–055)

The character wizard sends `POST /api/characters` with flat fields (name,
backstory, the flat Amber fields) plus structured fields: `dnd5e_build` (the
player's class, background, species, standard-array assignment, background
increases and choice selections, as content IDs) and, in an Amber campaign,
`amber_build` (the no-imprint bonus and Logrus penalty shift).

- Plugins declare structured fields in their manifest's `submission` key, with
  a `resolve(context, value)` function and the flat fields the field replaces
  (`src/systems/submission.js` checks and dispatches them). The content
  endpoints report the names, so the browser passes them through without a
  per-system list.
- The server resolves the universe field first (Amber modifiers, in
  `src/universes/amber/build.js`), then the system field
  (`src/systems/dnd5e/build.js`), and writes every result in one transaction:
  character columns, the canonical ability profile, the D&D sheet (including
  the class's spellcasting ability and slot totals), feat rows, spell rows and
  a `build` record with grant provenance, spell sources and history. Nothing the browser
  computes is trusted; a failure writes nothing and returns
  `{ error, code, field, choiceId }`, which the wizard host routes to the step
  that owns the choice.
- The rules live in two browser-and-Node files so the wizard's preview and the
  server's result cannot drift: `public/js/dnd5e-build-rules.js` (the level-1
  build evaluator) and `public/js/amber-ability-modifiers.js`. The wizard
  fetches the campaign's content pack from `GET /api/system/content/build-pack`.
- Spell choices from every source (class, class options, feats, species) are
  made on one Spells step (order 55), which is skipped when there are none.
  Each source is its own group: a spell can't repeat within a group but may
  appear under two sources, and only the class sets the sheet's spellcasting
  ability. Other sources name their ability in the spell row's notes.
- Requests with no structured field still take the original flat-field path.
  `PUT /api/characters/:id` rejects structured fields.
- Level-up (TASK-056, CONTRACT-004 "Advancement"): `GET /api/characters/:id/level-up`
  returns the stored build; `POST /api/characters/:id/level-up` takes one
  level's `selections` with `expectedLevel` and `contentRevision`. The server
  (`src/systems/dnd5e/level-up.js`) replays the build to the current and next
  level with the same evaluator and applies only the difference to the sheet,
  profile and rows, so hand edits survive and building at level N equals
  levelling N−1 times. Characters made before builds were recorded are
  confirmed once (`POST .../level-up/confirm`) and are then levelled from a
  `seed` of their existing sheet. The browser panel is
  `public/js/systems/dnd5e/level-up-panel.js`, opened from the player sheet,
  the DM's character cards and the wizard's "Save & Level Up"; it loads the
  all-levels pack from `GET /api/system/content/build-pack?levels=all`.
- The D&D character sheet (TASK-060, CONTRACT-006) follows the Liminal Ranger
  sample's two-page layout. `public/js/dnd5e-sheet-fill.js` turns a character
  into every contract field and list; it is pure and runs in Node and the
  browser. `GET /api/characters/:id/sheet` runs it with the content pack and
  the Amber tables (claims, pools, session ledger) and never writes.
  `public/js/dnd5e-liminal-sheet.js` draws the result, editable (player sheet,
  where only CONTRACT-006 O1's hand-entered fields can be typed) or read-only
  (the "Full Sheet" View As, which the dashboards upgrade to the server's
  fill in a D&D campaign). The sheet document gains two hand-entered values,
  `field_notes` and `ledger_feats_spent` (by character_progress id).

## Public player guides

`GET /api/public/guides` lists `{ kind, id, name }` for system and universe
plugins with `content.guidePath`. `GET /api/public/guides/:kind/:id` serves
that registered file as markdown, returning 404 for unknown guides. These
read-only routes require no authentication and never resolve request values
as file paths. The guide page uses this picker when campaign guide requests
return 401 or 403; successful campaign guide rendering remains system first.

## Trust boundaries

- The browser is untrusted; all authorization decisions are enforced
  server-side in `src/middleware/auth.js` and within each route handler — the
  frontend hiding UI for a role is a convenience, not a security boundary.
- The JWT is the sole session credential; it is signed with `JWT_SECRET` from
  `.env` and carries `userId`, `username`, `isDM`, `isAdmin`, `isSuperAdmin`
  claims baked in at issuance (`generateToken`), not re-checked against the
  database per request.
- The SQLite file is trusted local storage; there is no separate database
  network boundary to secure.

## Known architectural gaps

`TASK-001`, `TASK-003` through `TASK-008`, and `TASK-010` (see
`tasks/completed/`) have resolved the gaps originally listed here —
centralized error handling, the data-access-layer question, duplicated
partial-update SQL, duplicated permission checks, the oversized
`characters.js` route file, dead legacy scripts, shared frontend
fetch/escaping utilities, the frontend ES-module migration, and the
error-handler status-code policy, respectively.

Remaining, tracked in `tasks/approved/`:

- Several oversized, multi-concern frontend files (`TASK-009`).
- Five `buildUpdateQuery`-pattern call sites found during `TASK-003` but left
  out of its scope — gear/powers/familiars sub-routes and `combats.js`
  (`TASK-011`).

## Related decisions

- `docs/decisions/ADR-001-frontend-module-migration.md` (Accepted,
  2026-08-27): native ES modules for the frontend, no bundler; see
  `TASK-008`.
- `docs/decisions/ADR-002-data-access-layer.md` (Accepted, 2026-08-27): no
  general model/controller layer; routes remain the data-access layer,
  shared logic extracted into `src/utils/` per case. See `TASK-002`.
