# WO-047 — Damage you can read, opened from a shelf: health, damage and critical hits over the scene's fire tools, numbers that float off a hit, overlap or push one another aside and grow for a critical one, health bars and layers that switch, the shooting order's three boarded readings made true, and two demo scenes beside The Twenty

**Model:** any capable model; state the model and effort actually run
(07-execution-guide.md §Model-specific notes). The order is written for the
operator's Codex capacity (WS-003 rule 9): the executor and its workers on
the instance's `default` worker for Codex, which `npm run worker -- list`
prints. The attended phrases on either host and `drive: WO-047 --host codex`
are admitted.
**Effort:** executor xhigh; verifier xhigh; reviewer xhigh.
**Track:** delivery
**Release classification:** none; a target order records no launchpad release.
**Repository:** dotln-angular @ b6e47f16bf8a1f7a31bb70282ca72ed615c029d5
**Target release classification:** minor
**Target release notes:** reviewed
**Review ladder:** paired
**Recommended placement:** the head of the sequence, beside WO-040, which
works in the studies and shares no file with it. The order holds twelve
criteria, two more than the count product 07 asks a pass to justify. One
verification can hold them because the order is one design with one outcome
on one page: three of the twelve are the house's fixed criteria (the use
session, the rounds and the gates), and each of the other nine is one
behaviour with its command, its rows and a control, most of them settled by
one project's unit tests.
**Cost:** adds to `libs/shared/scene-engine` the modules `events.ts` and
`vitals.ts` with their specs and extends `types.ts`, `simulation.ts`,
`interpreter.ts`, `projectiles.ts`, `metrics.ts`, `hash.ts` and
`public_api.ts`; adds to the scene feature the mapper `floating-labels`, the
painters `label-painter.ts` and `vitals-painter.ts`, the composites
`layer-switches` and `demo-shelf`, the injectable `scene-layers.ts` with its
kit, a second scene schema `scene-v1.schema.json`, two scene definitions
with their bundled compositions and two known outcomes; gives `aifg-a:161`
three parameters; adds messages to `apps/dotln/public/i18n/en.json` and the
testing copy `scene-en.json`; e2e cases, regenerated scene baselines and two
new ones; the documents `scene.md` and `scene-rules.md`; about 70 source
files, an estimate. Adds no rail tool, no transform kind, no runtime
dependency and no tool script. Removes the unpicked design candidate.
Wall-clock: about 10 h 0 min to 16 h 0 min of executor work plus the design
rounds and the fixed cycle, the planner's estimate from WO-015, WO-036 and
WO-037 and no measure; unknown until run. Recurring work added to the
target's gate: three engine and feature spec files, about ten e2e cases and
two baselines; the gate's time before is 0 h 6 min for the plain selection
as WO-037's final review recorded it, and after is unknown until run: the
executor records both selections' times from the gate's rows in the
decisions. Context bytes: 146,929 bytes of engine TypeScript and 199,555
bytes of scene TypeScript, templates and Sass at `b6e47f1` (excluding specs
and stories), `scene.md`, `scene-rules.md`, WS-003, WS-001's rules and
design rules, this order; about 500 KB for the executor, an estimate.
Commands added in the target: none. Tokens: unknown until run. Steps: 23.
Re-mints: none. Refutations paid: this pass's receipt.
**Nomination provenance:** the operator's directions of 2026-11-30 in the
planning session: an order beside the research-style Codex orders that adds
depth to the scene (ignored capture
`docs/intake/notes/planning-2026-11-30-scene-cool-stuff.md`, SHA-256
`c0dc265f609016e2dd1b072c684a4e101dc1d425a2f1b8c9d0aff003667e9764`); the app
as tech demos whose toolbox keeps growing
(`planning-2026-11-30-tech-demos-toolbox.md`, SHA-256
`7b19b3abdf523c44c3b4bb00c7d4c08080d391f99176a8e8ceaa00065a5275c5`); the
example of damage numbers that float, crowd and grow for a critical hit
(`planning-2026-11-30-scrolling-combat-text.md`, SHA-256
`40164a1a276669c75e25624c3abceb9e9cfe5a70f5fb8f331ec0620ed8a84d79`); and the
dispatch asking for a very large order for a day of Codex capacity
(`planning-2026-11-30-upstream-and-codex-queue-order.md`, SHA-256
`432cff55974ea5c33a649c75667cb91fc9c2862395967442c545d76164c81d04`). The
2026-11-09 pass declined a third scene order until its subject was named;
this is that subject. Register rows `FUP-77ba3fe3d5a6fc0f` (WO-037-D011),
`FUP-3f5051167d23c0bb` (WO-037-D012) and `FUP-7c72e1e00b37587e`
(WO-037-D013) are allocated here. Planner-synthesized by the
[2026-11-30 pass](../planning/passes/standard-pass-v1-5-1-scene-toolbox-2026-11-30.md),
which cut it as one design from a larger first draft (D3). Opaque
identifier, not a priority.
**Depends on:** WO-036 merged (hard: the field steps and the walls the
Gauntlet scene carries) and WO-037 merged (hard: the launcher, bullets, hits
and knockout the damage model extends, the text layer's hit rows, the fire
view and the rail's `fight` group).
**Workstream:** WS-003

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-036",
    "relation": "hard",
    "reason": "the field steps, walls and routes the Gauntlet scene carries and the geometry a bullet stops at"
  },
  {
    "workOrderId": "WO-037",
    "relation": "hard",
    "reason": "the launcher, bullets, hits, knockout and re-forming the damage model extends, with the text layer's hit rows, the inspector's fire view and the rail's fight group"
  }
]
<!-- dotln-dependencies:end -->

