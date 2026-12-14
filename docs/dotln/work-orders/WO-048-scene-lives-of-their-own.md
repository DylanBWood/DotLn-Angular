# WO-048 — Lives of their own: pieces with needs that walk to what relieves them, wait their turn and choose by one of three rules from the catalog, props placed on the field, need marks and errand lines that switch, and a Camp demo on the shelf

**Model:** any capable model; state the model and effort actually run
(07-execution-guide.md §Model-specific notes). The order is written for the
operator's Codex capacity (WS-003 rule 9): the executor and its workers on
the instance's `default` worker for Codex, which `npm run worker -- list`
prints. The attended phrases on either host and `drive: WO-048 --host codex`
are admitted.
**Effort:** executor xhigh; verifier xhigh; reviewer xhigh.
**Track:** delivery
**Release classification:** none; a target order records no launchpad release.
**Repository:** dotln-angular
**Target release classification:** minor
**Target release notes:** reviewed
**Review ladder:** paired
**Recommended placement:** the head of the sequence, beside WO-040, which
works in the studies and shares no file with it. The order holds twelve
criteria, where product 14 names about ten as the most. One verification
can hold them because the order is one design with one outcome on one
page: three of the twelve are the house's fixed criteria (the use
session, the rounds and the gates), each of the other nine is one behaviour
with its command, its rows and a control, six of them settled by the
engine's and the feature's unit tests, and WO-047, an order of the same
shape and count on the same page, passed its first verification with twelve
of twelve.
**Cost:** adds to `libs/shared/scene-engine` the modules `props.ts` and
`mind.ts` with their specs and extends `types.ts`, `simulation.ts`,
`interpreter.ts`, `path-following.ts`, `metrics.ts`, `hash.ts`,
`known-outcome.spec.ts` and `public_api.ts`; types four catalog rows in
`tools-aifg-a.json` and adds two transform kinds to `tool-v1.schema.json`,
`toolbox.ts` and `check-catalog.mjs`, with `catalog-summary.json` following;
adds to the scene feature three painters, a rail group, four prop tools, two
layer switches, the text layer's need and errand readings, a compared
series, a second demo-outcome form in `scene-v1.schema.json`, one scene
definition with its bundled composition and known outcome, and a story;
changes `tools/scripts/check-scene-fixtures.mjs` and its test; adds messages
to `apps/dotln/public/i18n/en.json` and the testing copies `scene-en.json`
and `tools-en.json`, and two entries to the Tools reading mapper's table of
kinds;
e2e cases, regenerated scene baselines and one new one; the documents
`scene.md` and `scene-rules.md`; about 70 source files, an estimate. Adds no
runtime dependency, no tool script and no instrument on the strip. Removes
the unpicked design candidate. Wall-clock: about 3 h 0 min to 6 h 0 min of
executor work plus the design rounds and the fixed cycle, the planner's
estimate from WO-047's 3 h 9 min and WO-037's 3 h 8 min of implementation
and no measure; unknown until run. Recurring work added to the target's
gate: two engine spec files, about ten e2e cases and one baseline; the
gate's time before is 0 h 6 min for the plain selection and 0 h 4 min for
the review selection as WO-047-D012 recorded them, and after is unknown
until run: the executor records both selections' times from the gate's rows
in the decisions. Context bytes: 154,841 bytes of engine TypeScript and
235,244 bytes of scene TypeScript, templates and Sass in the feature and
its data access at `0f03947` (excluding specs and stories), `scene.md`
(34,771), `scene-rules.md` (8,466), WS-003, WS-001's rules and design rules,
this order; about 560 KB for the executor, an estimate. Commands added in
the target: none. Tokens: unknown until run. Steps: 22. Re-mints: none.
Refutations paid: this pass's receipt.
**Nomination provenance:** the operator's directions of 2026-11-30: actors
that behave like people, with needs and dealings with the things around
them (ignored capture
`docs/intake/notes/planning-2026-11-30-human-style-interactions.md`, SHA-256
`e60b13853744ef0dae16a46b76e73629d7244a86663cdbc4fabf7169385f8d4a`); depth
along six routes (`planning-2026-11-30-scene-cool-stuff.md`, SHA-256
`c0dc265f609016e2dd1b072c684a4e101dc1d425a2f1b8c9d0aff003667e9764`); and the
app as tech demos whose toolbox keeps growing
(`planning-2026-11-30-tech-demos-toolbox.md`, SHA-256
`7b19b3abdf523c44c3b4bb00c7d4c08080d391f99176a8e8ceaa00065a5275c5`). WS-003's
layout names this item as the one a pass files when WO-047 is released, and
`DotLn Angular v0.15.0` released it on 2026-12-01. The dispatch of
2026-12-12 asked for a standard planning pass
(`docs/intake/notes/planning-2026-12-12-upstream.md`, SHA-256
`ff9c3db3880e2ab9f4b07b5e909ee48e28a94fe5d1a33f5ed14ce9a836242098`).
Planner-synthesized by the
[2026-12-13 pass](../planning/passes/standard-pass-v1-13-2-lives-of-their-own-2026-12-13.md),
which cut it from the design the 2026-11-30 pass kept, against the scene as
released (D2). Opaque identifier, not a priority.
**Depends on:** WO-047 merged (hard: the layers, the shelf, `scene-v1`, the
demo pins and the health a knockout takes) and WO-036 merged (hard: the
field steps, the walls and the routes an errand plans).
**Workstream:** WS-003

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-047",
    "relation": "hard",
    "reason": "the layer switches, the shelf, the scene-v1 definitions and demo pins this order extends, and the knockout that ends an errand"
  },
  {
    "workOrderId": "WO-036",
    "relation": "hard",
    "reason": "the field steps a prop joins, and the walls and planned routes an errand walks"
  }
]
<!-- dotln-dependencies:end -->

