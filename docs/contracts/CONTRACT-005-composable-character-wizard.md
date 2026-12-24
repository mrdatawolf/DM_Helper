# CONTRACT-005: Composable character-creation wizard

Status: Approved
Approved by: Patrick
Approved date: 2026-12-23
Supersedes: CONTRACT-002 (retire on approval of this contract). CONTRACT-002's
"Data routing" rule only allowed flat, allowlisted scalar fields to reach the
server, filtered by the client. CONTRACT-004 (decision Q1) requires a nested,
server-validated `dnd5e_build` object, and decision Q2 requires Amber's
modifier inputs (no-imprint bonus, penalty shift and its justification) to
reach a server-side universe validator instead of only a client-computed
`abilityScoreModifiers` value. Everything below carries CONTRACT-002 forward
unchanged except the parts marked "(revised in CONTRACT-005)" or "(added in
CONTRACT-005)".
Related tasks: TASK-057 (this contract's deliverable); TASK-053 (implements the
new submission path); TASK-054 to TASK-056 (build on it).
Related ADRs: ADR-001, ADR-005, ADR-008.
Related contracts: CONTRACT-004 (D&D 2024 build choices), CONTRACT-003.

## Amendments

**2026-09-19 (Patrick, approved)**: added optional `shouldSkip` and
`footnote` fields to the step shape (see Required Behavior's "Conditionally
skippable steps" and Interfaces), motivated by TASK-036/`trumpArtistStep` —
a step with nothing to do given already-collected state shouldn't consume a
full step of its own. Additive and backward-compatible: existing steps that
don't declare either field are unaffected.

**2026-09-19 (Patrick, approved)**: advisory steps are folded inline into
their `relativeTo` target's own page instead of occupying their own
navigable position (see Required Behavior's revised "Advisory hooks").
Motivated by the class-recommendation advisory step
(`universe:amber:class-advisory`) being a read-only page with nothing to
click through — Patrick's framing: "if it was at the top of step 7 we
wouldn't need a read only step 6." Changes the player-visible step count and
navigation for any campaign using an advisory step; does not change any
step's own `render`/`validate`/`collect` code, which continues to assume it
is the only content on its page.

**2026-09-19 (Patrick, approved)**: added an optional static `info` field to
the step shape (see Required Behavior's "Contextual info panel" and
Interfaces), motivated by TASK-034 — the pre-cutover wizard's docked lore
panel (`Flavor`/`Mechanics`/`Consider`/`In Play`) had no equivalent in the
composed step model and was silently lost at TASK-032's cutover. Scoped to
per-step static content only (no per-field focus-triggered switching, which
the pre-cutover wizard had — deliberately not carried forward, as a
simpler mechanism judged sufficient). Additive and backward-compatible: a
step without `info` shows no panel content, not an error.

**2026-12-23 (Patrick, approved)**: `race` and `languages` join the flat
fields that `dnd5e_build` replaces (see "Rejecting unknown or forged input").
`race` is the legacy alias of `species`; `languages` is now filled from the
build's origin languages. Found during TASK-053; follows CONTRACT-004's rule
that conflicting derived fields are rejected rather than merged.

## Purpose

Character creation is currently one fixed, hand-written 6-step wizard
(`public/js/player/player-wizard-core.js`, `player-wizard-steps.js`,
`player-wizard-data.js`) built entirely around the `dnd5e` system and `amber`
universe, with no seam for a different system, a different universe, or no
universe at all. This contract specifies how the wizard is composed from
independent **System-contributed steps** and **Universe-contributed steps**
for whatever system/universe a campaign has selected, so that adding a new
system or universe (per ADR-005's code-defined-plugin model) does not require
rewriting the wizard.

This is a design contract, not an implementation. Per this repository's
process, an implementation task is created and separately approved once this
contract itself is accepted.

## Migration note (from CONTRACT-002) (added in CONTRACT-005)

Wizard steps, ordering, skipping, advisory folding, the info panel and the
host-owned review step are unchanged from CONTRACT-002. What changes:

- **Submission.** A system or universe may now declare *structured submission
  fields*: named, nested objects sent to the server intact and validated and
  resolved there. Flat fields keep CONTRACT-002's allowlist behaviour. See the
  revised "Data routing" below.
- **Derived values.** When a structured field is present, the server, not the
  client, computes the results derived from it (for D&D: final ability scores,
  proficiencies, HP and the rest listed in CONTRACT-004).
- **Errors.** A validation failure from the server can now be routed back to
  the step that owns the failing choice.
- **Advisory target.** The Amber class advisory's `relativeTo` target moves
  from `system:dnd5e:class-selection` to the new class-options step, and the
  class cards' minimum-score warnings move with it, per CONTRACT-004 Q2. The
  advisory *rules* are unchanged; only the worked example's target changes.

Wizards and campaigns that declare no structured fields behave exactly as
under CONTRACT-002.

## Migration note (from CONTRACT-001, carried forward from CONTRACT-002)

TASK-029 (wizard host), TASK-030 (dnd5e steps), and TASK-031 (Amber steps)
were implemented and reviewed against CONTRACT-001 before this contract
existed. Their actual step logic is correct and does not need to change —
what CONTRACT-001 got wrong was only *where the browser loads that logic
from*. Under this contract:

- TASK-030's `src/systems/dnd5e/wizard-steps.js` and TASK-031's
  `src/universes/amber/wizard-steps.js` are relocated to the browser-loadable
  paths this contract's Interfaces section defines below, with their module
  syntax converted from CommonJS (`require`/`module.exports`) to native ES
  modules (`import`/`export`) — this conversion is mechanical only: their
  render/validate/collect logic, step shape, and every DOM call (which
  already assumes a browser `container`) are unchanged. CommonJS syntax
  itself cannot run in a browser regardless of which APIs it happens to
  call, so this step is required, not optional.
- The `abilityScoreModifiers` shared-state mechanism and the host-owned
  `host:review` step that TASK-029/030/031 designed to fill gaps CONTRACT-001
  left open are carried forward and formalized below, so a future third
  system/universe has a documented interface to build against instead of
  re-discovering them.
- TASK-032 must be revised to implement against this contract instead of
  CONTRACT-001 before work resumes.

## Scope

### Included

- How a campaign's selected system and universe each contribute one or more
  named steps to one composed wizard flow.
- How step ordering is determined for a given system/universe pairing.
- How each step's collected data is routed to its correct destination
  (universal `characters` columns, the system's extension document, or the
  universe's extension document — the same three-way split
  `src/routes/characters/index.js` already performs on `POST`/`PUT`).
- How the wizard behaves when a campaign has a system but **no** universe
  (homebrew).
- The specific worked decomposition of the *existing* `dnd5e` + `amber`
  wizard into this model, since it must keep working unchanged.
- Where today's cross-cutting logic (Amber's imprint/order-chaos values
  currently influencing D&D class *recommendations*) belongs under this
  model.
- **How the browser-facing wizard actually loads each system's/universe's
  real step implementations**, given no build pipeline exists (ADR-001) and
  step definitions contain functions, not serializable data. CONTRACT-001
  omitted this; it is the reason this contract exists.
- **Structured submission fields (added in CONTRACT-005)**: how a system or
  universe declares a nested submission object, how the host merges it, how the
  server validates and resolves it, how unknown or forged input is rejected, and
  how failures map back to a step.

### Excluded

- Writing the actual composed-wizard implementation (a follow-up task).
- Relocating universe/system *content* (lore text, class tables, field
  labels) — that already lives behind `/api/universe/content/wizard` and
  `/api/system/content/wizard` (TASK-025, TASK-030) and is unaffected by this
  contract; only step *behavior* (render/validate/collect functions) is in
  scope here.
- A second real system or universe wizard (no FASERIP or homebrew wizard is
  built here) — the worked example is `dnd5e`+`amber`; the one edge case
  considered is `dnd5e` with no universe.
- Any change to `src/systems/dnd5e/` or `src/universes/amber/`'s existing
  server-side manifest keys (`sheet`, `dice`, `character`, `shadows`, `seed`,
  `content`, etc.) beyond removing the unworkable `steps` key CONTRACT-001
  added to them.

## Actors

- **Player**, creating a character within a specific campaign (which fixes
  the system and universe for the whole wizard session).
- **System step module** (a native ES module at a fixed, convention-based
  browser path — see Interfaces), contributing steps that collect
  system-owned character data (e.g. ability-score assignment, class
  selection, D&D-specific fields).
- **Universe step module** (same shape, its own fixed path), contributing
  steps that collect universe-owned character data (e.g. Amber's
  Order/Chaos, blood purity, imprint) and advisory hooks (see Required
  behavior).
- **Wizard host** (`public/js/player/player-wizard-host.js`, already built
  under TASK-029), which has no built-in knowledge of any specific system or
  universe — it only knows how to sequence and render whatever steps it's
  given, and which two module paths to dynamically `import()` for the active
  campaign.

## Inputs and outputs

- **Input**: the active campaign's `system_id`/`universe_id` (already
  resolvable client-side via the existing campaigns endpoint used for
  branding, and server-side via `getSystemForCampaign`/
  `getUniverseForCampaign`), and each contributed step's own
  render/validate/collect functions, loaded from their browser module path.
- **Output (revised in CONTRACT-005)**: one `POST /api/characters` (and, for
  edits, `PUT /api/characters/:id`) request body containing:
  - the flat fields each step collected, filtered to the fields the server
    recognizes (`UNIVERSAL_CHARACTER_UPDATE_FIELDS`, the active system's
    `sheet.fields`, the active universe's `character.fields`), exactly as
    under CONTRACT-002; and
  - on `POST` only, each structured submission field declared by the active
    system or universe (for example `dnd5e_build`, `amber_build`), sent intact.

  The three-way field-ownership split for flat fields is unchanged. Host and
  step bookkeeping fields (for example `abilityScoreModifiers`) are never sent.
  `PUT` does not accept structured fields; advancement uses CONTRACT-004's
  separate level-up command.

## Preconditions

- The player's active campaign has a resolvable system; a universe is
  optional (a homebrew campaign has none, per TASK-025).
- The active campaign's `system_id` (and `universe_id`, if any) are known to
  the browser before the wizard opens, so it can compute the module paths to
  dynamically import.

## Required behavior

**Step contribution.** A system contributes its steps via a native ES module
at `public/js/systems/<system_id>/wizard-steps.js`, exporting a `steps` array;
a universe does the same at `public/js/universes/<universe_id>/wizard-steps.js`.
Each step definition is `{ id, title, order, relativeTo?, shouldSkip(wizardState)?, footnote(wizardState)?, info?, render(container, wizardState), validate(wizardState), collect(wizardState) -> fieldsObject }` —
`shouldSkip`/`footnote`/`info` are optional additions per the 2026-09-19 amendments (see Required Behavior) —
deliberately the same shape for both axes, so the wizard host treats a system
step and a universe step identically; only which module contributed it
differs. (This is TASK-029's actual implemented shape, one field richer than
CONTRACT-001's original description: `order` and optional `relativeTo` were
always required for step ordering and advisory placement, just left implicit
in that contract's prose instead of stated in the shape itself.)

**Step ordering.** The wizard host builds its **navigable** step sequence by
concatenating the system module's and universe module's non-advisory `steps`
(universe steps omitted entirely when no universe is selected), ordered by
each step's own numeric `order` field, first-come-first-served (system steps
before universe steps) on ties — this lets a system or universe interleave
its steps around the other axis's steps where that produces a better flow,
without the wizard host needing to know why. A system must contribute at
least one step; zero steps is a configuration error surfaced clearly, not a
silent empty wizard. Advisory steps (see below) are not part of this
navigable sequence — they attach to a step within it rather than occupying
their own position.

**Data routing (revised in CONTRACT-005).** Each step's `collect()` returns a
plain object of field → value pairs; the wizard host does not interpret these
fields itself beyond merging them into shared `wizardState`. There are two
kinds of submitted field.

*Flat fields* (unchanged from CONTRACT-002). On submission, the caller (the
integration code wiring the host to the real `POST`/`PUT` endpoints) filters
the merged `wizardState` down to fields the active system/universe/universal
field lists recognize. The server-side split (`characters/index.js`) routes
each one, exactly as it does for regular edits.

*Structured fields* (added in CONTRACT-005). A system or universe may declare
one or more structured submission fields by name. Each is a single top-level
key whose value is a plain JSON object, for example `dnd5e_build` (shape in
CONTRACT-004) or `amber_build` (below).

- **Declaring.** The plugin's server manifest names its structured fields and
  provides the server-side validator/resolver for each (see Interfaces). The
  browser integration learns the same names from the system/universe content
  endpoints, so the browser and server agree without the host knowing any
  specific system. A field name belongs to exactly one plugin; two plugins
  declaring the same name is a configuration error.
- **Merging.** The host's shallow merge is unchanged. A step that contributes a
  structured field returns the *complete current object* from `collect()`
  every time, so it replaces the previous value in full. A step must never
  return a partial structured object expecting a deep merge. Only one step per
  wizard should own a given structured field; if several steps build parts of
  one object, the owning plugin keeps the in-progress object in its own draft
  and each of its steps returns the whole object.
- **Sending.** Structured fields pass the client filter intact, by name. The
  client does not inspect or prune their contents.
- **Server resolves; client previews.** The server validates each structured
  field against the campaign's own content and computes every result derived
  from it. The client may compute the same values to show the player a preview
  (including `abilityScoreModifiers`), but nothing the client computes is
  trusted. For D&D, when `dnd5e_build` is present the server computes the final
  ability scores, saves, skills, proficiencies, features, feats, spells, HP and
  hit dice, as CONTRACT-004 specifies.
- **Order of resolution.** The universe's structured field is resolved first,
  giving the universe's ability-score modifiers. The system then computes its
  own scores (base + system increases, with the system's own caps) and adds the
  universe modifiers afterwards, as CONTRACT-004 Q2 decided. A system resolver
  receives the universe modifiers as a plain object keyed by its own stat keys
  and never reads universe-specific fields; with no universe, every modifier is
  zero.
- **Rejecting unknown or forged input.**
  - A structured field not declared by the active system or universe is
    rejected (400).
  - Keys inside a structured object that its declared shape does not define are
    rejected (400), not ignored.
  - When a structured field is present, flat fields that duplicate what it
    derives are rejected (400) rather than letting merge order decide. For
    `dnd5e_build` these are the six ability-score fields, `max_hp`,
    `current_hp`, `level`, `class_type`, `subclass`, `species` (and its legacy
    alias `race`), `background`, `size` and `languages`; the server fills
    those itself (`race` and `languages` added 2026-12-23, see Amendments). A duplicated field is rejected
    even when its value matches the server's (decision 1).
  - Unknown content IDs or a stale content revision fail without substituting
    another entry, per CONTRACT-004.
- **One transaction.** Resolution happens before any write. A failure in any
  structured field writes nothing, and the existing creation transaction
  commits everything on success.

*The Amber structured field.* `amber_build` carries the Amber choices that
today exist only in the browser draft and cannot be reconstructed from the
stored flat fields:

`{ version: 1, noImprintBonus, penaltyShift, penaltyJustification }`

- `noImprintBonus`: one of the system's stat keys, required when the character
  has no imprint, otherwise must be null.
- `penaltyShift`: null, or one of STR, DEX, CON, CHA, allowed only with an
  Advanced or Master Logrus imprint.
- `penaltyJustification`: required non-empty text when `penaltyShift` is set,
  otherwise null.

The existing flat Amber fields (`order_chaos_value`, `blood_purity`,
`pattern_imprint`, `pattern_type`, `logrus_imprint`, `broken_imprint`,
`shadow_origin_id`, `amber_flaws` and the rest) stay flat and are stored as
before. The Amber resolver reads them together with `amber_build`, checks they
are consistent (for example a `noImprintBonus` with a Pattern imprint is
rejected), and computes the ability-score modifiers using the same rules as
today's browser `calculateAbilityScoreModifiers`. The resolver stores the three `amber_build` values in the Amber extension
document, so the modifiers can be recomputed later, for example at level-up
or when a DM reviews the character (decision 2).

**Mapping a failure back to a step (added in CONTRACT-005).** The server's
error body keeps the existing `{ error }` shape and may add `code`, `field`
(the structured or flat field name) and `choiceId` (CONTRACT-004). On a failed
submission the host asks each step, in navigation order, whether it owns the
error, using the step's optional `ownsSubmissionError(errorBody, wizardState)
-> boolean`. The host moves the player to the first step that returns true,
shows the message there, and keeps every other collected value. If no step
claims it, the message is shown on `host:review`. A step that declares no
`ownsSubmissionError` never claims an error. This is additive: existing steps
are unaffected.

**No universe selected.** When no universe is active, the host loads only
the system's step module — the wizard functionally degrades to whatever
that system alone defines (e.g. "assign ability scores, pick a class" for
`dnd5e`), with no lore-flavor steps and no advisory panel. This must not
error; the system's own steps must be able to stand alone.

**Advisory hooks (revised 2026-09-19 — see Amendments).** A universe may
contribute an **advisory step** attached to a named step (declared via
`relativeTo: { step: 'system:dnd5e:class-options', position: 'before' }`;
revised in CONTRACT-005 from `system:dnd5e:class-selection`, see below)
that reads the wizard's already-collected shared state to render *read-only
guidance*, rather than altering that step's own options or highlighting
logic. A system must never modify its own behavior based on which universe
(if any) is active — that would recreate the cross-plugin coupling ADR-005
eliminates. An advisory step whose `relativeTo` target isn't present in the
active system's steps is silently omitted, not an error.

*Advisory target in the D&D + Amber pairing (revised in CONTRACT-005).*
CONTRACT-004 Q2 moves D&D class selection to order 21, before ability scores
(30). The Amber class advisory reads assigned scores, so its target becomes the
D&D class-options step (order 50, proposed id `system:dnd5e:class-options`),
where the player can still go Back to change class. The class cards' own
minimum-score warnings (`classGateStatus`) also need scores, so they are shown
at class options (or at abilities, 30), not on the class card at 21. This is a
change of target and placement only; the advisory rules above are unchanged.

An advisory step is **not its own page the player navigates through** — the
host renders its `render()` output inline within its target step's page
(before or after the target's own `render()` output, per `position`), and
folds its `validate()`/`collect()` into the same `next()` call as its
target, invisibly to both. Neither the target step nor the advisory step is
aware this folding happens; each is written exactly as if it were the only
content on the page. This was originally a separate navigable step (see
CONTRACT-002's initial text and CONTRACT-001 before it) — changed because a
purely informational page with nothing to click past is worse UX than the
same information shown where the actual decision happens. An advisory step
may itself declare `shouldSkip`; when true, its content is simply omitted
from the target's page for that render (the target still renders normally).

**Shared ability-score modifiers (discovered during TASK-030/031).**
CONTRACT-001 didn't name a mechanism for a universe's attribute choices
(e.g. Amber's Order/Chaos, imprint, blood purity) affecting the *submitted
value* of a system-owned ability score, as opposed to merely recommending a
class. This is the one narrow, explicit exception to steps not reading each
other's data: a universe step's `collect()` may set an optional, well-known
`wizardState.abilityScoreModifiers` field — a plain object keyed by the
system's own stat keys (e.g. `{STR, DEX, CON, INT, WIS, CHA}` for `dnd5e`) —
which a system's own ability-score step reads (defaulting every key to zero
when absent or no universe is active) and adds to its raw assignment to
produce the submitted, "effective" score. Once published this way, those
effective scores are the system's own canonical values for the rest of the
wizard (including that system's own class-gating logic) — a system step
never reads Amber-specific or any other universe-specific field directly.

*(Revised in CONTRACT-005.)* `abilityScoreModifiers` remains a browser-only
preview mechanism and is never submitted. When the active system declares a
structured build field, the authoritative scores are those the server computes
from the universe's structured field and the system's build (see "Data
routing"). The browser preview and the server result must agree for the same
inputs; a disagreement is a bug, and the server's value wins.

**Review step (discovered during TASK-029).** CONTRACT-001 didn't assign
ownership of a final review/summary step to either axis, since it belongs to
neither. The wizard host owns a fixed, built-in final step (`host:review`)
appended after every contributed step, rendering a generic summary of
collected `wizardState` and contributing no fields of its own. Neither a
system nor a universe module needs to (or should) contribute its own review
step.

**Conditionally skippable steps (added 2026-09-19).** A step may declare an
optional `shouldSkip(wizardState) -> boolean`, evaluated by the host
immediately before that step would be shown (in either navigation
direction) — if it returns true, the host advances past it without
requiring a player action, exactly as if the step didn't exist for this
session. This exists for steps whose relevance depends on state collected
earlier in the same wizard run (unlike a universe simply not being present,
which is known up front) — e.g. a Trump Artist step that has nothing to
offer a character who doesn't meet the eligibility threshold computed from
already-collected ability scores. A step may also declare an optional
`footnote(wizardState) -> string|null`, evaluated for every step regardless
of whether it was shown or skipped; the host collects all non-null
footnotes and makes them available to `host:review` to render as a distinct
"notes" section, separate from the plain field summary. Both fields are
optional and additive — a step declaring neither behaves exactly as before
this amendment.

**Contextual info panel (added 2026-09-19).** A step may declare a static
`info: { title, flavor?, mechanics?, consider?, inPlay? }` object. While that
step is active, the host's docked info panel shows these sections (mirroring
the pre-cutover wizard's four labeled sections), falling back to a neutral
default when a step declares no `info`. This is deliberately per-step only —
there is no per-field focus-triggered switching within a step, unlike the
retired pre-cutover mechanism; a step needing to highlight something about a
specific field should say so in its own `render()`-produced UI, not through
this panel.

## Postconditions and invariants

- *(Revised in CONTRACT-005.)* Flat fields produce the same server-side result
  as the manual character-creation/edit path: universal fields written to
  `characters`, system fields to the system's extension document, universe
  fields (if any) to the universe's extension document. A structured field
  produces the results its owning plugin's contract specifies (for D&D,
  CONTRACT-004's persistence mapping), written in the same creation
  transaction.
- *(Added in CONTRACT-005.)* No value the client computes from a structured
  field is stored as authoritative. A failed submission writes nothing.
- Removing a universe from a campaign (hypothetically) must not require any
  system step to change; removing/replacing a system must not require any
  universe step to change. Steps from one axis never read the other axis's
  internal state directly — only the shared `wizardState` object built from
  already-collected step outputs, and only through the declared advisory
  mechanism or the shared `abilityScoreModifiers` field.
- The existing `dnd5e`+`amber` wizard's player-visible flow (same fields
  collected, same validation messages) is unchanged after this model is
  implemented — this contract is a re-composition of existing behavior, not
  a redesign of it. *(Revised in CONTRACT-005:* except where CONTRACT-004
  deliberately changes it: the new class, background, species, class-options
  and spells steps, and the advisory's new target.)

## Failure behavior

- A step whose `validate()` returns a message blocks advancing.
- A system module declaring zero steps surfaces as a clear error rather than
  a silent empty wizard.
- An advisory step whose `relativeTo` target doesn't exist in the active
  system is silently omitted rather than erroring.
- If a system or universe's browser step module fails to load (network
  failure, missing file), the wizard must surface a clear error rather than
  silently rendering nothing — this case did not exist under CONTRACT-001's
  original same-process CommonJS model and is new to this contract's
  network-loaded module approach.
- *(Added in CONTRACT-005.)* A structured-field validation failure returns 400
  with `{ error }` and, where known, `code`, `field` and `choiceId`; the host
  routes it to the owning step (see "Mapping a failure back to a step"). An
  undeclared structured field, an unknown key inside one, or a duplicated
  derived flat field is a 400 that names the field. A broken server content
  pack is a configuration error (500 with a clear message), not blamed on the
  player.

## Interfaces

- **System step module**: a native ES module at
  `public/js/systems/<system_id>/wizard-steps.js`, exporting `steps` (array,
  shape above). The wizard host loads it via
  `import(`/js/systems/${systemId}/wizard-steps.js`)`, using the active
  campaign's `system_id`. This file is a native ES module (`import`/`export`,
  not `require`/`module.exports`) containing ordinary browser DOM code with
  no Node-only API calls — the same file is importable from a Node test via
  dynamic `import()` (already proven by this project's own
  `player-wizard-host.test.js`), so no separate server-side copy is needed
  or should be created.
- **Universe step module**: the same shape at
  `public/js/universes/<universe_id>/wizard-steps.js`, loaded via
  `import(`/js/universes/${universeId}/wizard-steps.js`)` only when a
  universe is active.
- `src/systems/<id>/index.js` / `src/universes/<id>/index.js` (the
  server-side CommonJS manifests) do **not** hold a `steps` key under this
  contract — CONTRACT-001's addition of that key is removed. The browser
  resolves step modules purely from the campaign's already-known
  `system_id`/`universe_id` and the fixed path convention above; nothing
  server-side needs to enumerate step functions.
- *(Revised in CONTRACT-005.)* `POST /api/characters` additionally accepts the
  structured fields declared by the campaign's active system and universe.
  `PUT /api/characters/:id` is unchanged and rejects structured fields. Response
  shapes are unchanged, apart from the optional error properties above.
- *(Added in CONTRACT-005.)* **Server declaration.** A system or universe
  manifest may declare structured submission fields, proposed as
  `submission: { <fieldName>: { resolve(context, value) } }`. For a universe,
  `resolve` returns at least `{ abilityScoreModifiers }` (all stat keys, zero
  where unaffected) plus any universe records it writes. For a system,
  `resolve` receives those modifiers in its context and returns the records to
  write. Resolvers throw a validation error carrying `field`, `code` and
  `choiceId`; they do no writes themselves. The exact names are for TASK-053 to
  settle within this shape.
- *(Added in CONTRACT-005.)* **Browser declaration.** The system and universe
  content endpoints expose the names of their structured fields, so the
  integration code can pass them through the client filter without a
  hard-coded per-system list.
- *(Added in CONTRACT-005.)* **Step shape.** Steps gain an optional
  `ownsSubmissionError(errorBody, wizardState) -> boolean`.

## UX expectations

- Consistent with ADR-001 (no build pipeline, static HTML + ES modules): step
  definitions are plain JS objects with functions in ordinary static files,
  not a templating DSL and not a bundled artifact.
- The step counter, back/next controls, and modal chrome are host concerns
  (already built in TASK-029), unaffected by how many steps a given
  system/universe pairing contributes.
- Advisory panels render additively — never replace or disable a system
  step's own controls.

## Validation requirements

- *(Revised in CONTRACT-005.)* For flat fields, an implementation must prove
  the client filter sends the same flat fields as before for the same user
  inputs, through the real browser module-loading path described in Interfaces
  (not just the host and step logic exercised directly in Node). The request is
  no longer byte-identical to the CONTRACT-002 wizard, because it now carries
  structured fields and omits the derived flat fields they replace.
- *(Added in CONTRACT-005.)* Both worked examples below must pass end to end:
  the request body shown is accepted and the server stores the results shown.
- *(Added in CONTRACT-005.)* Tests must cover: an undeclared structured field;
  an unknown key inside `dnd5e_build` and inside `amber_build`; a duplicated
  derived flat field; an inconsistent `amber_build` (for example a
  `noImprintBonus` with a Pattern imprint, or a `penaltyShift` with no
  justification); a forged final score in the body; a structured field sent to
  `PUT`; nothing written on any failure; and a failure routed to the step that
  owns its `choiceId`.
- Must include an automated test simulating a `dnd5e`-with-no-universe
  campaign producing a valid character with none of Amber's fields present,
  also through the real dynamic-import path.
- Must prove a missing/failed step-module load surfaces a clear error (see
  Failure behavior), since this failure mode is new under this contract.

## Worked examples (added in CONTRACT-005)

These follow CONTRACT-004's worked examples. Content IDs and `selections` keys
are illustrative; TASK-052's pack defines the real ones.

**Human Sage Wizard, no universe.** The browser sends:

```json
{
  "name": "Elowen",
  "backstory": "A sage from the river towns.",
  "dnd5e_build": {
    "version": 1,
    "contentRevision": "<pack revision>",
    "classId": "srd:class:wizard",
    "backgroundId": "srd:background:sage",
    "speciesId": "srd:species:human",
    "baseScores": { "STR": 8, "DEX": 14, "CON": 13, "INT": 15, "WIS": 12, "CHA": 10 },
    "backgroundIncreases": { "INT": 2, "WIS": 1 },
    "selections": { "<choice-instance id>": ["<option id>"] }
  }
}
```

No ability-score, HP, class, species or background flat fields are sent. With
no universe, every universe modifier is zero. The server computes scores
8/14/13/17/13/10, INT/WIS saves, Arcana and History, HP 7 and hit dice 1d6,
writes them in one transaction, and fills `class_type`, `species` and
`background` from the content names. If the body also carried
`"intelligence": 17`, the request would fail with 400 naming `intelligence`,
even though the value matches.

**Same build with Amber.** The browser adds the flat Amber fields and the
Amber structured field:

```json
{
  "order_chaos_value": 50,
  "blood_purity": "None",
  "pattern_imprint": 0,
  "logrus_imprint": null,
  "broken_imprint": 0,
  "amber_build": {
    "version": 1,
    "noImprintBonus": "INT",
    "penaltyShift": null,
    "penaltyJustification": null
  }
}
```

The Amber resolver runs first: blood purity None gives STR +1 and the no-imprint
bonus gives INT +1, so the modifiers are STR +1, INT +1, all others 0. The D&D
resolver computes its own scores (8/14/13/17/13/10, within the D&D cap of 20)
and then adds the modifiers: 9/14/13/18/13/10. HP stays 7 because CON is
unchanged. The browser's `abilityScoreModifiers` preview shows the same values
but is not sent. If `amber_build` were missing `noImprintBonus` for this
no-imprint character, the request would fail with 400 and `field:
"amber_build"`, and the Amber attributes step, which claims errors for
`amber_build`, would be shown with the message.

**A routed failure.** If the Wizard skill choice held three skills, the server
returns 400 `{ "error": "Choose exactly 2 distinct options for Wizard skills.",
"code": "choice_count", "field": "dnd5e_build", "choiceId": "<wizard L1 skill
choice id>" }`. The class-options step claims choice IDs from the class's
choices, so the host returns the player there, with every other value kept.

## Human decisions (2026-12-23)

Patrick answered the draft's three open questions:

1. **Duplicated derived fields are always rejected.** When a structured build
   is present, a derived flat field such as `intelligence` is rejected even if
   its value matches what the server computes.
2. **The `amber_build` values are stored** in the Amber extension document.
3. **Trump Artist eligibility stays browser-only** for now. The server does not
   enforce the INT + WIS threshold under this contract.

## Open questions

None outstanding. CONTRACT-002's own open questions were all resolved before it
was approved and are not carried forward.