**Cites (read these sections):** `docs/workstreams/WS-003-scene-toolbox.md`
(the rules and §Layout); `docs/workstreams/WS-001-dotln-angular.md` (house
rules 1, 5, 9, 12, 14, 15, 18, 21, 24, 25, 26, 28, 29 and 30; §The app and
its sub-apps: the design rules G1 to G6, the operating rules I1 to I3,
§Design direction); `docs/repositories/dotln-angular.md` (§Run the app and
its checks, §Registered gate, §The soldier scene, §Publish a change); the
target's `docs/dev-reference/architecture/scene.md` and
`docs/ai-reference/scene-rules.md`; WO-037's Design in this launchpad and
its decisions D011 to D014 in the target's
`docs/dotln/evidence/WO-037/decisions.md`.

**Objective:** (the operator's session, WS-001 rule 24) the operator opens
the scene and a shelf offers two scenes beside The Twenty, each with a line
on what to watch and a line on what to try. They open **Numbers**: three
shooters fire across a range and a number lifts off each piece that is hit,
an ordinary hit small and quick, a critical hit larger and slower to fade.
Ordinary numbers overlap and a critical one keeps the rest clear of it; they
switch the placement to push and then to overlap and watch the same volley
stack differently; they change the size and the stay of the numbers; they
switch the numbers off and on again. Health bars drain over the pieces that
are hit, the text layer lists each hit with its amount and says which were
critical, and a piece at zero goes down with its squad closing up. They
raise the critical chance in the fire view and the big numbers come more
often; with the pieces still firing they open the fire view again and it
shows what the pieces are doing, and a change to the rate leaves their
target alone. They open **Gauntlet**, the walls, routes and volleys of the
earlier orders as one prepared scene, and the numbers fly there too. Back in
The Twenty their saved compositions are as they left them. What the operator
learns is whether numbers and health make a volley worth watching and which
placement they want; what they decide is the default placement and which
planned item of WS-003 comes next.

**Observed gap (checked 2026-11-30 at `b6e47f1`):** a hit carries no amount:
`scoreHit` in `projectiles.ts` increments `hits`, and a unit has neither
health nor a way to lose it; nothing in the engine draws a critical hit, and
the seed drives only Wander (`wanderSeed` in `createSimulation`). The frame
holds no events: `SceneFrame` carries units, routes, rays, bullets and
`impacts`, marks that last fourteen frames, so a painter has nothing to hang
a number on. One layer can be switched, Show search, by a checkbox in
`unit-inspector.html`. The page offers one scene: `provide-scene-feature.ts`
provides `scene-twenty.json`, whose `scene-v0.schema.json` fixes twenty
units, and no preset exists. Three boarded readings of WO-037 stand: Down
units reads zero while the shooters are selected (D011), a knockout setting
counts every hit since the run began (D012), and the fire view opens on its
defaults and an Apply then drops the target (D013).

**Design:**

- **One design.** The outcome is damage the operator can read, opened from a
  shelf. Everything here serves it and nothing is a part with criteria of
  its own. The steps run in the order a build needs: the feed, the damage
  model, the labels, the layers, the scenes, the shelf.
- **New state is inert until a step asks for it.** Every field this order
  adds to a unit, the state or the frame has a default under which the
  engine does what it does at the base, so a composition saved before this
  order replays to the same frames and the three existing known outcomes
  keep their `hashes`. `hashFrame` folds in a unit's health only once the
  unit has lost some, as it folds in bullets only where there are any; a
  unit at full health hashes as it did at the base. New fields are optional
  or defaulted wherever a study under `libs/features/tools/src/lib/studies`
  builds engine state, so no study file changes.
- **The feed.** `SceneEvent` is a discriminated union in `types.ts` whose
  members carry the tick, the unit, a position and numbers only.
  `SimulationState.events` and `SceneFrame.events` hold the events of a
  fixed window of recent ticks, so one frame is drawable with no history and
  a restart or a replay shows the same labels. The feed is for drawing and
  for the text layer, and the engine never reads it back: its window is a
  display constant that changes no run and is not hashed, at least as long
  as the longest stay the label options allow with a critical label's
  factor, the options' bounds being derived from it; and `isAtRest` does
  not read it: a run is at rest when its simulation has no work left.
  The page's own pause is what waits for a label: `SceneFacade` holds its
  pause while a label of a layer that is switched on is still inside its
  stay, so no label is left hanging, and with the layers off it pauses as
  it does at the base. A hit that carries no damage raises no label, so a
  composition saved before this order pauses on the tick it paused on
  before. `scoreHit` emits a hit with its
  amount and whether it was critical, and a unit going down emits a down.
- **Health, damage and critical hits.** A unit has `health` and `maxHealth`
  (100 where its definition names none). A launcher has `damage`,
  `critChance` and `critMultiplier`; a bullet carries its damage and whether
  it is critical, decided when it is fired from a per-unit seed drawn as
  `wanderSeed` is, so a run's critical hits replay. A hit takes the bullet's
  damage from the unit's health; at zero the unit goes down by the path a
  knockout takes, and its formation re-forms. A fire step that carries no
  `damage` deals none and knocks out only by `knockout-hits`, as at the
  base. `aifg-a:161` gains `damage` (default 10), `crit-chance` in percent
  (default 20) and `crit-multiplier` (default 2), read by `applyLauncher`
  and listed in `fireParams` and `leastValues`.
- **The three carry-ins.** Down units counts the focus units that are down
  and the units their shots put down, each once, a shooter being credited
  with a unit it puts down (D011). Before Apply the fire view says that hits
  already taken count toward a knockout and how many pieces are at or past
  the count (D012). The fire view opens on the values the selected standing
  pieces share, says mixed where they differ as the speed control does, and
  a change to one setting applies without changing the target: where the
  selected pieces differ, it is recorded as one step for each group of
  pieces that share a target and settings, each carrying its own values
  with the one changed, so no piece takes another's mark (D013).
- **Floating labels.** `floating-labels.ts` is a pure mapper from the
  frame's events, the frame number and the label options to placed labels in
  field units: it holds no state, so a restart or a replay draws the same
  labels. Three placements: `overlap`, each label rises on its own path;
  `push`, one pass over the visible labels in a fixed order, by tick and
  then by roster number, lifts each label until its box meets none placed
  before it, whatever unit it belongs to; and `mixed`, the default, in which
  ordinary labels may overlap and the same pass keeps every label clear of a
  critical label's box. The boxes are the ones the painter draws: the mapper
  exports their dimensions and the painter reads them. A critical label is
  larger and stays longer by the options' factors. Under reduced motion a
  label is drawn where it stands for the frame shown and moves only when
  the operator steps.
- **What is drawn can be read.** Every hit is read in the text layer (G1),
  one entry a hit, so two hits on one unit in one tick read as two: each
  carries its amount and, for a critical hit, a word that is a message with
  named placeholders, and a unit that has lost health reads its health
  there. Health bars are a layer over the units that have lost
  health.
- **Layers.** `SceneRendererOptions` gains the set of layers to draw and
  `SceneLayerId` names them, `numbers` and `health` first. `scene-layers.ts`
  is the one injectable that holds the switches and the label options
  (placement, size and stay), persisted with the scene's persisted state
  (I1), with its test kit. The composite `layer-switches` offers them, by
  pointer and by keyboard. A layer that is switched off is not painted: the
  canvas renderer calls a layer's painter only when its id is in the set.
  Show search stays where it is.
- **Scenes beside The Twenty.** `scene-v1.schema.json` admits a roster of
  one to twenty units and a unit's `maxHealth`; `scene-v0.schema.json` and
  `scene-twenty.json` stay byte for byte, and `check-scene-fixtures.mjs`
  judges a definition by the version it declares. The page opens the scene
  `?scene=<id>` names, The Twenty by default, and an unknown id opens The
  Twenty with a notice. Saved compositions are kept for every scene and
  listed for the open scene only: the store keeps the whole array, so a
  save in one scene drops none of another's. `parseExport` already refuses
  another scene's.
- **The shelf and its two demos.** Numbers (eight units: three shooters,
  three targets standing close together, two bystanders) and Gauntlet
  (twenty units among walls, with routes and a volley), each a `scene-v1`
  definition with a bundled composition in the export form the page already
  reads. The composite `demo-shelf` lists them with The Twenty; opening one
  loads its definition and composition and plays, or waits for a step under
  reduced motion. Each demo has a known outcome that replays the very files
  the provider opens, from the seed the bundled composition carries, as
  opening it does, so what is pinned is what ships. Numbers' composition
  carries a seed other than its definition's, so a pin taken from the wrong
  one fails.
- **New meets old (WS-003 rule 4).** Health and the numbers work with the
  fire tools (a volley's hits carry amounts, criterion 3 and criterion 5),
  with a knockout's re-forming (a piece at zero health leaves its formation,
  criterion 3) and with saved runs (criterion 2). The scenes work with
  saved compositions and with the tool request (criterion 8).
- **`scene.facade.ts` gains wiring and no new responsibility.** The layers,
  the scene list and the shelf each live in their own injectable, mapper or
  composite beside it.
- **Design brief and the first pair** (WS-001 rule 25, at the operator's
  sizes, rule 29): the field stays the subject and the chrome recedes. A:
  the shelf and the layer switches sit in the transport row beside the field
  tools; B: they sit in a strip at the top of the right column above the
  rail. One variable, where the two new controls live; both rendered at
  about 2080 by 1460 and at 360, read at 3840 by 1620; A then B with the
  round named. The rounds continue until the operator says the process is
  done, and the rejected implementation leaves the code when its round is
  decided. If the operator delays the rounds, declines a round, ends them
  without a pick or leaves a pair unanswered by handoff, the order ships the
  last candidate picked, or A where none was, removes the other
  implementation with its screenshots and record kept, and carries the
  rounds as this order's own follow-up (rule 25; WS-003 rule 8). The rule of
  cool (rule 28) applies in both directions.
- **Controls.** Each criterion from 2 to 9 names a planted fault. The
  executor runs it when the behaviour is built, the clean arm first, and
  records both exit codes in `docs/evidence/WO-047/controls.json` with the
  one-line change that planted it.
- **One addition.** Before the walkthrough the executor asks the question
  the operator set in WO-037-D004, whether this is the coolest the outcome
  can be and whether it can go further, and may make one addition inside
  this order's own files with its case and its messages, recorded as a
  decision. It adds no dependency, page, rail tool or kind.

Rejected: the first wave as one order in five parts, with needs, props,
talk and shouts beside this (axis: product 07 retired the form, and its
three trials took three, seven and more than fifteen verifications; one
verdict over five parts returns all of them for a fault in one, and the
later parts are designed against seams that are not released); damage
numbers as the painter's own state (axis: a label kept by the painter cannot
be replayed or mirrored by the text layer, where a pure mapper over the
frame's events can); a critical hit from `Math.random` (axis: a run is its
seed and its steps); health for every unit folded into the frame hash (axis:
The Twenty's saved runs would stop replaying to the frames they were pinned
at); new metrics for damage and health (axis: the strip gains no instrument
while WO-036-D011's crowding stands, and the bars, the numbers and the text
layer already read both); a larger roster for the new scenes (axis: every
roster parameter in the catalog is bounded at twenty, and WO-015-D016
reopens above it); changing The Twenty's roster or schema (axis: twenty
units stay that scene's contract, WS-003 rule 7); demos pinned from steps
written in a test (axis: the shelf could then ship steps other than the ones
pinned).