**Cites (read these sections):** `docs/workstreams/WS-003-scene-toolbox.md`
(the rules and §Layout); `docs/workstreams/WS-001-dotln-angular.md` (house
rules 1, 5, 9, 12, 14, 15, 18, 21, 24, 25, 26, 28, 29 and 30; §The app and
its sub-apps: the design rules G1 to G6, the operating rules I1 to I3,
§Design direction); `docs/repositories/dotln-angular.md` (§Run the app and
its checks, §Registered gate, §The soldier scene, §Publish a change); the
target's `docs/dev-reference/architecture/scene.md`,
`docs/ai-reference/scene-rules.md` and `docs/ai-reference/catalog-rules.md`
(the transform enum's rule); WO-047's Design in this launchpad and its
decisions D002, D009, D013 and D015 in the target's
`docs/dotln/evidence/WO-047/decisions.md`; the target's commit `89ccdd8`,
in which WO-037 typed the fire rows, as the form a row's typing takes.

**Objective:** (the operator's session, WS-001 rule 24) the operator opens
the scene and the shelf offers **Camp** beside the three scenes they know.
Twelve pieces stand about a cookfire, two bunks behind a windbreak, a bench
and a dartboard. Each piece has four needs that rise as the run goes: food,
rest, company and fun. When one presses, the piece walks to the thing that
relieves it, round the windbreak where it has to, waits its turn where the
places are taken, stays as long as the use takes and comes away relieved. A
mark over each piece shows its needs, a line shows where it is going, and
the text layer says the same of every piece: its needs, what it is doing
and why it chose that. The operator gives the cookfire one place and
watches a queue form; they place a second cookfire with the prop tool and
the queue splits; they clear a bunk and the piece walking to it chooses
again. They fork the run, give the pieces Overall utility from the rail's
new Minds group and compare: the two branches play the next ten seconds
from one seed, and the comparison says which rule leaves the camp less
discontented. They try Timing the same way. They send six pieces to a
point: the six drop what they were doing and go, and once they are there
each goes off to tend a need when one presses and comes back to the point.
They switch the need marks and the errand lines off and on. In The Twenty
they place a cookfire and give eight pieces Goal-oriented behavior: the
eight come and go by themselves and the other twelve stand as they did.
What the operator learns is whether needs make the pieces worth watching
and which rule reads best; what they decide is which planned item of
WS-003 comes next: an order given to a piece, scent, or talk.

**Observed gap (checked 2026-12-12 at `0f03947`, `DotLn Angular v0.15.0`):**
a unit has nothing of its own beyond movement and combat: `UnitState` in
`types.ts` carries a position, a behaviour, a route, a launcher, health and
counts, and nothing it wants. Every unit heads for one place:
`state.objective` is the only destination `termOutput`, `seekGroupOutput`
and `goalOf` in `simulation.ts` and `planUnit` in `path-following.ts` read.
The field's own things are walls and obstacles: `fieldKinds` in
`interpreter.ts` holds `field.wall`, `field.obstacle`, `field.clear` and
`field.grid`. The seven rows of the catalog's section 5.7, Goal-Oriented
Behavior, that name the soldier scene (`aifg-a:346`, `349`, `350`, `351`,
`352`, `354` and `356`) are `untyped`, and none of the 108 rows of Decision
Making runs in the scene. `isAtRest` reads bullets, impacts, reach and
motion only (`simulation.ts` lines 623 to 639), so a still unit whose need
would press later would never set off. `SceneLayerId` names `numbers` and
`health`, `scene-layers.ts` restores only a version-one record that holds
exactly those two switches, and `layer-switches.html` writes the two
checkboxes by hand. The compare shows the strip's instruments and nothing
else: `mapTrial` in `metric-mapper.ts` iterates `instrumentIds` or
`duringVolley`. The demo plumbing is written for Numbers and Gauntlet:
`SceneDemo.shelf` in `scene-tokens.ts` is the union of the two,
`check-scene-fixtures.mjs` picks a file's validator by whether its name
contains one of the two ids (line 80), `scene-demo-outcome-v1` requires
`criticalHits`, `downs`, `firstRoute` and `firstWallMark`, and the engine's
`known-outcome.spec.ts` asserts a critical hit and a unit down for every
demo. WO-047-D009 and its final review left the file-name choice to the
next demo's order; this is that order.

**Design:**

- **One design.** The outcome is pieces that look after their own needs,
  opened as Camp. Everything here serves it and nothing is a part with
  criteria of its own. The steps run in the order a build needs: props,
  minds, errands, the compared series, the rail, the page's readings, Camp.
- **New state is inert until a step asks for it.** Every field this order adds
  to a unit, the state or the frame has a default under which the engine does
  what it does at the base, so a composition saved before this order replays
  to the same frames and pauses on the same tick, and the five known outcomes
  keep their `hashes`. A unit has no mind until a mind step names it.

  `hashFrame` folds in what this order adds only where it is present, as it
  folds in health only where a unit has lost some: a unit's needs and, on an
  errand, the prop it chose and its stage, where the unit has a mind, and the
  props, where the field has any, each by its shape number, its kind, its
  place, its places and its use time.

  So a frame with no mind and no prop hashes as it does at the base, two
  branches that differ in a choice part on the tick of the choice, and two
  that differ in a prop, in any of those five, part on the tick of the step
  that placed or changed it. Walls stay out of the hash, as at the base, whose
  pins were made without them.

  The per-unit seed a mind draws from is made in `createSimulation` as
  `wanderSeed` and `critSeed` are, and is drawn from only when a unit is first
  given a mind. `createSimulation` sets every new field, so no study file
  changes.
- **Props.** A prop is a thing on the field with a kind, a place and a shape
  number. The step `field.prop` joins `fieldKinds`: its `x` and `y` place a
  prop, `prop` names its kind by its index in the list below, `places` and
  `use-seconds` may replace the kind's own, and `shape` numbers it. A
  `field.prop` that names a prop's shape replaces that prop. `field.clear`
  takes a prop off by its shape and, with no shape, takes off every wall,
  obstacle and prop.

  Props are held in `SimulationState.props` and `SceneFrame.props`, beside the
  geometry and not in it: the geometry is what the tile graph, the rays and a
  bullet read, and a prop is none of those. A prop stops no unit and no
  bullet, and a route planned across one is the route planned without it. A
  prop step rebuilds no tile graph, so the state's geometry is the object it
  was, and it plans no route for a unit whose errand it leaves as it was; a
  unit whose errand it ends or changes plans for where it heads next.

  Shape numbers are shared with walls and obstacles: `nextShapeNumber` counts
  props. The kinds are data in the new `props.ts`, each with the need it
  relieves and any it raises for each second of use, how long a use takes, how
  many places it has and how near a unit must come:

  | Index | Kind | Relieves, per second | Raises, per second | Use | Places | Reach |
  | ----- | ---- | -------------------- | ------------------ | --- | ------ | ----- |
  | 0 | cookfire | food 25 | nothing | 3 s | 3 | 4 |
  | 1 | bunk | rest 12 | company 3 | 6 s | 1 | 2.5 |
  | 2 | bench | company 15 | nothing | 4 s | 3 | 3 |
  | 3 | dartboard | fun 20 | rest 4 | 3 s | 2 | 3 |

  The four kinds, their order and the need each relieves are fixed here.
  The amounts are the planner's starting values: the executor may change
  one for the demo's sake and records the change in the decisions, and
  keeps at least one kind that raises a need as it relieves another, since
  the first rule's blindness to that is what the second rule shows.
- **Minds and needs.** `mind.goals` (`aifg-a:346`) gives the selected units
  a mind: four needs, food, rest, company and fun, each a level from 0 to
  100 that rises by the step's rate for it each second, and `press-level`,
  the level at which a need presses. A unit's starting levels are drawn
  once, when it is first given a mind, none above the press level; a later
  `mind.goals` on the same unit changes its rates and its press level and
  keeps its levels. `mind.select` sets the rule a mind chooses by. Either
  step gives a unit with no mind one, at the engine's default rates and the
  first rule, which are the catalog rows' defaults, so each of the four
  tools does something by itself. The rule is read from the parameters the
  step carries, as the target's scene rules have every catalog tool read:
  - no parameter (`aifg-a:349`, Simple selection): the need that presses
    most, and the prop that lowers that need most;
  - `utility-power` (`aifg-a:350`, Overall utility): the prop whose use
    leaves the unit's discontentment lowest, discontentment being the sum of
    its levels each raised to that power, with everything the use relieves
    and raises counted;
  - `time-weight` as well (`aifg-a:351`, Timing): the same, with each
    need's rise over the walk, the wait and the use added in, weighted by
    `time-weight`; the walk is the planned route's length at the unit's top
    speed, or the straight line on a field with no shapes, and the wait is
    the turns the unit would wait at that prop times the prop's use time.

  A prop no route reaches is passed over. A chooser reads the line at each
  prop. The units ahead of it are, at the prop it already waits at, those
  using it and those that arrived before it, and at any other prop every other
  unit going to it, waiting at it or using it. The turns it would wait are
  that count divided by the prop's places, rounded down. Of two props equal
  under the rule, the one with fewer turns to wait is chosen, then the nearer,
  then the lower shape number. Units that choose on one tick choose one at a
  time in the roster's order, each counting the choices made before it on that
  tick; a choice is the one thing a unit reads from the tick it is in, where
  movement reads the frame before.

  A choice takes no draw: chance enters a mind only through its starting
  levels, so the engine's look-ahead copies, which run `advanceMovement` on
  throwaway states, stay exact.

  Both kinds join `interpretedKinds`, `TransformKind`, the schema's enum and
  both `sceneTransformKinds` in the step that writes their handlers, and this
  order's decision records the enum's growth (the target's catalog rule).
- **The errand.** `UnitState.errand` is a unit's own destination: the prop it
  chose, by its shape number and its kind, the need, the rule that chose it,
  and four ticks:
  the one it set out on, the one it arrived on, the one its use began on and
  the one its use ended on, each of the last three empty until it happens. Its
  stage is read from them: going, waiting, using and, for a unit that steers
  for the objective, coming back.

  A unit chooses when it is free and a need presses. A unit is free when it is
  up, on no errand, holds no place in a formation, leads none, and is not
  called to the objective: an objective calls a unit that drives for it, as
  `objectiveDrivers` reads a loose unit, until that unit's group has arrived.
  A unit nothing drives to an objective is free whatever else it carries: one
  with Separation alone, a wanderer, a unit whose route to the objective is
  blocked. A mind with no need pressing moves nothing: the unit does what it
  carries.

  A unit on an errand heads for its prop, and on its way back for the point,
  where it would have headed for the objective: one function answers where a
  unit is heading, and every place that reads the objective to steer a unit
  asks it, which at the base are `termOutput` (through `towardObjective`),
  `seekGroupOutput`, the cruise test in `ownSteering`, `goalOf` and
  `planUnit`. Whatever a unit carries, an errand moves it: Arrive at where the
  errand heads stands in for the unit's seek and arrive while the errand
  lasts, a weight set to nothing included, and under priority steering it is
  what the seek group reads and what steers the unit when no group claims it.
  The rest of what the unit carries (Separation, an avoidance, Wander, a
  priority order) acts on the way as it does on the way to the objective.
  `goalOf` and `goalReached` answer for an errand too, so a unit on one reads
  as moving until it is there and the engine's stall count runs while it is
  held up short; at the base `goalReached` answers for every loose unit by its
  group's arrival alone.

  A unit with a mind finds its way: wherever it heads, a prop or the
  objective, it follows a route planned with its own path settings, or with
  `defaultPathSettings` where it carries no path tool and the field has
  shapes. `planUnit`, `passWaypoints`, `towardObjective` and `replanAll` read
  those settings from one function, so a wall drawn across its way sends the
  unit round it; for a unit with no mind that function answers what the unit
  carries, so such a unit is planned for as at the base. The settings give a
  route and never a reason to go: whether a unit steers for the objective is
  read from what it carries and never from its mind or its errand.
  `weightsOf`, `isDriven` and `objectiveDrivers` keep their meaning, so a mind
  makes no unit an objective driver and an errand holds up no group's arrival.
- **Arriving, waiting, using and coming back.** One test says a unit has
  arrived at the place it heads for, its prop on the way out and the point on
  the way back. The straight move from where it stands to that place is clear
  for the unit itself, as `clearMove` reads the geometry with the unit's
  radius for a follower's sight of its next waypoint; and either the unit is
  within reach of the place, or it has stood held up for the half second the
  engine's stall count takes while within twice that reach, which is as near
  as the crowd lets it come.

  The reach is the prop's on the way out and the unit's target radius at the
  point, each widened for the crowd heading there as `crowdReach` widens an
  objective's; the crowd at a prop is the units going to it, waiting at it or
  using it, and at the point the units that steer for it. Twice the reach is
  the bound `settleObjective` gives a unit of a group stopped round its
  objective. A unit's stall count starts from nothing when it sets out on
  either leg. So units that Separation holds apart still arrive; a unit within
  reach across a wall, or past a wall's end its body cannot pass in a straight
  move, has not; and neither has a unit held up far from where it heads.

  It then takes a place if one is free and waits if none is; waiting units
  take places in the order of their arrival ticks, the roster's order deciding
  a tie, and a waiting unit's place in line is read from the same ticks. From
  its arrival to the end of its use a unit stands: nothing steers it, decided
  in `steeringOf`, where a blocked unit's stillness is decided. A use lasts
  the prop's use time from the tick it began, and each tick of it applies what
  the kind relieves and raises. A place is nothing but a unit using a prop, so
  there is no second record to free.

  A unit that steers for the objective then comes back: it heads for the
  point, and it is back by the same test, so a point within reach across a
  wall from where the use ended is not reached until the unit has walked
  round.
- **An errand ends in one place.** One function in `mind.ts` ends an errand
  and nothing else clears one. It ends when the use is complete, for a unit
  nothing drives to the objective, and when the unit is back at the point, for
  one that steers for it; when the unit goes down; when its prop is cleared or
  replaced before its use is complete; when a wall leaves no route to where
  the errand heads; when the unit is placed in a formation or comes to lead
  one; and when the objective calls the unit, as an objective step calls a
  unit that steers for the objective and as a step does that gives such
  steering to a unit whose group is still on its way. The unit then plans for
  where it heads next, or has no route.

  So an order to go comes before a mind: a piece that is sent drops its errand
  and goes; once its group has arrived it is free again; and each errand of
  its own ends back at the point, so a second need that presses meanwhile
  waits until the piece is back. A formed piece holds its slot while its needs
  rise.
- **A prop step is a reason to choose again.** After a step that places,
  replaces or clears a prop, every unit that is going to a prop or waiting
  at one chooses again on the next tick, by its rule and the lines as they
  then stand. A unit whose choice is the prop it has keeps its errand and
  its ticks, and so its place in line; one whose choice changed begins a
  new errand from where it stands. A unit that is using goes on unless its
  own prop was the one replaced or cleared, and a unit coming back comes
  back. So a second cookfire placed beside a queue takes units from it,
  which the Objective's session asks to see.
- **The run keeps going while a mind has work.** `isAtRest` is false while a
  unit is on an errand, now or on the tick it already looks ahead to, or a
  unit with a mind has a need that is still rising, one below 100 whose rate
  is above zero, whether that unit is free, sent or formed up. A camp
  therefore plays until the operator pauses it; a formation given minds plays
  on while it holds, its needs rising, and rests once none is still rising; a
  run with no mind rests exactly as it does at the base; and a run in which
  no need is still rising, each at 100 or held by a rate of zero, with
  nothing on the field to relieve one that presses, rests.

  A unit with nothing to choose asks again a second later, and on the next
  tick after any step. The page resumes play after a step it applies, as it
  does at the base, and `isAtRest` looks a tick ahead, so a prop placed before
  a camp paused at rest sets it going without Play pressed. `SceneFacade`'s
  pause is unchanged: it asks `isAtRest`.
- **Discontentment is a compared series.** `SceneMetrics.discontentment` is
  the mean, over the focus units that have a mind, of the sum of the
  squares of their levels as shares of 100, and null where no focus unit
  has one. It is measured on one scale whatever power a unit's rule uses,
  so two branches compare: a unit at 50, 20, 0 and 80 measures 0.93 under
  every rule and power. It joins `metricNames`, so a trial carries its
  series: the three trial outcomes are regenerated and gain a series of
  nulls, their `hashes` unchanged, and a trial kept before this order reads
  nulls as `stored-scene.ts` already fills a later metric. The compare
  takes a list of series of its own, the strip's instruments and this one,
  and lists this one first when either branch has a value. The strip gains
  no instrument while WO-036-D011's crowding stands.
- **What a mind does can be read (G1).** The frame carries each unit's needs
  and errand and the props. In the text layer a unit with a mind reads its
  four needs and, on an errand, a sentence saying what it is doing, at which
  prop, for which need and why: one reason for each rule, for a waiting unit
  its place in line, and for a unit coming back that it is going back to the
  point. The sentence names the prop by the kind the errand keeps, so it
  holds for a unit coming back from a prop that has since been cleared or
  replaced. Each word is a message, the words for a need, a prop and a rule
  coming from `scene-labels.ts` with their keys written out.

  The geometry list lists each prop with its numbers, says how many of its
  places are taken and how many units wait, and offers Add for each kind; a
  prop's numbers are edited and a prop is removed there as a wall's are.

  On the canvas the props are painted always, as walls are: each kind a small
  mark drawn from the field skin's tokens inside a faint ring at its reach.
  They are not native emoji: the baselines are pixels compared on a system
  this order does not choose, and a system's emoji are not this repository's.

  Two layers join `SceneLayerId`: `needs`, the marks over the pieces that have
  a mind, and `errands`, a line from a piece to the prop it is going to,
  waiting at or using, or to the point it is coming back to. Each has a
  switch, by pointer and by keyboard, and a layer that is off is not painted.
  The layers' stored record becomes version 2 with the two switches added, and
  a version-1 record is read with its two switches and its label options kept
  and the new layers on (WS-003 rule 6).
- **Props on the page.** The field tools offer a prop of each kind. With
  one chosen, a press on the field places that prop; the geometry list's
  Add places one at the field's centre for the keyboard; each is a step at
  its true tick that passes `isSafeStep`, which comes to refuse a prop
  step with a kind outside the list, fewer than one place or a use under a
  tenth of a second. The log names a
  prop step in words as it names a wall's. How the four are offered, a
  button each or one tool with a chooser, is the executor's to lay out
  inside the field heights criterion 10 holds.
- **The rail.** Four rows are typed, as WO-037 typed the fire rows, and
  form a seventh group, `mind`, after `fight`:

  | Row | Kind | Parameters: unit; default; least to most |
  | --- | ---- | ---------------------------------------- |
  | `aifg-a:346` Goal-oriented behavior | `mind.goals` | `food-rate`: points per second; 4; 0 to 20. `rest-rate`: points per second; 2; 0 to 20. `company-rate`: points per second; 3; 0 to 20. `fun-rate`: points per second; 2.5; 0 to 20. `press-level`: points; 50; 0 to 100 |
  | `aifg-a:349` Simple selection | `mind.select` | none |
  | `aifg-a:350` Overall utility (discontentment) | `mind.select` | `utility-power`: power; 2; 1 to 4 |
  | `aifg-a:351` Timing in goal selection | `mind.select` | `utility-power`: power; 2; 1 to 4. `time-weight`: times; 1; 0 to 4 |

  This table is the list criterion 7 freezes. Each row's `observable` and
  `toyMetric` come to name what the scene shows for it, the need marks, the
  errand lines and `discontentment`, as the fire rows' do. `aifg-a:352` and
  `aifg-a:354` stay untyped: they plan over sequences of actions, and one
  use of one prop has no sequence. `aifg-a:356` stays untyped for the
  planned item that carries scent.
- **Camp and its pin.** `scene-camp.json` is a `scene-v1` definition of twelve
  units with role labels, as every scene's are. `scene-camp.composition.json`
  carries the windbreak as a wall, the five props, a blend with Separation,
  `mind.goals` and a rule. The shelf lists it with what to watch and what to
  try, and `?scene=camp` opens it.

  `camp-known-outcome.json` takes a second outcome form,
  `scene-demo-outcome-v2`, added to `scene-v1.schema.json` beside the first:
  the frame hashes, the digest of the steps, and the errands begun, the waits
  at a full prop and the first route planned round the windbreak, each with
  its tick. The first form and the two shipped outcomes stay byte for byte.
  `check-scene-fixtures.mjs` comes to choose a file's validator by the
  `schema` the file declares and refuses a schema it does not know, which
  settles WO-047-D009. The engine's `known-outcome.spec.ts` writes and replays
  each demo from a table that names its frames and the facts it must hold, in
  place of the two ids written into it.

  Camp's shipped steps are built so that two rules part inside the ten seconds
  the page's compare runs, and the pin's spec holds that, so the shelf's line
  on what to try is true.
- **New meets old (WS-003 rule 4).** An errand works with walls and routes,
  with Separation and with a point a piece was sent to (criterion 3); with
  the objective, formations, a knockout and the field steps (criteria 5
  and 6); with the compare
  (criterion 4); with saved compositions and the stored layers (criteria 2
  and 6); with the layer switches and the text layer (criterion 8); and
  with the shelf and `?scene=` (criterion 9).
- **`scene.facade.ts` gains wiring and no new responsibility.** Minds and
  errands live in the engine, the switches in `SceneLayers`, the words in
  `scene-labels.ts` and the readings in mappers; the facade gains
  `placeProp`, `addProp` and what the view model passes on. It is 1,144
  lines at the base. A function this order writes takes at most four
  positional parameters, and an options object beyond that.
- **Design brief and the first pair** (WS-001 rule 25, at the operator's
  sizes, rule 29): the field stays the subject and a piece's needs must read
  at a glance among twelve to twenty pieces that may also carry health bars
  and numbers. A: four thin bars above a piece, one a need, in a fixed order.
  B: one mark above a piece for the need that presses most, drawn only while a
  need presses. One variable, what is drawn over a piece for its needs; both
  rendered at about 2080 by 1460 and at 360, read at 3840 by 1620; A then B
  with the round named.

  Each candidate is drawn by a function of its own, named for it, in a file of
  its own or beside the other in `needs-painter.ts`, so the one removed can be
  named. The rounds continue until the operator says the process is done, and
  the rejected implementation leaves the code when its round is decided.

  If the operator delays the rounds, declines a round, ends them without a
  pick or leaves a pair unanswered by handoff, the order ships the last
  candidate picked, or A where none was, removes the other implementation with
  its screenshots and record kept, and carries the rounds as this order's own
  follow-up (rule 25; WS-003 rule 8). The rule of cool (rule 28) applies in
  both directions.
- **Controls.** Every criterion names its control. Each from 2 to 10
  names a planted fault: the executor runs it when the behaviour is built,
  the clean arm first, and records both exit codes in
  `docs/evidence/WO-048/controls.json` with the one-line change that
  planted it. The three criteria the house fixes take the control their
  form allows. The use session's is the base, where step 1 records that
  the session cannot begin. The rounds' is the removed candidate's own
  files and function, listed before the removal. The gates' is each
  planted fault of criteria 2 to 10, which fails a command the gate
  declares, and a line planted inside `dependencies`.
- **One addition.** Before the walkthrough the executor asks the question
  the operator set in WO-037-D004, whether this is the coolest the outcome
  can be and whether it can go further, and may make one addition inside
  this order's own files with its case and its messages, recorded as a
  decision. It adds no dependency, page, rail tool or kind.

Rejected: the kept design's second item as one order, with a unit card, a
command on a unit and its menu, and scent beside this (axis: the house menu
opens only from its own trigger, a right-click is the send and two specs
pin it, a card needs a place in a column whose rounds are still open, and
scent is a second mechanism over the tile graph; each is a planned item of
its own, and an order is one design); an errand to a point or to another
unit (axis: nothing in this order sets one, and the item that brings the
command brings them); props inside `SceneGeometry` (axis: every prop step
would rebuild the tile graph and plan every route again, and the studies
build geometry by hand); native emoji for the props (axis: the baselines
are pixels and a system's emoji are not the repository's); care and an aid
post (axis: restoring health needs a heal in the feed and its label, which
reopens WO-047-D002 and D013; it comes with the item whose demo has
wounds); a draw at each choice (axis: a run is its seed and its steps, and
the look-ahead copies must not spend the stream); a mind for every unit by
default (axis: The Twenty's saved runs would stop replaying to the frames
they were pinned at); discontentment measured by each unit's own power
(axis: two branches with different powers would not compare on one
scale); an instrument on the strip (axis: WO-036-D011's crowding stands);
the planning rows typed (axis: a sequence of actions has no meaning where
an action is one use of one prop); personal names for Camp's pieces (axis:
a unit's labels are roles under both scene schemas).

Live-run surfaces at the base: the scene at `/scene` with its rail, field
tools, geometry list, text layer, layer switches, shelf, compare,
`?scene=<id>` and `?tool=<id>`, each exercised in WO-047's verification.
Created by this order: the rail's `mind` group (step 7), the prop tools
(step 8), the two layer switches (step 10) and Camp on the shelf and at
`?scene=camp` (step 13).

**Deliverables:** the two engine modules and their specs; the four typed
rows and the two kinds; the three painters, the rail group, the prop tools,
the two switches, the text readings and the compared series; the second
outcome form, the fixture checker's change, Camp's definition, composition
and known outcome and its story; the regenerated and new baselines;
`docs/evidence/WO-048/` with `README.md`, `controls.json`, `design/`,
`perf.md`, `walkthrough.md` and its screenshots; the documents.

**Execution plan:**

1. Base guard and base controls, for WO-048: the order is written against the
   target's `main` at `0f03947b3b13466f3b5a12e8113eb0bc810e411a`; in the
   target worktree
   `git merge-base --is-ancestor 0f03947b3b13466f3b5a12e8113eb0bc810e411a HEAD`
   exits 0 (a start that does not contain it stops for a planning pass), and
   the started commit is the order's base, written `<base>` below: the
   baseline of every later comparison, until an integration of the target's
   `main` replaces it with the integrated commit; then the route guard and
   activation as WO-005 step 1.

   Before any source changes, run what can run at the base:
   `npx nx test scene-engine`, `npx nx test scene`,
   `npx nx test scene-data-access` and `npm run check:fixtures` pass; the four
   rows of the Design's table read `untyped` in
   `libs/shared/catalog/src/data/tools-aifg-a.json`; `interpretedKinds` holds
   neither `mind.goals` nor `mind.select` and `fieldKinds` no `field.prop`;
   `railGroupOrder` holds six groups; `SceneDemo.shelf` in `scene-tokens.ts`
   names no `camp`, so the use session cannot begin at the base (criterion 1's
   control). A base that already does what a criterion promises, or a base
   command that fails, is recorded with its output and stops the order for a
   planning pass (product 14 §2).

   State once the bound the order needs, in working time and in worker uses,
   and record the operator's acceptance with
   `npm run resume -- accept-overrun` where they give one. Check: the
   decisions carry the started commit, each base result, the bound and the
   acceptance or its absence.
2. `libs/shared/scene-engine/src/lib/types.ts` (`Prop`, `props` on
   `SimulationState` and `SceneFrame`), the new `props.ts` (the kinds as
   data and how a prop step is read) and its spec, `interpreter.ts`
   (`field.prop` in `fieldKinds`; placing, replacing and clearing a prop
   with the geometry left the object it was; `nextShapeNumber` counting
   props;
   `leastValues` and `isSafeStep` for `places`, `use-seconds` and `prop`)
   and `simulation.ts` (`createSimulation`, `frameOf`), and `hash.ts` (the
   props folded in where the field has any, each by its shape number, kind,
   place, places and use time). Check: in
   `props.spec.ts` the case in which a prop step leaves the state's
   geometry the object it was and, no unit having a mind yet, every unit's
   route as it was, run alone.
3. `types.ts` (the needs, the mind, `mind` and its seed on `UnitState`,
   `needs` on `UnitFrame`), the new `mind.ts` (defaults, starting levels,
   the rise, discontentment) and its spec, `interpreter.ts` (`mind.goals`
   and `mind.select` in `interpretedKinds` with their handlers; the new
   parameter names in `readsParam`), `simulation.ts` (`createSimulation`;
   `advanceMovement` advancing minds; `frameOf`), `hash.ts` (needs folded
   in for a unit that has a mind),
   `libs/shared/models/src/lib/toolbox.ts` (`TransformKind`,
   `sceneTransformKinds`), `tools/scripts/catalog/check-catalog.mjs`
   (`sceneTransformKinds`) and
   `libs/shared/catalog/src/schema/tool-v1.schema.json` (the enum), with
   the decision that records the enum's growth. Check: in `mind.spec.ts`
   the case in which two runs from one seed start every unit at the same
   levels, run alone.
4. `types.ts` (`errand` with its four ticks on `UnitState`, and on
   `UnitFrame`), `mind.ts` (the three rules, the line at a prop and the
   turns to wait, the stages, the queue, choosing again after a prop step
   and the one function that ends an errand), `simulation.ts` (the one
   function that answers where a unit heads and its readers; `goalOf` and
   `goalReached` for an errand; `isAtRest`), `hash.ts` (an errand's prop
   and stage folded in) and `path-following.ts` (`planUnit`,
   `passWaypoints` and `replanAll` reading the route settings a mind
   implies). Check: in
   `mind.spec.ts` the case in which a unit whose food presses walks to the
   cookfire, uses it and comes away relieved, run alone.
5. `metrics.ts` (`discontentment`, `metricNames`) and `types.ts`
   (`SceneMetrics`). The three trial outcomes are regenerated with
   `WRITE_SCENE_FIXTURES=1 npx nx test scene-engine --skip-nx-cache` and
   formatted, the reason recorded, their `hashes` unchanged and the two
   demo outcomes byte for byte. Check: the engine case in which a trial of
   two rules from one seed parts and the two `discontentment` series
   differ, run alone.
6. `libs/shared/scene-engine/src/public_api.ts` exports the new types and
   functions and removes none. Check:
   `git diff --stat <base> -- libs/features/tools/src/lib/studies`
   prints nothing, and one movement study's spec that builds engine state
   passes, run alone; the whole Tools project runs in the Preflight line.
7. `libs/shared/catalog/src/data/tools-aifg-a.json` (the four rows typed
   as the Design's table gives them, with their `observable` and
   `toyMetric`), `libs/shared/catalog/src/data/catalog-summary.json` (the
   counts and the scene tools), `libs/features/scene/src/lib/models/scene-view-model.ts`
   (`RailGroupId`), `mappers/tool-mapper.ts` (`railGroupOrder`,
   `railGroupOf`), `facades/scene-labels.ts` (the group's word, the two
   kinds' words) and the messages in `apps/dotln/public/i18n/en.json` and
   `libs/features/scene/testing/src/lib/scene-en.json`. The catalog reads
   the four rows too:
   `libs/features/tools/src/lib/mappers/reading-mapper/reading-mapper.ts`
   holds a word for every `TransformKind` in its `#transforms` table and
   gains one for each new kind, with the `tools.transforms` messages in
   `en.json`, their copy in
   `libs/features/tools/testing/src/lib/tools-en.json`, and a case in
   `catalog-page.spec.ts` that opens the reading of `aifg-a:346` and of
   `aifg-a:350` and reads each kind's words, as WO-037 step 8 did for the
   fire kinds. Check: `npm run catalog:check` and
   `node --test tools/i18n-copies.test.mjs` exit 0, that case passes, and
   in `scene.facade.spec.ts` the every-offered-tool-at-its-defaults case,
   run alone.
8. `models/scene-view-model.ts` (`FieldToolId`, the coach's step),
   `composites/field-tools/`, `wrappers/scene-canvas/scene-canvas.ts` (a
   press with a prop tool chosen emits a placement),
   `containers/scene-page/scene-page.html`, `scene.facade.ts` (`placeProp`,
   `addProp`, the next shape number read over the props, a prop's numbers
   edited and a prop removed), `mappers/field-mapper.ts` (a prop's row and
   its numbers as a step names them), `composites/geometry-list/` (the
   rows, Add for each kind), `facades/scene-labels.ts` (the step's word,
   the values' and the kinds' words) and the messages. Check: in
   `scene.facade.spec.ts` the case in which a new prop is numbered past
   every shape the composition draws, run alone.
9. `mappers/frame-mapper.ts`, `renderers/text-scene-renderer.ts` and
   `composites/unit-list/unit-list.html` (a unit's needs, its errand's
   sentence with its reason, a waiting unit's place in line),
   `mappers/field-mapper.ts` and `composites/geometry-list/` (a prop's
   places taken and units waiting), `facades/scene-labels.ts` and the
   messages. Check: in `mappers.spec.ts` the case in which a waiting unit's
   row gives its place in line through a message, run alone.
10. The new `wrappers/scene-canvas/prop-painter.ts`, `needs-painter.ts` and
    `errand-painter.ts`, `canvas-scene-renderer.ts` (their place in the
    draw order, the two layers gated),
    `libs/shared/ui/src/styles/_field-skin.scss` (their tokens),
    `models/scene-view-model.ts` (`SceneLayerId`),
    `facades/scene-layers.ts` (the version-2 record, a version-1 record
    read), `composites/layer-switches/` and the messages.
    Check: in `canvas-scene-renderer.spec.ts` the case in which the
    renderer, driven with `needs` off and `errands` on, makes no call of
    the needs painter and still calls the errand painter, run alone.
11. `mappers/metric-mapper.ts` (`mapTrial` reading the compare's own list
    of series), `models/scene-view-model.ts` (`TrialView`),
    `composites/trial-compare/`, `facades/scene-labels.ts` and the
    messages. Check: in `mappers.spec.ts` the case in which a trial with a
    `discontentment` value in either branch lists that series first, run
    alone.
12. `libs/features/scene/src/testing/fixtures/scene-v1.schema.json` (the
    second outcome form), `tools/scripts/check-scene-fixtures.mjs` (a
    file's validator chosen by the schema it declares, an unknown schema
    refused, The Twenty's roster rule kept for that id, and the identity
    rule the checker has for the two demos kept for all three: a demo's
    file declares the form its name calls for and the id of the demo it
    is named for, or the check stops with `bundled scene id or schema
    differs from the definition`) and
    `tools/scene-fixtures.test.mjs`. Check: `npm run check:fixtures` exits
    0, the test's case for a file that declares an unknown schema refuses
    it, and so does its case for one demo's valid outcome standing at
    another demo's path.
13. Under `libs/features/scene/src/testing/fixtures/`: `scene-camp.json`
    and `scene-camp.composition.json`, their names in `fixtureNames`;
    `models/scene-tokens.ts` (`SceneDemo.shelf`),
    `providers/provide-scene-feature.ts`, `facades/scene-shelf.ts` and the
    messages (a title, what to watch and what to try). Check: in
    `scene.facade.spec.ts` the case in which `?scene=camp` opens Camp with
    its bundled composition, run alone.
14. `camp-known-outcome.json`, written by the engine's
    `known-outcome.spec.ts` under `WRITE_SCENE_FIXTURES=1` from the
    definition and composition files of step 13 and the composition's
    seed, through the table of demos that replaces the two ids, replayed by
    the feature's `known-outcome.spec.ts` from the same files and listed
    in `fixtureNames`; formatted with the target's formatter, and the
    write-and-format command the scene guide gives gains it. Check: a
    second write and format leaves the file byte-identical, and
    `npx nx format:check` passes.
15. The first rendered pair (A four bars, B one mark) at about 2080 by 1460
    and 360, read at 3840 by 1620, presented as A then B with the round
    named; the rounds, or the record of what the operator did instead, as
    the Design states; the other implementation removed with its record,
    the `ls` and the `grep` of criterion 11 run before the removal and
    after it, and both outputs kept in `controls.json`.
    Check: `docs/evidence/WO-048/design/comparisons.md` exists and names
    the pair.
16. `apps/dotln-e2e/src/scene-demos.spec.ts` and
    `apps/dotln-e2e/src/scene.spec.ts`: Camp opening from the shelf and
    from `?scene=camp`; a piece's needs and its errand read in the text
    layer; a prop placed by a press and by the geometry list's Add, then
    removed; a need switch turned off and kept across a reload; in The
    Twenty a cookfire placed and eight pieces given Goal-oriented behavior
    from the rail; axe; no overflow at 360, 768, 1440, about 2080 by 1460
    and 3840 by 1620 in each of the four scenes, with the field-height
    floors the spec already holds.
    `libs/features/scene/src/lib/containers/scene-page/scene-page.stories.ts`
    gains a story for Camp, and `apps/dotln-e2e/src/storybook.spec.ts`
    gains its id and asserts that it opens that scene. Check:
    `npx nx e2e dotln-e2e` exits 0.
17. The scene baselines the order changed regenerated on macOS with
    `npx nx e2e-visual dotln-e2e -- --update-snapshots=all`, with one new
    baseline for Camp at 1440, each image read at reading size before it is
    accepted and listed in `docs/evidence/WO-048/README.md` with what
    changed in it. Check: `npx nx e2e-visual dotln-e2e` exits 0.
18. One sample of frame time in the served production build at about 2080
    by 1460, from the browser's performance timeline, into
    `docs/evidence/WO-048/perf.md` with how it was taken: Camp's twelve
    pieces with all four layers on. Check: the file names the build, the
    size, the units, the layers and the sample's length, and its reading
    beside WO-047's two.
19. The walkthrough as WO-020 step 11, under `docs/evidence/WO-048/`, with
    screenshots at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620.
    Check: the files exist.
20. Documents: `docs/dev-reference/architecture/scene.md` (props, minds
    and needs, the errand and its one end, rest, the compared series, the
    two layers, Camp and the outcome forms; its composite list and its
    renderer seam brought up to the shelf, the layer switches and the
    painters as built) and `docs/ai-reference/scene-rules.md` (a prop is a
    field step and stops nothing; a mind draws only when it is given; a
    choice takes no draw; units that choose on one tick choose in the
    roster's order; one function ends an errand; a run is not at
    rest while a mind has work; a fixture is judged by the schema it
    declares). Check: `grep -ci "errand" docs/ai-reference/scene-rules.md`
    is at least 1.
21. The dependency check as the profile states it (§Run the app and its
    checks), run once with a line planted inside `dependencies` and once
    clean, both outputs kept in `controls.json` (criterion 12's control);
    `npm run check:bundle`; the Preflight line; gate plain and review.
22. The launchpad write-back (the profile's §The soldier scene map;
    WS-003's delivery state and §What exists; WS-001's table row) and the
    publish, review and records steps as the profile's route states them
    (§Publish a change), with the
    branch `feat/scene-lives-of-their-own`, the title `:sparkles: Give the
    soldier scene's pieces needs, errands and props, with a Camp demo`,
    `docs/evidence/WO-048/` and `docs/final-reviews/WO-048/`; the final
    reviewer commits the order's records on the order branch before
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
   in the served production build: Camp from the shelf, one piece followed
   from a pressing need to its relief, the queue at a cookfire given one
   place, a second cookfire placed and the queue seen to split, a bunk
   cleared under a piece walking to it, the three rules given from the
   rail and two of them compared, six pieces sent to a point and one of
   them seen, once there, to go off to tend a need and come back to the
   point before it goes off again, the two layers switched, and in The
   Twenty a cookfire placed and eight
   pieces given Goal-oriented behavior. The VER report carries a
   `## Walkthrough` section with the dated steps and screenshots at 360,
   768, 1440, about 2080 by 1460 and 3840 by 1620 under
   `docs/evidence/WO-048/walkthrough/`, and states in the verifier's own
   words what one piece did from a pressing need to its relief and what the
   comparison of two rules showed, as read from the page alone. Met only
   when every step completed and that statement is present. Rule 28
   applies: a sloppy or uncool scene fails here, and the verifier says so
   in their words; a UI issue at about 2080 by 1460 or 3840 by 1620 fails
   here (rule 29).

   Control: the base, where the session cannot begin: step 1 records that
   the shelf names no Camp and the rail no Minds group.
2. **What was saved before this order opens as it did.** Shown by
   `npx nx test scene-engine`, `npx nx test scene`,
   `npx nx test scene-data-access`, `npx nx test tools` and the `git diff`
   commands of its rows.
   - `git diff <base> --
     libs/features/scene/src/testing/fixtures/trial-known-outcome.json
     libs/features/scene/src/testing/fixtures/walls-known-outcome.json
     libs/features/scene/src/testing/fixtures/range-known-outcome.json`
     shows, in each of the three files, one added `discontentment` series
     whose every value is null and no other change to a value; the `hashes`
     and the fifteen series the files held are as they were.
   - `git diff --exit-code <base> --
     libs/features/scene/src/testing/fixtures/scene-twenty.json
     libs/features/scene/src/testing/fixtures/scene-v0.schema.json
     libs/features/scene/src/testing/fixtures/scene-numbers.json
     libs/features/scene/src/testing/fixtures/scene-gauntlet.json
     libs/features/scene/src/testing/fixtures/scene-numbers.composition.json
     libs/features/scene/src/testing/fixtures/scene-gauntlet.composition.json
     libs/features/scene/src/testing/fixtures/numbers-known-outcome.json
     libs/features/scene/src/testing/fixtures/gauntlet-known-outcome.json`
     exits 0.
   - `git diff --stat <base> -- libs/features/tools/src/lib/studies`
     prints nothing and `npx nx test tools` passes.
   - The legacy volley's case in `scene.facade.spec.ts` passes as it
     stands at the base: an export saved before health existed,
     imported through the page's import path, replays to its original frame
     hashes and rests on its original tick.
   - A layers record stored before this order is restored with its two
     switches and its label options as they were and with the two new
     layers on.
   - A trial kept before this order opens with its series as they were and
     no discontentment series.

   Control: with a unit that has no mind given starting levels and those
   folded into `hashFrame`, the known-outcome case fails.
3. **A piece with a pressing need looks after it.** Shown by
   `npx nx test scene-engine` and, for its last two rows,
   `npx nx test scene`.
   - Each need of a unit given `mind.goals` rises by its rate each second
     and stops at 100, and a unit given no mind step has no needs.
   - Two runs from one seed start every unit at the same levels, none
     above the press level.
   - With no need at the press level a unit begins no errand and does
     what it carries: on a field with no shapes an idle unit, a wanderer
     and a unit sent to a point each stand, tick for tick, where the same
     run without the mind step puts them.
   - A unit whose need presses heads for a prop that relieves it, reaches
     it, stays for the use time, and leaves with that need lower by what
     the kind relieves and any need the kind raises higher.
   - A prop step that carries `use-seconds` sets how long a use of that
     prop takes.
   - With a wall between the unit and the prop, a unit that carries no
     path tool follows a planned route round it, and a unit within the
     prop's reach across the wall, or past a wall's end that leaves a
     straight move clear for a point and not for the unit's body, has not
     arrived until it has walked round.
   - A unit held up for longer than half a second farther from its prop
     than twice the prop's widened reach has not arrived.
   - Twelve units carrying Separation, each with food pressing and one
     cookfire of one place on the field, all arrive and are served one at
     a time in the order they arrived, the roster's order deciding a tie.
   - A unit sent to a point, its group arrived, goes to a prop when a need
     presses and afterwards walks back to the point, round a wall and
     with no path tool, before it chooses again, though a second need
     presses all the while and though the point lies within reach across
     that wall from where its use ended; once back it chooses.
   - A run in which a need is still rising, or a unit is on an errand, is not
     at rest; a run whose needs have all reached 100 with no prop on the field
     is; and so is one, with no prop on the field, whose only need below 100
     has a rate of zero.
   - A prop step given to that run at rest sets it going: on the next
     tick a unit has an errand and the run is not at rest.
   - Through the page, pieces given minds and formed up on a field with no
     prop are not paused once the formation has settled: each holds its slot
     while its levels rise from one frame to the next, and the facade pauses
     only when no level is still rising. With every rate above zero that is
     when each has reached 100; with `rest-rate` given as 0 it is when the
     other three have, rest still below 100.
   - Through the page, a run of pieces with minds and no prop that the
     facade has paused at rest plays on when the geometry list's Add
     places a prop, and its next tick starts an errand with Play not
     pressed, motion not being reduced.

   Control: with the function that answers where a unit heads answering
   the objective for a unit on an errand, the fourth row's case fails.
4. **The three rules choose differently.** Shown by
   `npx nx test scene-engine` and `npx nx test scene`.
   - Where the prop for the need that presses most relieves little and
     another prop would leave the unit less discontented, Simple selection
     chooses the first and Overall utility the second.
   - Where a prop raises a need that is already high, Simple selection
     chooses it for the need it relieves and Overall utility passes it
     over.
   - Where the prop Overall utility chooses is far and a nearer one is
     nearly as good, Timing chooses the nearer, and with `time-weight` 0 it
     chooses as Overall utility does.
   - Of two props equal under the rule the one with fewer turns to wait
     is chosen though it is the farther, with equal turns the nearer, and
     of two equally near the lower shape number.
   - Timing counts the wait: where the prop Overall utility chooses has a
     line and another that relieves a little less has none, Timing chooses
     the other.
   - Three units that choose on one tick, with two cookfires of one place
     of which one is nearer to all three: the first in the roster takes
     the nearer, the second the other and the third the nearer.
   - A prop no route reaches is passed over, and a unit with nothing to
     choose stays where it is.
   - Two runs from one seed make the same choices on the same ticks.
   - A unit at levels 50, 20, 0 and 80 measures discontentment 0.93
     whether its rule's `utility-power` is 2 or 4, and 1.04 with its first
     level at 60; two branches given different powers report equal series
     until a level differs.
   - Two frames equal but for the prop a unit's errand names, or but for its
     stage, or but for one prop's shape number, its kind, its place, its
     places or its use time, each in a case of its own, have different hashes,
     and two branches from one seed whose rules choose different props part on
     the tick of the choice.
   - Two branches from one seed that differ in one prop step alone, its kind
     (a bunk where the other places a cookfire, at the same shape number and
     place, with the same `places` and `use-seconds` given), its `places` or
     its `use-seconds`, part on that step's tick, before any unit behaves
     differently, and a comparison of them marks that frame.
   - A comparison of two rules from one seed gives each branch a
     discontentment series, marks the frame at which they part, lists that
     series first, and gives in that series' line each branch's last value,
     as the compare gives it for every series it lists, so the page says in
     figures which rule left the camp less discontented.

   Control: with Overall utility scoring only the need that presses most,
   the first row's case fails.
5. **An errand ends, or is chosen again, for each cause.** Shown by
   `npx nx test scene-engine`, one case for each row.
   - A use that is complete leaves a unit nothing drives to the objective
     with no errand, and the unit that waited longest takes the place.
   - A unit that goes down while using a prop frees its place.
   - A prop cleared by its shape, or with the whole field, ends every
     errand to it whose use is not complete, and a unit whose need still
     presses chooses again.
   - A unit coming back from a cookfire it has used keeps its errand when
     that cookfire is cleared, or replaced, on its way: it reaches the
     point before it chooses again, though rest presses all the while and
     a bunk stands on the field.
   - A `field.prop` step that names a prop's shape ends every errand to
     the prop it replaces whose use is not complete, and a unit that was
     walking a planned route to it follows that route no further: on the
     next tick its route leads to the prop it then chooses, or it has
     none.
   - A step that places a second cookfire beside a cookfire of one place
     with one unit using it and four waiting makes the four choose again
     on the next tick: the unit using goes on, units leave the line for
     the new cookfire by the turns each would wait, and a unit that stays
     keeps its arrival tick and so its place in line.
   - A wall that leaves no route to a unit's prop ends its errand.
   - An objective step ends the errand of a unit that steers for the
     objective; the unit goes, and once its group has arrived and a need
     presses it chooses again.
   - A unit placed in a formation loses its errand and holds its slot
     while its needs rise.

   Control: with the knockout taken out of the function that ends an
   errand, the second row's case fails; with the cleared prop taken out of
   it, the third row's case fails; and with it ending the errand of a unit
   coming back from the prop that was cleared, the fourth row's case
   fails.
6. **A prop is a field step.** Shown by `npx nx test scene-engine`,
   `npx nx test scene` and `npx nx test scene-data-access`.
   - A `field.prop` step places a prop of the kind its `prop` names at its
     `x` and `y`.
   - A unit walks across a prop's place, a bullet passes it, and a route
     planned across it is the route planned without it.
   - A prop step leaves the state's geometry the object it was, and
     leaves the route and the `replans` of every unit whose errand it does
     not change as they were: a unit with no mind, a unit on no errand, a
     unit using a prop and a unit that chooses the prop it had.
   - A shape drawn in the page is numbered past every wall, obstacle and
     prop on the field and every shape a step of the composition names.
   - With a prop tool chosen, a press on the field places that kind there
     as a step at its true tick, and the geometry list's Add places one by
     keyboard.
   - A prop's numbers edited in the geometry list replace it, and its
     Remove takes it off.
   - A prop step the store could not read back is never made, and an
     import that holds one is refused: a kind outside the list, fewer than
     one place, or a use under a tenth of a second.
   - An export that holds prop and mind steps, imported through the page's
     import path, replays to the frames of the run it was exported from.

   Control: with `nextShapeNumber` counting walls and obstacles only, the
   fourth row's case fails.
7. **The rail offers the four tools the Design's table lists.** The list
   is frozen at this order's filing. Shown by `npx nx test scene` and
   `npm run catalog:check`.
   - The rows `aifg-a:346`, `aifg-a:349`, `aifg-a:350` and `aifg-a:351`
     carry the kinds, parameter names, units, defaults and bounds of the
     Design's table, held by a spec that writes the table out.
   - The rail lists the four in a seventh group, `mind`, after `fight`,
     and still offers exactly the rows typed with a kind the engine runs.
   - `git diff <base> --
     libs/shared/catalog/src/data/tools-aifg-a.json` changes those four
     rows and no other.
   - `interpretedKinds` equals both `sceneTransformKinds`, and
     `TransformKind` and the schema's enum hold both new kinds.
   - Each of the four runs at its defaults on twelve units with every
     parameter read, in the case that runs every offered tool so.
   - The engine's default rates, press level and rule are the rows'
     defaults.
   - `npm run catalog:check` passes with the summary's counts and scene
     tools following the four rows, and `aifg-a:352`, `aifg-a:354` and
     `aifg-a:356` are still untyped.

   Control: with one parameter's default changed in `aifg-a:346`, the
   first row's case fails; and with `mind.select` left out of
   `sceneTransformKinds` in `toolbox.ts`, the fourth row's case fails.
8. **What a mind does can be read.** Shown by `npx nx test scene` and, in
   Camp, `npx nx e2e dotln-e2e`.
   - A unit with a mind reads its four needs in its row of the text layer,
     and a unit with none reads none.
   - A unit on an errand reads what it is doing, at which prop, for which
     need and for which rule's reason, each word a message with named
     placeholders.
   - A waiting unit reads its place in line.
   - A unit coming back reads that it is going back to the point and names
     the kind of prop it used, and reads the same after that prop is cleared
     and after a `field.prop` step puts a bunk at a used cookfire's shape
     number, when it still names the cookfire.
   - A prop's row in the geometry list reads how many of its places are
     taken and how many units wait.
   - Driven with `needs` off and `errands` on, the canvas renderer makes no
     call of the needs painter and still calls the errand painter, and with
     them the other way round, the reverse; the props are painted either
     way.
   - Each of the two switches is reached and changed by keyboard, and a
     switch turned off is still off after a reload.

   Control: with the needs painter called whatever the set holds, the sixth
   row's case fails: the renderer's case finds the needs painter called with
   `needs` off.
9. **Camp as the shelf opens it is the Camp that is pinned.** Shown by
   `npx nx test scene-engine`, `npx nx test scene` and
   `npm run check:fixtures`.
   - `camp-known-outcome.json` reproduces its frame hashes across two runs
     of the definition and composition files the provider opens, and holds
     an errand begun, a wait at a full prop and a route planned round the
     windbreak, each with its tick.
   - The run the page makes when Camp is opened from the shelf has those
     frame hashes, and so has the run `?scene=camp` opens.
   - From Camp's shipped steps, a comparison of Simple selection with
     Overall utility given to all twelve at the start parts inside the ten
     seconds the page's compare runs, and the two discontentment series
     differ.
   - `check:fixtures` judges each fixture by the schema it declares: the
     two shipped demo outcomes under `scene-demo-outcome-v1`, Camp's under
     `scene-demo-outcome-v2`, and a file that declares a schema the checker
     does not know is refused.
   - `check:fixtures` still holds each demo's files to that demo: one
     demo's valid outcome standing at another demo's path is refused, for
     each of the three.
   - Camp validates under `scene-v1`, and its bundled composition passes
     the reader the page imports with.

   Control: with one step of Camp's bundled composition changed, the first
   row's case fails; and with a demo outcome's declared schema changed to
   one the checker does not know, `check:fixtures` fails.
10. **The page holds at every size.** Shown by `npx nx e2e dotln-e2e` and
    `npx nx e2e-visual dotln-e2e`.
    - No horizontal overflow at 360, 768, 1440, about 2080 by 1460 and
      3840 by 1620, in The Twenty and in each of the three demos, and the
      field keeps the heights `scene-demos.spec.ts` holds with both
      disclosures open.
    - Axe finds nothing at the board spec's threshold.
    - The visual suite passes, and `docs/evidence/WO-048/README.md` lists
      each regenerated or new baseline with what changed in it, every one
      a `scene-*.png`.

    Control: with the field tools' row given a fixed width wider than 360
    pixels, the first row's case fails at 360.
11. **The design rounds, whatever the operator did (WS-001 rule 25; WS-003
    rule 8).** `docs/evidence/WO-048/design/comparisons.md` records the
    first pair (A four bars, B one mark) at about 2080 by 1460 and at 360
    and every later pair, and the decisions file keeps every pick the
    operator made, round one's included, and how the rounds stood at
    handoff, which is one of these: the operator's word that ended them;
    the operator's word that delayed them; the round the operator
    declined, or the word that ended them without a pick, with that
    round's pair; or, where a pair went unanswered by handoff, the first
    or a later one, that pair and the times it was presented. In each case
    the decisions name the candidate that shipped, the last one picked or
    A where none was, and what was removed: each file only the removed
    candidate used, where it had one, on which `ls` prints nothing, and
    the removed candidate's drawing function by its name, for which
    `grep -rn "<name>" libs/features/scene/src` prints nothing.

    Control: run before the removal, the same `ls` and `grep` print the
    candidate's files and its function; the executor keeps that output in
    `controls.json` beside the empty output after it. No program reads the
    record's own entries: the verifier reads the comparisons and the
    decisions against the list above, so this control reaches the removal
    and nothing else.
12. **The gates.** `node scripts/target-gate.mjs WO-048 --review` records a
    passing row for every declared command with no tracked-byte mutation,
    `package.json`'s `dependencies` keys equal the base's, and
    `npm run test:docs` passes in the launchpad order worktree; the
    Preflight line ran before the first full gate.

    Control: each planted fault of criteria 2 to 10 fails a command the
    gate declares, as `controls.json` records, and with a line planted
    inside `dependencies` the profile's dependency check shows it. That
    the row holds every declared command is the launchpad's own check: a
    review reading refuses a row that leaves one out (`targetGateEvidence`
    in `scripts/lib/target-gate.mjs`), which the launchpad's suite tests,
    and this order plants no fault in the launchpad's records.

**Evidence gate:** the gate rows, `docs/evidence/WO-048/README.md`,
`controls.json`, `design/`, `perf.md`, `walkthrough.md` and its screenshots,
and `docs/evidence/WO-048/host-qualification.md`.

**Known issues and carry-ins:**

- **WO-047's three open follow-ups stay WO-047's.** The delayed rounds on
  where the shelf and the layer switches sit (`FUP-53b1e09874d73d98`), the
  field height the two disclosures take when open
  (`FUP-2e5992b92947a5bf`) and a number's box hiding a standing piece
  (`FUP-e7ae5330e0c32ade`). This order adds two switches to the layers'
  disclosure and four tools to the field tools, moves neither, and changes
  neither `label-painter.ts` nor `floating-labels.ts`, so the third does
  not reopen; the field keeps the heights the browser spec holds
  (criterion 10).
- **Verification's named step (WO-024-D031).** Once `verification-result
  pass` is recorded, the verifier's session writes the draft's body from the
  Objective, with no launchpad identifier in it, which the publish helper
  refuses in a target's pull request, to
  `docs/evidence/WO-048/draft-body.md`, opens the draft from the launchpad
  root with `node scripts/worktree.mjs publish WO-048
  --target-worktree --draft --branch feat/scene-lives-of-their-own --title
  ":sparkles: Give the soldier scene's pieces needs, errands and props,
  with a Camp demo" --body-file docs/evidence/WO-048/draft-body.md` and
  files `docs/evidence/WO-048/preview-pr.json` before it ends; the kit
  admits the draft form only in that phase. The draft and its workflow runs
  are a final-review obligation and never a criterion.
- **The orders that follow in the scene's files.** WO-045 (the inspector's
  study link, two engine exports and the search trace), WO-035 (the rail's,
  inspector's and log's text through the translator, which then covers the
  four rows typed here) and WO-018 (The Twenty as a built toy) are
  sequenced after this order and integrate the target's `main` by their own
  first steps. WO-040 and the research batches run beside it and touch
  nothing in the scene; after one of them merges, this order integrates the
  target's `main`, keeps both sets of English messages and runs
  `node --test tools/i18n-copies.test.mjs` before it lands.
- **What comes after it in WS-003.** An order given to a piece, scent and
  talk are planned items designed against this order's errand, props and
  layers; a pass files the next one when this order is released, the one
  the operator's play picks.
- **Beside other orders on one host.** Playwright serves the app on 4200
  and Storybook on 6006 and reuses no server, so a browser run waits for a
  sibling order's to end and is run again when a port was taken; a failure
  to bind a port is no finding about this order.
- **Baselines are macOS pixels.** The scene's baselines are tracked for
  darwin and CI reads them on macOS; a session on another system records
  that it regenerated none and leaves step 17 to a session on macOS before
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

**Non-goals:** a command on a unit or a prop and the menu that gives it; a
unit card; an errand to a point or to another unit; scent and its heat
layer; talk, voices, ties and shouts; care, an aid post and healing (planned
items of WS-003's first phase); the planning rows `aifg-a:352` and
`aifg-a:354`; sides, teams and a unit choosing its own target; line of
sight; the influence and frag rows; state machines and behaviour trees;
Pursue, Evade and Flee; speed, step back or a scrubber; an instrument on
the strip; any change to `label-painter.ts` or `floating-labels.ts`, or to
where the shelf and the layer switches sit; a study, and the inspector's
link to one (WO-045); the catalog's mined text through the translator
(WO-035); Babylon.js; any runtime dependency; any change to The Twenty's
roster or schema.

**Operator-review assumptions:** the operator

- accepts four needs, food, rest, company and fun, at default rates of 4,
  2, 3 and 2.5 points a second and a press level of 50;
- accepts that an order to go comes before a mind: a piece that is sent
  drops its errand, a formed piece holds its slot, and each errand of a
  sent piece ends back at its point;
- accepts that a piece with a mind finds its way round walls wherever it
  heads, that a piece reads the line at a prop when it chooses, and that a
  camp plays until they pause it;
- accepts props drawn as marks from the field skin and not as emoji, and
  Camp's twelve pieces named by their roles;
- judges the first pair and ends, delays or declines the rounds in their
  own words, or says nothing and finds A shipped with the rounds carried;
- reads the one draft pull request before final review, which the final
  publish reuses.


Filed from the launchpad Launchpad at commit bbd6907d78d3103cf94d8f0dfeed7b43fb6148b3, where this record's path was docs/work-orders/WO-048-scene-lives-of-their-own.md: its relative links resolve at that commit on the launchpad, whose order branch history the launchpad records publish pushes, and not in this repository.