Live-run surfaces at the base: the scene at `/scene` with its rail, the
`fight` group's fire tools, the fire view, the text layer and the saved
compositions, each exercised in WO-037's verification; `?tool=<id>`. Created
by this order: the layer switches (step 11), `?scene=<id>` (step 13) and
the demo shelf (step 15).

**Deliverables:** the two engine modules and their specs; the three
parameters; the mapper, the two painters, the two composites, the
injectable and its kit; the second schema, the two definitions, their
compositions and the two known outcomes; the regenerated and new baselines;
`docs/evidence/WO-047/` with `README.md`, `controls.json`, `design/`,
`perf.md`, `walkthrough.md` and its screenshots; the documents.

**Execution plan:**

1. Base guard read with WO-014-D001, for WO-047: in the target clone, after
   `git fetch origin`, `git merge-base --is-ancestor
   b6e47f16bf8a1f7a31bb70282ca72ed615c029d5 origin/main` exits 0 (a `main`
   that does not contain it stops for a planning pass); the target worktree
   then fast-forwards to the target's `main`, and that integrated commit is
   the baseline of every later comparison until a later integration of
   `main` replaces it; then the route guard and activation as WO-005 step 1.
   State once the bound the order needs, in working time and in worker
   uses, and record the operator's acceptance with `npm run resume --
   accept-overrun` where they give one. Check: the decisions carry the
   integrated commit, the bound and the acceptance or its absence.
2. `libs/shared/scene-engine/src/lib/types.ts` (`SceneEvent`, `events` on
   `SimulationState` and `SceneFrame`), the new `events.ts` (emitting, the
   window, pruning), `simulation.ts` (`advance` prunes, `frameOf` carries
   them, `isAtRest` left as it is) and `projectiles.ts` (`scoreHit` emits a
   hit and a down). Check: in `projectiles.spec.ts` the case in which a hit
   emits one event that leaves the frame after the window passes, run alone.
3. The new `vitals.ts`, `types.ts` (`health`, `maxHealth`, `Unit.maxHealth`,
   the launcher's three settings, the bullet's damage and critical flag, the
   per-unit seed), `projectiles.ts` (a shot's critical draw, `scoreHit`
   taking health, down at zero), `simulation.ts` (`createSimulation`) and
   `hash.ts` (health folded in once a unit has lost some). Check: in the new
   `vitals.spec.ts` the case in which two runs from one seed produce the
   same critical hits, run alone.
4. `interpreter.ts` (`fireParams`, `leastValues`, `applyLauncher`),
   `libs/shared/catalog/src/data/tools-aifg-a.json` (`aifg-a:161`'s three
   parameters), `libs/features/scene/src/lib/facades/scene-labels.ts` and
   the `scene.inspector` messages in `apps/dotln/public/i18n/en.json` and
   `libs/features/scene/testing/src/lib/scene-en.json`. Check: in
   `scene.facade.spec.ts` the every-offered-tool-at-its-defaults case, run
   alone.
5. `libs/shared/scene-engine/src/public_api.ts` exports the new types and
   functions and removes none. Check:
   `git diff --stat <integrated base> -- libs/features/tools/src/lib/studies`
   prints nothing, and one movement study's spec that builds engine state
   passes, run alone; the whole Tools project runs in the Preflight line.
6. D011: `metrics.ts` (`downUnits`), `types.ts` and `projectiles.ts` (the
   shooter credited with a unit it puts down). Where a known outcome's
   `downUnits` series changes under the new reading, the fixture is
   regenerated with `WRITE_SCENE_FIXTURES=1 npx nx test scene-engine
   --skip-nx-cache`, formatted, and its reason recorded, its `hashes`
   unchanged. Check: the new case that selects the shooters before reading
   Down units, run alone.
7. D012 and D013: `libs/features/scene/src/lib/mappers/inspector-mapper.ts`,
   `composites/unit-inspector/unit-inspector.html`, `scene.facade.ts` (the
   fire view opening on shared values, mixed, one setting applied as a step
   for each group of pieces that differ; the sentence on hits already
   taken) and their messages. Check: one new case for each, run alone.
8. The new `libs/features/scene/src/lib/mappers/floating-labels/floating-labels.ts`
   and its spec. Check: the case in which no two boxes meet under `push` on
   any frame of a volley at targets standing close together, run alone.
9. The new `wrappers/scene-canvas/label-painter.ts` and `vitals-painter.ts`,
   `canvas-scene-renderer.ts` (their place in the draw order) and
   `libs/shared/ui/src/styles/_field-skin.scss` (their tokens). Check: in
   `scene-canvas.spec.ts` the case in which the null renderer receives a
   frame's events, run alone.
10. `mappers/frame-mapper.ts`, `renderers/text-scene-renderer.ts` and
    `composites/unit-list/unit-list.html` (a hit row's amount and critical
    word, a unit's health) and the messages. Check: in `mappers.spec.ts` the
    case in which a critical hit's row says so through a message, run alone.
11. `renderers/scene-renderer.ts` (`SceneRendererOptions.layers`),
    `models/scene-view-model.ts` (`SceneLayerId`), the new
    `facades/scene-layers.ts` with its kit in
    `libs/features/scene/testing/src/lib/scene-test-kits.ts`,
    `wrappers/scene-canvas/scene-canvas.ts`, the new
    `composites/layer-switches/`, `containers/scene-page/scene-page.html`,
    `scene.facade.ts` (the pause held while a label of a switched-on layer
    is inside its stay), a new `canvas-scene-renderer.spec.ts` beside the
    renderer and the messages. Check: in that spec the case in which the
    renderer, driven with `numbers` off and `health` on, makes no call of
    the label painter and still calls the vitals painter, run alone.
12. The new `libs/features/scene/src/testing/fixtures/scene-v1.schema.json`,
    `tools/scripts/check-scene-fixtures.mjs` (a definition judged by its
    declared version, The Twenty's roster rule kept for that id) and
    `tools/scene-fixtures.test.mjs`. Check: `npm run check:fixtures` exits 0
    and the test's case for a `scene-v1` roster above twenty refuses it.
13. `libs/features/scene/src/lib/models/scene-tokens.ts` (the list of
    scenes), `providers/provide-scene-feature.ts`, `scene.facade.ts`
    (`#honourRequest` reads `?scene=`) and the test kits. Check: in
    `scene.facade.spec.ts` the case in which an unknown scene id opens The
    Twenty with a notice, run alone.
14. Under `libs/features/scene/src/testing/fixtures/`: `scene-numbers.json`
    and `scene-gauntlet.json` (`scene-v1`), `scene-numbers.composition.json`
    and `scene-gauntlet.composition.json`, their names in `fixtureNames` of
    `check-scene-fixtures.mjs`, which also holds each bundled composition's
    scene id to its definition's, and `provide-scene-feature.ts` listing
    them. Check: `npm run check:fixtures` exits 0.
15. The new `composites/demo-shelf/`, `scene.facade.ts` (opening a scene
    with its composition),
    `libs/features/scene-data-access/src/lib/scene-store.ts` (every
    scene's compositions kept, the open scene's listed), `scene-page.html` and the
    messages (a title, what to watch and what to try for each scene).
    Check: in `scene.facade.spec.ts` the case in which opening Numbers lists
    none of The Twenty's saved compositions, run alone.
16. `numbers-known-outcome.json` and `gauntlet-known-outcome.json`, written
    by the engine's `known-outcome.spec.ts` under `WRITE_SCENE_FIXTURES=1`
    from the definition and bundled composition files of step 14 and the
    composition's seed, replayed by the feature's `known-outcome.spec.ts`
    from the same files and listed in `fixtureNames`; both are formatted with the target's formatter, and the write-and-format command the scene guide gives for the three existing outcomes gains the two. Check: a second write and format leaves both files byte-identical, and `npx nx format:check` passes.
17. The first rendered pair (A the transport row, B the strip above the
    rail) at about 2080 by 1460 and 360, read at 3840 by 1620, presented as
    A then B with the round named; the rounds, or the record of what the
    operator did instead, as the Design states; the other implementation
    removed with its record. Check:
    `docs/evidence/WO-047/design/comparisons.md` exists and names the pair.
18. `apps/dotln-e2e/src/scene.spec.ts` and a new
    `apps/dotln-e2e/src/scene-demos.spec.ts`: a critical hit read in the
    text layer; the three placements; a switch turned off and kept across a
    reload; the fire view opened on firing pieces; each demo opening from
    the shelf and from `?scene=`; a composition saved in Numbers absent
    from The Twenty; axe; no overflow at 360, 768, 1440, about 2080 by 1460
    and 3840 by 1620. `libs/features/scene/src/lib/containers/scene-page/scene-page.stories.ts`
    gains a story for Numbers, and `apps/dotln-e2e/src/storybook.spec.ts`
    gains its id and asserts that it opens that scene. Check:
    `npx nx e2e dotln-e2e` exits 0.
19. The scene baselines the order changed regenerated on macOS with
    `npx nx e2e-visual dotln-e2e -- --update-snapshots=all`, with one new
    baseline for each demo at 1440, each image read at reading size before
    it is accepted and listed in `docs/evidence/WO-047/README.md` with what
    changed in it. Check: `npx nx e2e-visual dotln-e2e` exits 0.
20. Two samples of frame time in the served production build at about 2080
    by 1460, from the browser's performance timeline, into
    `docs/evidence/WO-047/perf.md` with how each was taken: Numbers as it
    opens, and Gauntlet's twenty units firing with both layers on. Check:
    the file names the build, the size, each sample's units, layers and
    length, and its reading.
21. The walkthrough as WO-020 step 11, under `docs/evidence/WO-047/`, with
    screenshots at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620.
    Check: the files exist.
22. Documents: `docs/dev-reference/architecture/scene.md` (the feed, health
    and damage, the labels, the layers, scenes and the shelf) and
    `docs/ai-reference/scene-rules.md` (new state is inert until a step
    asks; the engine never reads the feed; a label is a mapping of the
    frame's events; a demo is pinned from the files it ships; The Twenty
    stays twenty). Check: `grep -ci "feed" docs/ai-reference/scene-rules.md`
    is at least 1.
23. Dependency check as WO-015 step 15; `npm run check:bundle`; the
    Preflight line; gate plain and review; then the launchpad write-back
    (the profile's §The soldier scene map; WS-003's delivery state and
    §What exists; WS-001's table row) and the publish, review and records
    steps as WO-007 steps 15 to 17, with the branch
    `feat/scene-damage-numbers`, the title `feat: add health, critical hits
    and floating damage numbers to the soldier scene, with a shelf of demo
    scenes`, `docs/evidence/WO-047/` and `docs/final-reviews/WO-047/`; the
    final reviewer commits the order's records on the order branch before
    `npm run resume -- target-records` (the profile's publish route, step
    3). Check: passing gate rows with no tracked-byte mutation, and
    `npm run test:docs` in the launchpad order worktree.

**Preflight:** in the target worktree `npx nx format:check`,
`npx nx run-many -t lint test build`, `npm run typecheck:e2e`,
`npm run lint:fixtures`, `npm run lint:components`, `npm run check:fixtures`,
`npm run i18n:check`, `npm run test:tooling`, `npm run check:bundle`,
`npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e`; in the launchpad
order worktree `npm run test:docs`; then the target gate plain and review
once each.

**Acceptance criteria (all required)**

1. **Use (WS-001 rule 24).** The verifier performs the Objective's session
   in the served production build: Numbers from the shelf, its three
   placements, the size and stay of a number, the layers switched, a piece
   taken to zero, the critical chance raised, the fire view opened on firing
   pieces, Gauntlet, and The Twenty's saved compositions. The VER report
   carries a `## Walkthrough` section with the dated steps and screenshots
   at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620 under
   `docs/evidence/WO-047/walkthrough/`, and states in the verifier's own
   words what a critical hit looked like beside an ordinary one and what
   each placement did to a crowded volley, as read from the page alone. Met
   only when every step completed and that statement is present. Rule 28
   applies: a sloppy or uncool scene fails here, and the verifier says so in
   their words; a UI issue at about 2080 by 1460 or 3840 by 1620 fails here
   (rule 29).
2. **A run saved before this order replays to the same frames.** Shown by
   `npx nx run-many -t test -p scene-engine scene scene-data-access tools`
   and the two `git diff` commands of its rows.
   - The `hashes` arrays of `trial-known-outcome.json`,
     `walls-known-outcome.json` and `range-known-outcome.json` equal their
     arrays at the latest integrated `main`.
   - `git diff --exit-code <integrated base> --
     libs/features/scene/src/testing/fixtures/scene-twenty.json
     libs/features/scene/src/testing/fixtures/scene-v0.schema.json` exits 0.
   - `git diff --stat <integrated base> -- libs/features/tools/src/lib/studies`
     prints nothing and `npx nx test tools` passes.
   - An export saved before this order, whose fire step carries no
     `damage`, imported through the page's import path, replays to the
     frame hashes pinned for it at the base, with its hits counted and
     every unit at full health.
   - The same export, played on the live clock, pauses on the tick it
     paused on at the base.

   Control: with a full-health unit's health folded into `hashFrame`, the
   known-outcome case fails.
3. **A hit takes health, and a critical hit takes more.** Shown by
   `npx nx test scene-engine`.
   - A hit by a bullet of damage 10 on a unit at 100 leaves it at 90.
   - A critical hit at multiplier 2 leaves it at 80.
   - A unit whose health reaches zero reads `down`, and its two-level
     formation holds the slots `patternSlots` gives the members still
     standing.
   - A fire step that carries no `damage` leaves every unit at its maximum.
   - At `crit-chance` 0 no hit is critical, and at 100 every hit is.
   - Two runs from one seed make the same hits critical at the same ticks.

   Control: with the critical draw taken from `Math.random`, the last row's
   case fails.
4. **Labels are placed by one pure pass.** Shown by `npx nx test scene`,
   over the frames of one volley at targets standing within a label's width
   of one another.
   - Under `overlap`, at least one pair of boxes meets.
   - Under `push`, no two boxes meet, whatever units they belong to.
   - Under `mixed`, no box meets a critical label's box.
   - A critical label's box is larger and it stays longer, by the options'
     factors.
   - Two calls with the same frame return equal placements.
   - At the longest stay the options allow, a critical label is placed on
     every frame of its stay.

   Control: with the pass skipped, the `push` row's case fails.
5. **What is drawn can be read.** Shown by `npx nx test scene` and, in
   Numbers, `npx nx e2e dotln-e2e`.
   - A hit's row in the text layer carries its amount.
   - A critical hit's row carries a word that is a message with named
     placeholders.
   - A unit that has lost health reads its health in its row.
   - Two hits on one unit in one tick, one of them critical, are read as
     two, each with its amount, and the critical one is named.

   Control: with the amount left out of the row mapper, the first row's
   case fails.
6. **The fire view and Down units read what is so (WO-037-D011, D012 and
   D013).** Shown by `npx nx test scene-engine` and `npx nx test scene`, one
   case for each row.
   - With a shooter and a unit it put down both selected, where that
     shooter put down a second unit and another shooter a third, Down
     units reads two.
   - Before Apply, the fire view says that hits already taken count and how
     many pieces are at or past the count.
   - Opened on pieces that already have a mark, the fire view shows their
     current target and settings.
   - Where the selected pieces differ, it reads mixed.
   - A change to one setting applies without the target changing.
   - With two selected shooters marking different units, a change to the
     rate alone leaves each its own mark and its other settings, in the
     live run and after an export and replay.

   Control: each row's case fails with only that row's fix reverted.
7. **The layers switch.** Shown by `npx nx test scene` and
   `npx nx e2e dotln-e2e`.
   - Driven with `numbers` off and `health` on, the canvas renderer makes
     no call of the label painter and still calls the vitals painter, and
     with them the other way round, the reverse.
   - Each switch is reached and changed by keyboard.
   - A switch turned off is still off after a reload.
   - With `numbers` on, the page does not pause while a label is inside its
     stay; with it off, it pauses when the simulation is at rest, as at the
     base.

   Control: with the label painter called whatever the set holds, the
   first row's case fails.
8. **Another scene opens beside The Twenty.** Shown by `npx nx test scene`,
   `npx nx test scene-data-access` and `npm run check:fixtures`.
   - `?scene=numbers` opens Numbers with its bundled composition.
   - With `?tool=<id>` beside it, that tool is armed.
   - An unknown id opens The Twenty with a notice.
   - A composition saved in Numbers is not listed in The Twenty, and a
     composition saved in each scene is still listed there after the
     scenes are switched and the page is reloaded.
   - An export from one scene is refused in another by the refusal
     `parseExport` already gives.
   - The Twenty validates under `scene-v0`, the two demos under `scene-v1`,
     and a `scene-v1` roster above twenty is refused.

   Control: with the store keeping only the open scene's compositions on a
   save, the fourth row's case fails.
9. **The demos the shelf opens are the demos that are pinned.** Shown by
   `npx nx test scene-engine` and `npx nx test scene`.
   - `numbers-known-outcome.json` reproduces its frame hashes across two
     runs of the definition and composition files the provider opens, and
     holds a critical hit and a unit down.
   - `gauntlet-known-outcome.json` does the same, and holds a route planned
     round a wall and a bullet ended on one.
   - The run the page makes when Numbers is opened from the shelf has the
     frame hashes and the critical hits of `numbers-known-outcome.json`,
     whose composition carries a seed other than its definition's.

   Control: with one step of a bundled composition changed, that demo's
   case fails; and with the pin taken from the definition's seed, Numbers'
   case fails.
10. **The page holds at every size.** Shown by `npx nx e2e dotln-e2e` and
    `npx nx e2e-visual dotln-e2e`.
    - No horizontal overflow at 360, 768, 1440, about 2080 by 1460 and
      3840 by 1620, in The Twenty and in each demo.
    - Axe finds nothing at the board spec's threshold.
    - The visual suite passes, and `docs/evidence/WO-047/README.md` lists
      each regenerated or new baseline with what changed in it, every one a
      `scene-*.png`.
11. **The design rounds, whatever the operator did (WS-001 rule 25; WS-003
    rule 8).** `docs/evidence/WO-047/design/comparisons.md` records the
    first pair (A the transport row, B the strip above the rail) at about
    2080 by 1460 and at 360 and every later pair, and the decisions file
    keeps every pick the operator made, round one's included, and how the
    rounds stood at handoff, which is one of these: the operator's word
    that ended them; the operator's word that delayed them; the round the
    operator declined, or the word that ended them without a pick, with
    that round's pair; or, where a pair went unanswered by handoff, the
    first or a later one, that pair and the times it was presented. In
    each case the decisions name the candidate that shipped, the last one
    picked or A where none was, and the removed implementation's files,
    and `ls` on each prints nothing.
12. **The gates.** `node scripts/target-gate.mjs WO-047 --review` records a
    passing row for every declared command with no tracked-byte mutation,
    `package.json`'s `dependencies` keys equal the integrated base's, and
    `npm run test:docs` passes in the launchpad order worktree; the
    Preflight line ran before the first full gate.

**Evidence gate:** the gate rows, `docs/evidence/WO-047/README.md`,
`controls.json`, `design/`, `perf.md`, `walkthrough.md` and its screenshots,
and `docs/evidence/WO-047/host-qualification.md`.

**Known issues and carry-ins:**

- **The carry-ins.** WO-037-D011, D012 and D013 are taken here, each with
  its control (criterion 6). WO-037-D014 names a later order that owns the
  fire view or the instruments as the one to take them; this order is that
  one.
- **WO-037's hit-marker rounds stay WO-037's** (`FUP-39cae0adf6da4ee2`;
  rule 25): the spark and the recipient's count are unchanged, and nothing
  here picks between that order's two candidates. The health bar is this
  order's layer for the damage model and is switched like any other.
- **Verification's named step (WO-024-D031).** Once `verification-result
  pass` is recorded, the verifier's session writes the draft's body from the
  Objective to `docs/evidence/WO-047/draft-body.md`, opens the draft from
  the launchpad root with `node scripts/worktree.mjs publish WO-047
  --target-worktree --draft --branch feat/scene-damage-numbers --title
  "feat: add health, critical hits and floating damage numbers to the
  soldier scene, with a shelf of demo scenes" --body-file
  docs/evidence/WO-047/draft-body.md` and files
  `docs/evidence/WO-047/preview-pr.json` before it ends; the kit admits the
  draft form only in that phase. The draft and its workflow runs are a
  final-review obligation and never a criterion.
- **The orders that follow in the scene's files.** WO-045 (the inspector's
  study link, two engine exports), WO-035 (the rail's, inspector's and
  log's text through the translator) and WO-018 (The Twenty as a built toy)
  are sequenced after this order and integrate the target's `main` by their
  own first steps. WO-040 and the research batches run beside it and touch
  nothing in the scene; after one of them merges, this order integrates the
  target's `main`, keeps both sets of English messages and runs
  `node --test tools/i18n-copies.test.mjs` before it lands.
- **What comes after it in WS-003.** Lives of their own and talk are planned
  items designed against this order's feed, layers, labels and shelf; a
  pass files lives of their own when this order is released, and talk when
  that one is.
- **Beside other orders on one host.** Playwright serves the app on 4200
  and Storybook on 6006 and reuses no server, so a browser run waits for a
  sibling order's to end and is run again when a port was taken; a failure
  to bind a port is no finding about this order.
- **Baselines are macOS pixels.** The scene's baselines are tracked for
  darwin and CI reads them on macOS; a session on another system records
  that it regenerated none and leaves step 19 to a session on macOS before
  handoff.
- **Outside the gate, the tools project's unit tests run at one worker.**
  The host guard stops a command at its memory budget with exit 1 and no
  output (`FOR-CORE.md`, 2026-11-15); a silent exit 1 is read in the
  incident log before the command is run again.
- **The bound.** This instance's dispatch bound advises and refuses
  nothing. The executor states what the order needs once (step 1); an
  acceptance the operator gives for the run as long as it needs is recorded
  for both metrics.
- This order activates only on a launchpad whose starter carries core
  WO-221's `--draft` form. Before `target-records`, the final reviewer
  commits the order's records on the order branch (the profile's publish
  route, step 3). `Target release classification: minor` and `Target
  release notes: reviewed` are set under WO-012's declared policy.

**Non-goals:** needs, props, a unit's own errand, a unit card, a command on
a unit, scent, talk and shouts (planned items of WS-003's first phase);
sides, teams and a unit choosing its own target; line of sight; the
influence and frag rows; state machines and behaviour trees; Pursue, Evade
and Flee; speed, step back or a scrubber; a new rail tool or transform
kind; a new metric or a new instrument on the strip; a study, and the
inspector's link to one (WO-045); the catalog's mined text through the
translator (WO-035); Babylon.js; any runtime dependency; any change to The
Twenty's roster or schema.

**Operator-review assumptions:** the operator accepts health with a default
of 100 and a default damage of 10, so a default volley now takes a piece
down after ten ordinary hits, and sooner where one is critical; the three
placements with `mixed` as the default until they change it; twenty as the
largest roster of a demo scene; judges the first pair and ends, delays or
declines the rounds in their own words, or says nothing and finds A shipped
with the rounds carried; and reads the one draft pull request before final
review, which the final publish reuses.


Filed from the launchpad Launchpad at commit f33d7cb80c748b7e5064e7d2e8f675c28852dbb2, where this record's path was docs/work-orders/WO-047-scene-damage-you-can-read.md: its relative links resolve at that commit on the launchpad, whose order branch history the launchpad records publish pushes, and not in this repository.
