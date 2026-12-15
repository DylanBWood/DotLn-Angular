# WO-049 — A figure to beat: courses with a figure and marks, a deck of knobs that answers while it is dragged, the whole attempt drawn on the field, a best to race and courses rolled from a seed

**Model:** any capable model; state the model and effort actually run
(07-execution-guide.md §Model-specific notes). The order is written for the
operator's Codex capacity (WS-003 rule 9): the executor and its workers on
the instance's `default` worker for Codex, which `npm run worker -- list`
prints. The attended phrases on either host and `drive: WO-049 --host codex`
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
page: three of the twelve are the house's fixed criteria (the use session,
the rounds and the gates), each of the other nine is one behaviour with
its command, its rows and a control, two of them settled by unit tests
alone, and WO-048, an order with twelve on the same feature, passed its
first verification with twelve of twelve.
**Cost:** adds to `libs/shared/scene-engine` three modules with their specs
(`attempt.ts`, `course.ts` and `roll.ts`) and their exports in
`public_api.ts`, and changes no other file of the engine; adds to
`libs/features/scene-data-access` a store for bests with its stored shape
and its spec; adds to the scene feature a course page (a container, a
layout, five composites, a facade, a mapper, a painter for the paths, a
runner port with a worker and an inline runner, a ledger of what the
runner has answered, a source of the rail's tools, and a ladder of six
courses in one file under a new schema) and
changes its routes, its provider, its tokens, its testing kit, the canvas
wrapper, the renderer where it calls the new painter, and the lines of
`scene.facade.ts` that keep The Twenty's address and that load the rail's
tools; changes `apps/dotln/project.json` and adds a TypeScript configuration
for the worker; changes `tools/scripts/check-scene-fixtures.mjs` and
`tools/scene-fixtures.test.mjs`; adds messages to
`apps/dotln/public/i18n/en.json` and the testing copy `scene-en.json`; adds
one e2e spec, changes the opening address in three, and adds a story with
its line in `storybook.spec.ts` and about seven baselines; the documents
`scene.md` and `scene-rules.md` and the Scene row of the root `README.md`;
about 77 source files, an estimate. Adds no
runtime dependency, no tool script, no rail tool and no kind. Removes the
unpicked design candidate.
Wall-clock: about 5 h 0 min to 9 h 0 min of executor work plus the design
rounds and the fixed cycle, the planner's estimate from WO-048's 2 h 29 min
and WO-047's 3 h 9 min of implementation for about forty files each and no
measure; unknown until run. Recurring work added to the target's gate:
three engine spec files and the ladder's two, which together run about
3,000 attempts, some 2,300 of them the rows on dead cards and knobs, a
minute or two in one thread (the planner's probes ran twenty-four to
fifty-six attempts of twenty pieces a second in one thread on its own host,
outside any test runner; a course added later adds its hand's cards and
knobs to those rows, at most 570 attempts), the course
facade's, the runner's and the composites' cases, about fifteen e2e cases
and about seven baselines; the gate's time before is 0 h 2 min for the
plain selection and 0 h 2 min for the review selection as WO-048-D014
recorded them with a warm task cache, and after is unknown until run: the
executor records both selections' times from the gate's rows in the
decisions. Context bytes: 182,716 bytes of engine TypeScript and 259,084
bytes of scene TypeScript, templates and Sass in the feature and its data
access at `220a248` (excluding specs and stories), `scene.md` (41,299),
`scene-rules.md` (9,857), WS-003, WS-001's rules and design rules, this
order; about 600 KB for the executor, an estimate. Commands added in the
target: none. Tokens: unknown until run. Steps: 25. Re-mints: none.
Refutations paid: this pass's receipt.
**Nomination provenance:** the operator's two directions of 2026-12-14,
given while the pass that files this order was running. The first: as the
scenes stand the operator cannot picture more than 30 to 60 seconds with
their knobs, the number they want is five to six hours, and the questions
they kept running behind WO-048's work are to be applied to the scene's
updates, of which they judge about a tenth was taken (ignored capture
`docs/intake/notes/planning-2026-12-14-hours-of-play.md`, SHA-256
`c258c096a146c930953aae831fdf0b77e3e5951f4a26537b0803897e74f5155a`). The
second: World of Warcraft is the example, a core that is engaging by itself
first and features layered on top of it afterwards (ignored capture
`docs/intake/notes/planning-2026-12-14-engaging-core-first.md`, SHA-256
`308a7d851b68005ec377d9f10b11227932ab1aef16270ea52bc741cb214316b1`). The
questions are in the ignored captures
`docs/intake/notes/wo048-execution-muse.md`, SHA-256
`a38cf4196085faa7b55f13fdc416c5d2e235246f131ab3425dce8fb1ed6bcf82`, and
`wo048-execution-code.md`, SHA-256
`45d68ec8687c6d9f0d77b9df6991bc6b79dc2d3b47267dad453c1712782a4a61`. Earlier
the same day the pass had filed a repair of Camp under this identifier; the
directions came before any review had judged it and before any session had
activated it, and the pass rewrote the order as the core. Camp's repair is
kept as a planned item of WS-003 with its design and its measurements in
the pass document, and the three follow-ups it answered
(`FUP-d9c69dd65c9317f9`, `FUP-17945f66c947846f` and `FUP-91e32608646ce891`)
are deferred to it. Planner-synthesized by the
[2026-12-14 pass](../planning/passes/standard-pass-v1-14-0-a-camp-that-holds-2026-12-14.md),
which read the engine's fight and knobs, the page's play loop and what
makes a core hold in three research reports, measured the loop on the
released engine with twenty-six read-only probe scripts, and chose this
core among five; the operator reverses the choice by naming another. Opaque
identifier, not a priority.
**Depends on:** WO-048 merged (hard: the scene as `DotLn Angular v0.16.0`
released it, which this order builds beside and leaves as it is: the
engine's run and frames, the renderer and its layers, the ghost painter,
the shelf and its four scenes).
**Workstream:** WS-003

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-048",
    "relation": "hard",
    "reason": "the scene as released in DotLn Angular v0.16.0: the engine's run and frames, the renderer and its layers, the ghost painter, and the shelf with its four scenes, which this order builds beside and leaves unchanged"
  }
]
<!-- dotln-dependencies:end -->

**Cites (read these sections):** `docs/workstreams/WS-003-scene-toolbox.md`
(the rules and §Layout); `docs/workstreams/WS-001-dotln-angular.md` (house
rules 1, 5, 8, 9, 10, 11, 12, 14, 15, 18, 21, 24, 25, 26, 28, 29 and 30;
§The app and its sub-apps: the design rules G1 to G6, the operating rules I1
to I3, §Design direction); `docs/repositories/dotln-angular.md` (§Run the
app and its checks, §Registered gate, §The soldier scene, §Publish a
change); `docs/operator/README.md` (§The app and its subject, and the
standing preference The draft at verification); the target's
`docs/dev-reference/architecture/scene.md` and
`docs/ai-reference/scene-rules.md`; the Angular documentation's guide to
web workers and the application builder's `webWorkerTsConfig` option.

**Objective:** (the operator's session, WS-001 rule 24) the operator opens
the app at about 2080 by 1460. It lands on the scene's first course, **Open
ground**: twenty pieces scattered over the field, a point in the middle,
and a figure to beat. The attempt plays once. The pieces gather on the
point, and the path each took stays drawn on the field with a mark
wherever two of them touched. Beside the field is the deck: four cards, A\*,
Arrive, Separation and Collision avoidance, each with its knobs. The figure
says what it is made of: the seconds the group took, a second for each
touch and five for each piece down, as a mean over five starts.

The operator drags Separation's weight down. While the knob moves, the
figure moves with it, the paths on the field redraw, and under the knob a
curve shows the figure across the knob's whole range with a dot where the
knob stands. Low on the range the curve climbs and then breaks off, where
the group no longer arrives. They hold the playhead at four seconds and
turn the knob again: the pieces stand where they would be at four seconds
under each setting. They let go on a figure under the house's. The first
mark lights, the figure becomes their best, and the next play races it as a
ghost.

They go on. On **The door** they add Path smoothing from the hand, take it
out again and undo that. On **Two needles** the house has no figure, and
the page says why: on every start its twenty runners are blocked, because
the route tool finds no way through a door that narrow. They take A\* out
and get a figure. They put it back, add Two-level formation steering,
choose the column and get a better one. They add Seek and move its start
along, and the board answers at each half second it passes. Started at
once, it breaks the column up short of the first needle and the figure is
four times the column's. Started eight seconds in, the figure falls under
the column's. The curve under that card's start shows the shape at the
seventeen starts it samples: highest at once, lowest six and a half seconds
in, and level at the column's own figure from the nineteenth second on.

On **Under fire** numbers float off the hits, and a set-up that crosses in
a line loses one piece where the house loses eight. They reload the page
and find their marks and bests. They roll a course nobody drew, with the
house's figure to beat, and roll again. They open free play from the
course page: The Twenty stands as it did, and the three demos open and
play as before.

What the operator learns is whether the loop holds them. What they decide
is which layer goes on it next: more kinds of rolled course, a second side
to fight, or a camp course.

**Observed gap (checked 2026-12-14 at `220a248`, `DotLn Angular v0.16.0`):**
the scene has knobs and nothing to turn them for.

- **Arrival.** The app's root redirects to `/scene`
  (`apps/dotln/src/app/app.routes.ts`), which opens The Twenty standing
  still. Nothing calls `play()` on load. Something moves only after the
  operator has selected units, chosen a tool and applied it. In the 1440 by
  900 baseline `scene-1440.png` the drawn field is about a fifth of the
  screen, by eye.
- **A knob.** A slider's drag reaches only the pending parameters
  (`setParam` in `scene.facade.ts`). The run hears a change on release
  (`commitParam`), as a new step appended at the current tick. Steps only
  append, and nothing undoes one. A restart, a change of selection or an
  opened demo ends live tuning, and the knobs open at the catalog's defaults
  again.
- **Time.** The clock runs at real time with at most four steps a frame
  (`mostStepsPerFrame` in `scene-clock.ts`). There is no speed, no scrub
  and no step back. A comparison of two branches runs on the page's thread
  (`compare` in `scene.facade.ts`, `runTrial` in `trial.ts`), and a search
  of the app's and the libraries' TypeScript for `new Worker` finds
  nothing.
- **Stakes.** The strip holds twelve instruments. None has a target, a
  best or a result, and nothing says how a run went.

The engine underneath already has a landscape worth searching, which the page
hides. The pass ran the released engine alone, with twenty-six read-only probe
scripts, through the runtime's type stripping and outside any test runner. An
attempt was twenty pieces run from tick 0 until the group was there or 2,400
ticks had passed, 3,000 on two needles and on a rolled course. The group is
there when the engine's stopwatch for it has stopped and every runner still
standing is `arrived` or `formed`, the engine's own word for a piece; the
figures below are under that reading, and the last bullets say why the
stopwatch alone is not enough.

A figure was the seconds to arrival, plus one for each touch between two
pieces, plus five for each piece down, and none where the group never arrived.
A set-up's figure was the mean over five starts, each scattered by up to one
field unit by a generator local to the probe, so the executor's figures will
differ a little from these.

- An attempt took 38 milliseconds in one thread (12,635 in 474.8 seconds).
- On one start a figure jumps by about a second as a knob moves a step. As
  a mean over several starts it is smooth enough to read.
- On open ground, the first course, every knob of the house's cards moves
  the figure, where the house has 12.69. Separation's weight has no figure
  below about 0.9 and is lowest, 8.65, at 2.5. Arrive's weight has none at
  0 and none from about 1.6 up, with 11.62 at 0.63. Collision avoidance's
  weight gives 49.08 at 0, with 44 touches, 10.99 at 1.25 and 16.75 at 5.
  Arrive's slow radius has none up to about 7 and is lowest, 7.29, near
  35.
- On a course with one door eight units wide, the figure across each knob
  of the house's own cards has a cliff and a valley. Separation's weight
  has no figure below about 0.9 and falls from 19.34 there to 11.05 at 2.5.
  Collision avoidance's weight gives 46.20 at 0, 13.91 at 1.25 and 21.15 at
  5. Arrive's slow radius has no figure up to about 7 and is lowest, 12.83,
  near 25. Its time to target has no figure below about 0.2, is lowest,
  14.04, near 0.4, and reaches 30.63 at 2.
- A seeded random search of 120 set-ups for each family of tools found
  these figures, each the best of its family:

  | Course | The house | Its own cards, tuned | With the path tools | A formation |
  | --- | --- | --- | --- | --- |
  | Open ground | 12.69 | 7.59 | 5.10 | 7.90 |
  | The door, 8 wide | 17.74 | 10.15 | 8.24 | 30.71 |
  | Two doors | 17.48 | 12.12 | 8.62 | none arrives |
  | The slalom | 23.72 | 14.55 | 11.82 | none arrives |
  | Two needles, 3 wide | none arrives | none arrives | none arrives | 32.45 |

- The best set-up differs by course. The tuned set-up found for open
  ground gives 12.60 on the door, where the door's own gives 10.15, and the
  best found for the slalom with a path tool gives 9.66 on two doors, where
  two doors' own gives 8.62.
- On two needles the route tool is what stops the house. A\* plans over
  tiles 2.5 wide and crosses a wall only along a row of tile centres that a
  piece's body clears (`tileGraph` in `graph.ts`). A door 3 wide at y 38.5
  to 41.5 holds no such row, so every runner's route is blocked and the
  stopwatch has nothing left to time. That holds whatever the other cards
  are set to and with any path tool added, which is the table's row.

  With A\* taken out the house's other three cards arrive: at 36.62 with the
  catalog's defaults, 27.54 tuned, and 24.97 with Priority steering added. A
  formation given after the route tool takes the pieces off their routes, and
  a column gets through, at 35.21 with its other knobs at the catalog's
  defaults and 32.45 tuned, where a wedge and a line do not.
- When a card starts is a knob with a landscape of its own. On two needles,
  with the house's cards and a column, Seek as one more card gives 153.48
  started at second 0, 54.06 at second 4, 33.75 at second 8 and 38.55 at
  second 14. At the seventeen starts a curve samples across the course's fifty
  seconds it gives 153.48 at once, 42.36 at second 3, 33.77 at 6.5, 34.14 at
  9.5, 36.55 at 12.5, 36.53 at 15.5, and the column's own 35.21 at each of the
  eleven from second 19 on.

  A\* as that card leaves no figure when it starts before second 15, for it
  blocks every runner still short of a needle, and from second 15 to 17.5 it
  leaves one between 43.71 and 51.01, above the column's. A card that starts
  after the group is there changes nothing: from second 18 on, either card
  leaves the column's 35.21. The best found of that family, a line let go by
  Seek at second 7 with the house's knobs tuned, gives 23.25, against 32.45
  for the best formation alone.
- Under fire a set-up decides who is left. With six launchers at a damage
  of 24 and two shots a second, as means over six starts, the house loses
  7.8 of twelve runners for a figure of 52.16, a blend with path smoothing
  loses 2.5 for 21.43, and a line formation at a spacing of 2 loses 1.3 for
  15.52. A fixed formation with the route tool taken out loses 3.2 for
  30.66. At a damage of 12, or at one shot a second, the house loses fewer
  than two.
- Forty courses rolled from seeds, each one to three walls with one or two
  doors four to ten units wide, all leave the house a figure over five
  starts. A tuned set-up beats the house on all forty, at a median 52% of
  its figure, and which of two tuned set-ups is the better changes from
  roll to roll: one on eighteen of the forty, the other on twenty-two.
- Of sixteen movement tools added to the house's set-up on the door, every
  one changes the attempt at some value of a knob but Dijkstra's algorithm,
  which finds A\*'s route. Cost functions changes it only with a travel
  weight below 1.
- Every card and every knob is alive on every course that offers it. A
  hand holds its course's tools and those of the courses before it, so the
  six hands offer sixty-six cards and 167 knobs between them. Each was
  judged over every start of its own course, in set-ups made of that
  course's hand at values the deck can give: a card by a set-up with a
  figure that is judged differently without it, a knob by two of its
  values judged differently. A change between a figure and none counts,
  and a change no figure shows does not.

  Sixty-two of the cards and 153 of the knobs showed it with the tool beside
  the house's cards and one knob moved at a time, fifty of the cards at the
  catalog's defaults. On two needles, where the house's four cards have no
  figure, that was beside its other three, or after a column.

  The rest need a second thing moved. Priority steering's separation priority
  moves nothing until the card's avoidance or seek priority leaves its
  default: on two doors 13.23 at its default against 11.83 at 1, once the
  avoidance priority is 2. On under fire three knobs of Obstacle and wall
  avoidance move nothing until its look-ahead is raised, and its avoid
  distance only with the whisker angle raised as well. On two needles A\* and
  the three path tools have a figure only as late cards: after the house's
  other three cards and a column, A\* from second 15 gives 46.84 against the
  column's 35.21, its heuristic moves that, and each path tool beside it moves
  it again, Path following with its waypoint radius at its least.
- On the first twelve courses rolled, fourteen of the sixteen tools change
  the house's judgment at the catalog's defaults on every one. Arrive and
  Path following wait on a knob, as they do on the ladder, and were not
  searched further there.
- The engine's stopwatch starts again when a later step first sends a
  piece to the point. On the door, with Arrive and A\* given from five
  seconds and nothing driving a piece before, it reads 12.1 seconds on a
  start that took 17.1 from tick 0.
- The stopwatch can stop with runners left behind. It times the pieces
  heading for the point and leaves out a piece whose route is blocked and
  the followers of a fixed formation (`objectiveDrivers` in
  `path-following.ts`).

  On two needles as the pass first drew them, with A\* given again at second
  10 to a column, it stopped with two runners at the point and eighteen
  blocked short of the second needle, for 31.65 where the column alone gave
  41.66. That column's own stop left four runners short of slots which, by the
  column's length, lay past the field's edge. On open ground a fixed
  formation's leader stops it with sixteen followers still on their way.
  Asking as well that every standing runner be `arrived` or `formed` moves
  none of the other figures here: on every blend, route and two-level set-up
  measured, the two readings agree to the tick.
- A whole attempt's frames, put through the runtime's own serializer as a
  message between threads would be, weigh 4.6 to 15.4 megabytes and take 19
  to 84 milliseconds to read back in one piece. One frame alone weighs 5 to
  390 kilobytes, the larger where pieces carry a route's search.

**Design:**

- **One design: the loop.** The outcome is a core that is engaging by
  itself: a course, a set-up, an attempt and a figure to beat, with the
  answer arriving while the knob is still in the hand. Everything here
  serves that loop and nothing is a part with criteria of its own. The
  steps run in the order a build needs: the attempt and its figure, the
  courses, the runner, the deck, time and the paths, bests, the page. A
  later order of WS-003 adds a layer to this loop (WS-003 rule 10): courses
  that use it, knobs on the deck and, where it has one, a part of the
  figure.
- **Words.** A **course** is a scene of its own with the steps that belong
  to it, which a player cannot change: its walls, its point and, on one
  course, its launchers. Its **goal** says when an attempt on it is over and
  what its figure is made of; every course of this order has one goal, to
  reach the point. **Runners** are the course's pieces a set-up acts on. A
  **set-up** is the player's cards in order. A **card** is one rail tool
  given to every runner, with its knobs and the second it starts from. An
  **attempt** is one run of a course and a set-up on one seed.

  The **figure** is what an attempt costs, and lower is better. The
  **house** is the set-up a course opens with, and its figure is the first
  to beat. A **mark** is a figure a course asks for: the first is to beat
  the house's, and two more are set in the course's entry of the ladder's
  file. A **best** is the lowest figure a player has kept on a course, with
  its set-up. The **hand** is the tools a course lets a set-up hold. The
  **ladder** is the courses in the order the page lists them.
- **The ladder is a file (WS-001 rule I3).** `scene-courses.json` in
  `libs/features/scene/src/testing/fixtures`, under
  `scene-courses-v1.schema.json` beside the scene schemas, holds the courses
  in the ladder's order and the template a rolled course is made from. A
  course is an `id`; its `goal`, `reach` on every course of this order; a
  `scene` under `scene-v1` with the course's own roster and field; the
  `runners` by id; the course's own `steps`; a `limit` in ticks; its
  `seeds`; a `scatter` in field units; the figure's two costs, `touch` and
  `down`; the `hand` as rail tool ids; the `house`, as its cards and the
  figure they earn; and its set `marks`, two on a course of the ladder and
  none on a rolled one, each a figure with the set-up that proves it and the
  figure that set-up earns.

  A card is a step without its selection: a tool id, the kind of step the
  catalog's row for that tool gives, its parameters as numbers and the tick
  it starts at. So the engine runs a card with no catalog at hand, which its
  place in the workspace keeps from it (WS-001 rule 15), and what resolves a
  tool to its kind and its defaults stays outside the engine: the checker
  for a card in the file, `tool-mapper.ts` for a card the deck makes.

  That one file is what the checker validates, what the provider bundles and
  what the page lists, in its order. A course added later is an entry in it
  and three messages: its title and its two lines, what to watch and what to
  try (WS-003 rule 3), keyed by its id.

  Two things hold the file, each from what it can read. The checker, which
  reads the catalog's data, holds each course to an id no other has, to
  runners its scene has, to a hand of rail tools the catalog types and to
  exactly two set marks. It holds the house and every proof to cards of the
  course's hand: each card's kind the catalog's for its tool, its
  parameters the ones the catalog types for that tool, none more and none
  missing, each inside its range, and each start inside the limit. So a
  card never runs on a default the engine would fill in for itself.

  The ladder's spec, which can read the feature's mapper, holds each of
  those parameters to a value the deck can give it: the catalog's default,
  or a step of its control (`stepSize` and `paramChoices` in
  `tool-mapper.ts`). A default need not be a step: Arrive's slow radius
  runs from 1 to 50 in steps of 0.49, and its default of 10 lies between
  9.82 and 10.31. The spec holds each start to a half second, so the house
  and every proof are set-ups the deck could make. It holds every figure
  the file records, the house's and each proof's, to the figure the engine
  gives, and every course to its three messages. So the file is also a pin
  of the engine on its courses: a change that moves one of those figures
  fails the spec until the file says so.
- **An attempt, and the figure.** `course.ts` in the engine library gives
  the scene an attempt starts from: the course's scene with each runner
  moved by up to the scatter, drawn from the attempt's seed by the engine's
  own generator (`nextRandom` in `random.ts`), and the seed set on the
  scene. And it gives the attempt's steps: the course's own, then each card
  as a step at its tick, applied to the runners, with every parameter the
  card holds.

  `attempt.ts` runs them with the engine as it is (`startRun`, `visibleRun`,
  `advanceRun`) until the course's goal says the attempt is over or its
  limit passes. A goal is one entry of a table in `attempt.ts`: when an
  attempt is over, and the parts its figure is made of, each a key, an
  amount and a cost. The run, its frames, the judgment over seeds, the
  runner, the curve, the board and the ghost know a goal only through its
  entry, and the two functions that run and judge take the table as an
  argument. So a later layer adds a goal, a camp held for a window or a bout
  fought to its end, as one more entry (WS-003 rule 10), and a spec can give
  one of its own.

  This order has one goal, `reach`. Its attempt is over on the first tick
  on which the group is there: the engine's stopwatch for the group has
  stopped (`objective.arrivedAt`, the instrument Time to objective reads),
  and every runner still standing is where its set-up sends it. That second
  half is read from the engine's own frame (`frameOf`), in its word for
  what a piece is doing: `arrived` at the point, or `formed` in its slot of
  a formation.

  The stopwatch alone does not say it. It times the pieces heading for the
  point and leaves out a piece whose route is blocked and the followers of a
  fixed formation, so it can stop with runners left behind (the Observed gap).
  An attempt is over, too, when every runner is down, and at the course's
  limit; in both it has no figure. A card whose start lies after the tick an
  attempt was over takes no part in it.

  The parts of `reach` are three. The seconds run from the attempt's first
  tick to the tick it was over, at a cost of one. The stopwatch's own
  reading is not used: it starts again when a later step first sends a
  piece to the point (`restartForNewDrivers` in `interpreter.ts`), which
  would let a card that starts late shorten the count.

  The touches are each time two pieces of which at least one is a runner
  come into contact (`touchingPairs` in `queries.ts`), counted once until
  they part, at the course's cost for a touch. The runners down are at its
  cost for a piece down. The figure is the sum of each part's amount times
  its cost, and none when the group was never there.

  A result also counts the runners by what each was doing on the attempt's
  last tick, in the engine's words: arrived, formed, moving, stalled,
  blocked, idle or down. So a start without a figure says why: on Two
  needles the house's says twenty blocked.

  A set-up's figure on a course is the mean of its attempts over the
  course's seeds, and none when any attempt has none; the judgment names
  those seeds. One function, `judgmentOf`, makes that judgment from the
  attempts' results for whoever holds them: a spec from the attempts it
  ran, and the page from the results the runner handed it, where it also
  says how many of the course's starts they cover. A step the engine
  refuses is a result that carries the refusal, never an exception.

  The scatter is no step: it shapes the scene before a run exists, so a run
  stays a seed and its steps (WS-003 rule 6), and an attempt is rebuilt
  whole from the course, the seed and the set-up.
- **The engine's own files do not change.** The three new modules use the
  run as it stands. No file a run passes through changes, so every
  composition and every pin `DotLn Angular v0.16.0` shipped replays as it
  did. A defect of the engine this order finds is boarded under WS-001 rule
  21, with its failing case, and is not repaired here.
- **The runner, off the page's thread.** An attempt is a function of its
  course, its set-up and its seed and of nothing else (criterion 3). So its
  result is a fact under that key, and the page is built from such facts.

  The unit of the runner's work is one attempt. A request names the course,
  the set-up and the seed, and what is wanted of the attempt: its result
  alone; its result with its drawing, which is the runners' paths and the
  frame at one tick; or its recording, the frame at every tick, handed over
  in parts of at most 120 ticks so that no one reply is long to read (the
  Observed gap gives a whole recording's weight). Every reply carries its
  request's key, a frame its tick and a part its first tick.

  The page keeps what it is handed in a ledger (`attempt-ledger.ts`): a memo
  under those keys, and three lanes that ask for what the memo lacks. Each
  thing the page shows reads the memo under the key it wants now. The board
  wants the shown set-up's results over the course's seeds. The field wants
  the shown seed's drawing at the playhead's tick, or its recording. The
  ghost wants its own set-up's recording on the shown seed. The curve wants
  each sample's results, and the best each committed set-up's. A reply that
  comes late is therefore never wrong: it is a fact, shown when something
  wants it.

  A result and a drawing are held apart, since many more results are kept
  than drawings. A result the memo holds is not asked for again, so a knob
  dragged back over values it has passed has its figure waiting. A drawing
  the memo lacks is asked for whether or not the result is there, at the
  cost of one attempt: a set-up whose results a curve left in the memo, or
  whose drawing has been dropped, still gets its paths and its frame when
  the deck comes to it.

  The ledger keeps as many attempts with the runner as the runner can run
  at once, and gives it the next as each answers. It takes the lanes in
  turn and passes over a lane with nothing to ask, so while every lane has
  work, of any three attempts started one is each lane's.

  1. **Shown.** The set-up on the deck: its attempt on the shown seed
     first, with its drawing at the playhead's tick, then its other seeds'
     results. While the deck is at rest, on the set-up a course opened with
     or on a committed one, the shown seed's recording follows. When the
     deck moves on, what this lane has not started is let go.
  2. **Kept.** Never let go, and in the order asked, the open course's
     ahead of any other's: each committed set-up over every seed; a stored
     best over every seed, when its course is listed; a rolled course's
     house; and the ghost's recording on the shown seed.
  3. **Curve.** The focused knob's samples, each over every seed, the ends
     and the middle first. When the focus or the rest of the set-up
     changes, what this lane has not started is let go.

  An attempt that has started always finishes, and what it found is kept
  where the memo has room. The memo holds the results of the last 4,096
  attempts, the drawings of the last sixteen, and two recordings, the shown
  attempt's and the ghost's. Its bounds are arguments of the ledger. A
  reply is taken in first and the page moves to it where it is what the
  page wants; then the memo drops down to its bounds, what was wanted
  longest ago first and never what the page is showing. So a drawing that
  comes for a tick the playhead has left cannot push out the one on the
  field, and with room for one drawing the page still moves to the next.
  What the memo drops is computed again when wanted.

  What the page shows follows from the keys. The board and the field move
  together: they show the latest set-up the deck has shown for which the
  memo holds what the field draws, the shown seed's result with its drawing
  at the playhead's tick or its recording. While that is not the set-up on
  the deck the board names the knob's value its figure is for. So the
  figure, its parts, the seeds' figures, the paths and the frame on the page
  always belong to one set-up, and the paths and the frame to its attempt on
  the shown seed.

  A set-up's figure covers more starts as their results arrive, and the
  board says how many of the course's starts it covers. As soon as one of
  them has no figure the set-up has none, whatever is still to answer, and
  the board names that start and what its runners were doing.

  The runner is a port, a token of the feature beside the clock's driver and
  the renderer's factory. The app's provider gives one over a pool of
  workers, set up as the Angular guide to web workers describes; the
  executor sets the pool's size from the browser's count of cores and
  records it in `perf.md`. Specs and stories give an inline one that answers
  on a microtask, and a browser without workers falls back to it. Both run
  an attempt with the same `runAttempt`, and every judgment is made from
  results by the same `judgmentOf`, so one path computes a figure wherever
  it is asked for: the page, the specs, a mark's proof and a rolled
  course's house. The course page simulates nothing itself: it shows
  frames and figures the runner hands it.
- **One source of tools.** The deck needs the rail's typed tools, which the
  scene facade loads for itself today (`#loadTools` in `scene.facade.ts`).
  That load moves to one source of the feature that both pages read: its
  state, its tools and its retry. Free play's rail reads it as it read its
  own, and the facade's cases on loading, failing and trying again hold as
  written. An order that changes how the catalog's text is loaded (WO-035)
  then changes it in that one place.
- **The deck.** The set-up is drawn as its cards, in order. A card carries
  the tool's title as the rail gives it, its knobs, a knob for the second it
  starts from (0 to the course's limit, in steps of half a second), a way to
  move it earlier or later among the cards and a way to remove it. Cards act
  in their order, each from its start, and the order matters between cards
  that start together: a formation given after a route tool takes the pieces
  off their routes, and a route tool given after a formation takes them out
  of it.

  A knob is the control the inspector draws for that parameter, through the
  same mapper (`tool-mapper.ts`): a slider with the catalog's range, step
  and default, or the named choices. Every knob the deck shows for a card is
  a parameter of that card and of its step. The deck draws from the
  feature's source of tools: while it loads the deck says so, and a failed
  load shows the failure with a retry.

  The hand offers the course's tools, and a tool already in the set-up can
  be added again, which is how one tool starts at two times. A new card
  takes the catalog's defaults and starts at second 0, last among the cards.

  A knob shows its parameter's value as a number beside its slider, as the
  inspector does, and that number is what an attempt runs with: the
  catalog's default until the knob is moved, which need not be one of the
  slider's steps, and then the step the slider stands at. Back to the
  default sets the catalog's default itself.

  A knob's `input` event puts the set-up with the knob at that value on the
  deck, where the shown lane judges it. Its `change` event commits the
  edit: one entry of a history that undo and redo walk, and a set-up the
  kept lane judges over every start. A card added, removed or moved, a
  card's start set, a knob set back to its default, an undo and a redo
  commit too. Every set-up committed is judged while the page stays open, in
  the order committed, and each can become the best; a set-up the deck only
  passed through in a drag cannot.

  The set-up is edited in place: its steps are its cards, however often a knob
  has moved. Results reach the page's view model at most once in an animation
  frame (`scene-rules.md`, one signal write a frame).
- **The curve under a knob.** When a knob takes focus the page asks for its
  curve: the set-up's figure at seventeen of the knob's own values spread
  across its range, or at every value where it has fewer, the other knobs
  as they stand. Each sample is a value the knob can be set to, the step
  nearest each of seventeen evenly spaced points, so the curve never points
  at a setting the deck cannot make. The samples arrive ends and middle
  first, so the shape shows at once and sharpens. The dot marks the knob's
  value and the lowest sample is marked.

  A value without a figure is a gap, and the text beside the curve counts
  the gaps. Where no sample has a figure the text says that none of the
  values sampled has one, and where every sample has the same figure, that
  the values sampled all give it. Neither says more than the samples show.
  A change to another knob or card asks for the curve again under the new
  set-up. The knob's own drag keeps it, since its samples are the same
  set-ups. On every course each card of its hand, and each knob of each
  card, changes a judgment in some set-up that hand can make (criterion 4).
- **Time, the paths and the ghost.** The playhead is a tick on the course's
  clock. Its slider spans the longer of the shown attempt and the ghost's,
  and never less than the tick it stands at. The field shows the shown
  attempt's frame at the playhead's tick and no other: from the recording
  where the page holds it, and otherwise the frame the shown lane asked for
  at that tick. So holding time and turning a knob shows one instant under
  each setting, each frame arriving with its figure, and a scrub in either
  direction reads the recording. A frame that arrives for a tick the
  playhead has left is not drawn.

  Past an attempt's last tick the field shows its last frame, as the ghost
  stands where it finished, and the transport marks the tick the shown
  attempt ended. So a held playhead keeps its tick when a new attempt ends
  sooner.

  Play moves the playhead at the clock's rate and stops at the shown
  attempt's end. It reads the recording: it starts once the recording's
  first part is held, and waits at a tick whose part has not come. A set-up
  the deck only shows has no recording, so an edit of the deck made while
  the attempt plays stops the play at the tick it has reached, as a hand on
  the playhead does, and each setting the knob then passes shows that one
  tick.

  On arrival the attempt plays once. After a change, an attempt that stood
  at its end plays again, and a playhead held elsewhere, by the player or
  by such an edit, stays where it is. Under reduced motion nothing plays
  until asked (G2).

  The paths of the shown seed's runners are drawn for the whole attempt
  whatever the playhead's tick, with a mark where each touch began and where
  each runner went down.

  The ghost is the best's attempt on the same seed, or the house's where
  there is no best. Its recording is a kept request under its own key, so it
  does not depend on what the deck shows. The canvas draws its frame at the
  playhead's tick through its `ghostFrames` input, which Compare's ghost
  uses and which stands a ghost where it finished once its frames run out.
  A Race switch shows or hides the ghost.

  A chip for each seed shows that seed's figure, and choosing one shows its
  attempt, its paths and its ghost. What was asked for the seed left behind
  is still a fact: it is not drawn, and it is there if the player returns.
  The layer switches of free play apply, from the same stored preference.
- **Bests, marks and addresses (WS-001 rule I1).** A committed set-up's
  judgment becomes the course's best, with its set-up, when it has a figure
  under the best's, or the course has no best with a figure.

  A store in `scene-data-access` keeps the records through the persisted-state
  feature under a key of its own, `dotln-angular.scene.courses`, with a
  version; an unknown version or a malformed value is left unread. It holds
  the id of the ladder's course last open and one record for each course of
  the ladder: the set-up last committed on its deck, and its best's set-up
  with the figure it earned. So a course opens as it was left, or with the
  house's set-up on a first visit, and the deck can be set to the house's
  set-up or the best's. For rolled courses it holds the twenty most recent
  rolls, each roll's deck and best in one record.

  The store writes a course's deck at each commit, and a best when its
  judgment answers. Opening a course commits its stored deck again: it is
  judged over every start as a kept request and can become the best. So a
  page closed before a judgment answers gives up only what it had not
  finished. The next visit judges the stored best and the stored deck, and
  a set-up committed before that deck whose judgment had not answered,
  which the page never showed a whole figure for, is not judged again.

  What is stored is a claim and never a fact, since a course's entry, its
  hand or the engine may have changed after it was kept. A stored set-up is
  read as the checker and the ladder's spec read a proof: every card a tool of
  the course's hand with the catalog's kind, its parameters the ones the
  catalog types for it, each in range and a value the deck can give it, every
  start a half second inside the limit. One that fails is not read: the deck
  then opens with the house's set-up, a best is forgotten, and the page says
  which. The reading waits for the feature's tools, which the check needs, and
  nothing stored is dropped while they load or have failed.

  A stored best that passes is judged again in every visit, as a kept
  request: when its course is listed on the ladder, and ahead of the others
  when its course opens. Until that judgment answers, the ladder shows the
  stored figure as one to confirm, it earns no mark, and no figure is
  compared with it. The figure it earns now is the best, and is stored.
  Where that differs from the stored one, the page says the best was kept
  under an earlier version. A best that earns no figure now is kept as one
  without a figure: it earns no mark and any figure beats it. The ghost is
  always the best's set-up as it runs now. So no mark on the page rests on
  a figure this visit has not computed.

  The first mark is earned by a best under the house's figure, or by any
  best where the house has none, and a set mark by a best at or under its
  figure. The ladder shows each course's three marks, read from the file,
  and its best. Every course is open from the first visit: the ladder
  suggests an order and locks nothing.

  `/scene` with neither `scene` nor `tool` in its address opens the ladder's
  course last open, and the first course on a first visit or where that course
  has left the ladder. `?course=<id>` opens that course, and an id the ladder
  lacks opens the first with a notice, as an unknown scene does in free play;
  `?roll=<seed>` opens a rolled course. The address `/scene` stays as it is
  when it opens a course, and choosing a course from the ladder puts
  `?course=<id>` in it.
- **The ladder.** Six courses, each on a field of 120 by 80. The figures
  are the pass's, from the Observed gap, and are where the executor starts.

  | Course | What stands on it | The hand adds | The pass's figures |
  | --- | --- | --- | --- |
  | Open ground | twenty runners scattered over the field, the point at the centre | the house's four cards: A\*, Arrive, Separation, Collision avoidance | house 12.69; its cards tuned 7.59 |
  | The door | twenty in a block at the west, a wall at x 60 with a door eight wide, the point at (100, 40) | Path following, Predictive path following, Path smoothing | house 17.74; tuned 10.15; with a path tool 8.24 |
  | Two doors | the same block and wall with two doors eight wide, at y 14 to 22 and 58 to 66 | Obstacle and wall avoidance, Priority steering, Weighted blending | house 17.48; tuned 12.12; with a path tool 8.62 |
  | The slalom | a wall at x 40 from the north edge to y 52 and one at x 72 from y 28 to the south edge, the point at (104, 40) | Seek, Wander, Velocity matching, Flocking | house 23.72; tuned 14.55; with a path tool 11.82 |
  | Two needles | walls at x 40 and x 72, each with a door three wide at y 38.5 to 41.5, the point at (98, 40), a limit of 3,000 ticks | Two-level formation steering | house none, with twenty runners blocked; the house's cards without A\* 36.62, and tuned 27.54; the house's cards with a column 35.21; a line let go by Seek at second 7, 23.25 |
  | Under fire | twelve runners in a block three wide from (8, 30) at a spacing of 4; six launchers of the course's own at x 36, 60 and 84, on y 6 and on y 74; two screens, walls from (40, 22) to (64, 22) and from (56, 58) to (80, 58); the point at (104, 40) | Fixed formations | house 52.16 with 7.8 down; a line at a spacing of 2, 15.52 with 1.3 down; a fixed formation without A\*, 30.66 with 3.2 down |

  A hand holds the tools of the courses before it and its own. A tool comes
  into the hands on the first course where a set-up that holds it has a
  figure: Fixed formations had none on Two needles in anything the pass
  tried, and comes in on Under fire. No card and no knob is without effect
  on a course that offers it (WS-003 rule 11), which the pass found true of
  all six hands (the Observed gap). The executor takes out of a hand a tool
  that criterion 4's rows find dead on that course, or with a knob dead
  there, and records it. The house is the same four cards at the catalog's
  defaults on every course.

  Two needles is drawn so that a column can close up on its point: the
  point lies twenty units and more from the field's east edge and from the
  second wall, which is half the length of twenty pieces in a column at the
  catalog's spacing.

  Each course has three marks. The first is to beat the house's figure, or
  to get any figure at all where the house has none. The second is proved by
  a set-up that changes only knobs of the house's own cards, and the third
  by any set-up the course's hand allows.

  On Open ground, whose hand is the house's cards, both proofs are of those
  cards. On Two needles, where the house's cards cannot arrive, the second
  is proved by the house's cards with a column, and the third by any set-up
  of the hand whose figure is at most 0.85 times that proof's. On Under fire
  both are proved within the hand: the second by a set-up that loses fewer
  runners than the house, and the third by one that loses at most two.
  Every proof is a set-up the deck can make on its course, so no mark asks
  for what a player cannot do.

  The executor finds the proofs by its own search with the engine as built,
  drawing each knob from the values its control can be set to. It sets each
  of the two marks a little above its proof's figure, writes each proof and
  the figure it earns into the file, and records the search's method and
  what it found in the decisions; the search itself is scratch work and no
  script is committed (WS-001 rule 26). A proof is the planner's or the
  executor's best find and is not shown on the page: a player who beats a
  third mark has beaten it.

  The launchers of Under fire are pieces of the course that are not runners;
  each fires at one runner by the course's own steps, and a shot hits
  whichever piece it meets. Aiming and shooting's parameters are set inside
  the catalog's ranges; the pass's were runners 1, 3, 5, 7, 9 and 11 as the
  six targets, a bullet speed of 54, a range of 110, a hit radius of 0.4, a
  critical chance of 15 and a multiplier of 2. The executor sets the damage
  between 17 and 24 at two shots a second so that criterion 4's row for that
  course holds. On any course the executor may move a wall, a door or the
  point to hold criterion 4's rows, and records what moved and why: the
  table says what each course is for, and its coordinates are where the
  executor starts.
- **Courses rolled from a seed.** `roll.ts` in the engine library is a pure
  function from a seed and the roll's template to a course. The course is
  the template's runners, house, hand, limit, seeds, scatter and costs, with
  ground drawn from the seed: one to three walls across the field, each with
  one or two doors four to ten units wide, and a point in the east. It has
  no set marks. Its chance comes from the engine's generator and the seed
  alone.

  Those ranges are the pass's, on which the house finished all forty courses
  it rolled; the executor may narrow them where its generator needs it to hold
  criterion 9's rows, and records it. Criterion 9 asks for a house figure on
  three in four of a generator's courses, so that the eight seeds Roll may
  take fail to find one about once in sixty thousand times.

  The template is the `roll` entry of the ladder's file: twenty runners in a
  block at the west, the house's four cards and the widest hand of the
  ladder, held by the checker as a course is. So the engine holds no list of
  tools, and a tool that leaves a hand leaves the template in the same file.
  A rolled course offers that whole hand, and no row holds each card to an
  effect on a course nobody drew: the rows on dead cards and knobs hold the
  ladder's six. On the first twelve the pass rolled, fourteen of the sixteen
  tools changed the house's judgment at the catalog's defaults on every one.

  The page offers Roll, which takes a seed from the feature's seed source
  and asks for the house's judgment on that roll, a kept request. Where the
  house has a figure Roll puts the seed in the address and opens the
  course. Where it has none Roll takes the next seed, up to eight in all,
  and then says it found no course. So a course Roll offers always has a
  figure to beat. An address can still name any seed: where its house has
  no figure the page says so and any figure beats it, as on Two needles. A
  rolled course's title and its two lines are messages that take its seed.
  A rolled course is the same kind of thing as a drawn one, so everything
  else on the page treats it alike.
- **Free play is left as it is.** The Twenty and the three demos keep their
  page. The Twenty's address becomes `/scene?scene=the-twenty`, which the
  page already honours, and the shelf's entry for it keeps that address
  where today it clears the query. `?tool=<id>` opens free play as before.
  The course page offers free play as a list of the shelf's four scenes
  with their lines to watch, and the app menu's Scene link, which leads to
  `/scene`, is the way back to the courses. The course page keeps the
  sub-app's level-one heading, as the scene page has it, with the course's
  title under it, so the cases outside the scene's specs that land on
  `/scene` hold as written (`sub-apps.spec.ts` and `catalog.spec.ts`).
  Nothing a baseline of free play shows changes. Compare stays as it is.
- **The standing questions, each answered here (WS-003 rule 12).**

  | The question | What answers it in this order | Where it is held |
  | --- | --- | --- |
  | Is it cool? | the paths of twenty pieces redrawn while a knob turns, one instant held under each setting, a race against the ghost of the best | criterion 1 under WS-001 rule 28; the design rounds |
  | Can it be added to or updated later? | a course is an entry of one file, a goal is an entry of one table, a knob is the catalog's row, the figure's costs are a course's numbers, the runner is a port | criterion 3: a goal given in a spec is run and judged with no other change; criterion 6: a ladder document of seven entries, given through the ladder's token, lists and plays its seventh, and the page's code names no tool and no course |
  | What unplanned interactions could occur? | a blend or a route step takes a piece out of its formation (`applyBlend` and `applyPath` in `interpreter.ts`), so a card's start time recombines every pair of tools; a later card of the same weight replaces the earlier one's | criterion 3's row on a timed card; criterion 4's row on Two needles |
  | Can procedural generation apply? | each seed's scattered start; courses rolled from a seed; later, the catalog's procedural rows as generators | criterion 3; criterion 9 |
  | What emergent behaviour is possible? | cliffs where a crowd jams, valleys between crowding and waiting, a route tool blind to a door a crowd squeezes through, a column that passes where a wedge cannot, a line that survives fire | the curve and the paths make it visible; criterion 4's rows on the valley and on Two needles |
  | How does it integrate with future and past updates? | free play, the demos and the engine's files untouched; the ghost painter, the layers, the numbers and bars reused; each planned layer of WS-003 named with the seam it uses | criterion 2; New meets old below |
  | Is it cool and not hollow, worth the time? | something to find on every course, no one set-up best everywhere, no dead card in a hand and no dead knob on the ladder, no mark a player cannot reach | criterion 4 |
  | Is it antifragile on more than one level? | a figure is a mean over scattered starts, so a set-up that only suits one start loses; a rolled course tests a set-up on ground it never saw; the ladder's file pins the engine on its courses; a stored best is a claim that every visit judges again before it counts, and the page says so when its figure has moved; a result is a fact under its key, so a reply that comes late is never wrong; every course and every hand tool is enrolled in the ladder's spec by being added; a refusal is a result | criteria 3, 4, 8 and 9 |
  | Is the code beautiful? | one path for an attempt; results kept as facts under their keys, with no rule about which reply is stale; one file for the ladder; one source of tools for both pages; the page's code free of tool and course names; the engine's files untouched | criteria 2, 5 and 6; the final review reads the code |

- **Design brief and the first pair** (WS-001 rule 25, at the operator's
  sizes, rule 29): the field is the subject and the figure is what is
  watched. At about 2080 by 1460 and at 3840 by 1620 the field, the figure
  and the card in use are in view together, because the eye goes from the
  knob to the field and back many times a minute. The figure reads as an
  instrument: a large numeral, its difference from the best and the next
  mark not yet earned beside it, its parts and its sample size in small type
  (G6), and a sparkline of the figures kept this session. Chrome recedes:
  the ladder is a strip, and free play is a link.

  A: the deck in a column at the right of the field, the figure over the
  field's top edge, the playhead under the field. B: the field at the page's
  full width with the figure in its corner, and under it a console with the
  playhead across its top and the cards side by side. One variable, where
  the deck sits; both rendered at about 2080 by 1460 and at 360, read at
  3840 by 1620; A then B with the round named.

  Each candidate is a layout of its own, named for it, so the one removed
  can be named. The rounds continue until the operator says the process is
  done, and the rejected implementation leaves the code when its round is
  decided.

  If the operator delays the rounds, declines a round, ends them without a
  pick or leaves a pair unanswered by handoff, the order ships the last
  candidate picked, or A where none was, removes the other implementation
  with its screenshots and record kept, and carries the rounds as this
  order's own follow-up (rule 25; WS-003 rule 8). The rule of cool (rule
  28) applies in both directions.
- **New meets old (WS-003 rule 4).** A course is walls and a point from
  WO-036, and its runners route, replan and stall as they do in free play.
  The launchers of Under fire are WO-037's, and the numbers, critical hits
  and health bars over its runners are WO-047's, switched by the same
  layers. Formation slots, routes, searches, rays and trails draw on a
  course as they do in free play. The best is drawn by the ghost painter
  Compare uses. A card's knobs are the inspector's. The feature's seed
  source (`SceneSeedSourceToken`), which gives a restart its new seed in
  free play, gives Roll its seed. The rail's tools reach both pages from one
  source. The shelf's four scenes open from the course page. WO-048's minds
  and props are on no course yet: a camp course is a planned layer.
- **Controls.** Every criterion names its control. Each from 2 to 10 names
  a planted fault: the executor runs it when the behaviour is built, the
  clean arm first, and records both exit codes in
  `docs/evidence/WO-049/controls.json` with the one-line change that
  planted it. The three criteria the house fixes take the control their
  form allows. The use session's is the base, as the Observed gap records
  it. The rounds' is the removed candidate's own layout, listed before the
  removal. The gates' is each planted fault of criteria 2 to 10, which
  fails a command the gate declares, and a line planted inside
  `dependencies`.
- **Names.** The files this order adds carry the names the execution plan
  gives them, since criteria name them.

Rejected: a contest of two sides as the core (axis: the engine has no sides,
no target a piece chooses, no reaction to being shot, no end to a fight and
no result, so its landscape is unknown, where a course's is measured; it is
the first large layer, and reuses the attempt, the figure over seeds, the
curve and the ghost); one unit under the operator's direct control (axis: it
moves play from the knobs to the pointer, and the knobs are what the
operator named); Camp's repair first (axis: it deepens actors on a page
whose loop holds for under a minute; kept as a planned layer); knobs that
answer while dragged on the free-play page, with no courses (axis: without a
figure a faster answer has nothing to be about); a step kind for the scatter
(axis: it would change the interpreter and every hash for a thing that
happens before a run exists); attempts on the page's thread (axis: five
starts at 38 milliseconds each inside a drag would hold the frame for a
fifth of a second); every tool in every hand (axis: the rail's thirty-seven
names at once are what a first visit meets today; a hand grows by a few
tools a course, and Under fire and a rolled course hold all sixteen of the
ladder's); a file for each course with a list of them beside it (axis: the
list, the bundle and the files are three things to keep in step, where one
file is validated, bundled and listed); a figure shown only once every start
has answered (axis: under a steady drag on one worker it would never show);
a card for part of the group (axis: a selection inside the deck is a second
design, and a planned layer); marks without proofs (axis: a mark nobody has
reached is a guess); a best kept in the address (axis: a set-up shared as a
code is the planned layer on rolled courses); free play moved or restyled
(axis: its rounds are WO-047's own follow-ups, and its baselines are this
order's control); a speed control (axis: a scrub covers it on a course, and
free play's clock is a planned item); an attempt that ends when the
stopwatch stops (axis: it stops with runners left behind, as the Observed
gap measured, and a figure would then reward leaving them); rules for which
reply is out of date and which request replaces which (axis: each rule was
a case to get wrong, where a result kept under its key is right whenever it
arrives); only the newest of several committed set-ups judged (axis: a
set-up the player let go of would go unjudged and could never be the best);
a stamp on a stored best that says what it was set under (axis: a second
claim to keep true, where judging the best again in each visit trusts
nothing that was stored); the next course not yet beaten as where `/scene`
lands (axis: it rests on stored marks before any is confirmed, where the
course last open rests on nothing but its id); a list in the store of
committed set-ups still waiting for their judgment (axis: it would be written
at every step of a held arrow key to guard a window one judgment long, in
which the set-up given up was never shown a whole figure; the stored deck is
the last commit, and the next visit judges it); a stored best kept out of use
once its cards no longer fit its course's hand (axis: nothing would read it
again, and the page says what it forgot); a second browser configuration that
serves the production build for the worker's row (axis: the builds differ in
one environment file and one flag, which a `grep` shows the feature's
provider and its runners do not read, so the production build runs the
runner the served build's row holds to its worker).

Live-run surfaces at the base: the scene at `/scene` with its rail, field
tools, geometry list, unit list, layer switches, shelf, compare,
`?scene=<id>` and `?tool=<id>`, each exercised in WO-048's verification.
Created by this order: the course page at `/scene`, `?course=<id>` and
`?roll=<seed>` (step 16). Changed by it: where `/scene` and the root land,
and The Twenty's address (step 16).

**Deliverables:** the three engine modules and their specs; the ladder's
schema, its file of six courses and the roll's template, and the checker's
change; the ladder and its two specs; the runner port, the worker, the inline
runner, the ledger and their cases; the store for bests; the source of tools;
the course facade, the mapper, the five composites, the painter, the container
and the layout; the routes and the provider; the messages; the story; the e2e
spec and the baselines; `docs/evidence/WO-049/` with `README.md`,
`controls.json`, `design/`, `perf.md`, `walkthrough.md` and its screenshots;
the documents.

**Execution plan:**

1. Base guard and base controls, for WO-049: the order is written against the
   target's `main` at `220a2487acb6271741aee7bc47a426885d3bb6de`; in the
   target worktree
   `git merge-base --is-ancestor 220a2487acb6271741aee7bc47a426885d3bb6de HEAD`
   exits 0 (a start that does not contain it stops for a planning pass), and
   the started commit is the order's base, written `<base>` below: the
   baseline of every later comparison, until an integration of the target's
   `main` replaces it with the integrated commit; then the route guard and
   activation as WO-005 step 1.

   Before any source changes, run what can run at the base:
   `npx nx test scene-engine`, `npx nx test scene`,
   `npx nx test scene-data-access` and `npm run check:fixtures` pass;
   `grep -rn "new Worker" apps libs --include='*.ts'` prints nothing; in
   `libs/features/scene/src/testing/fixtures`, `ls` lists no
   `scene-courses.json`; and the case of `apps/dotln-e2e/src/scene.spec.ts`
   named for the root expects twenty units at `/scene` (criterion 1's
   control). A base that already does what a criterion promises, or a base
   command that fails, is recorded with its output and stops the order for
   a planning pass (product 14 §2).

   State once the bound the order needs, in working time and in worker uses,
   and record the operator's acceptance with
   `npm run resume -- accept-overrun` where they give one. Check: the
   decisions carry the started commit, each base result, the bound and the
   acceptance or its absence.
2. A course and its start: `libs/shared/scene-engine/src/lib/course.ts` (the
   course's, the card's and the goal's types; `startOf`, the scene an attempt
   starts from; `stepsOf`, the course's steps and the cards as steps) and its
   spec `course.spec.ts`, with their exports in the library's
   `src/public_api.ts`. Check: in `course.spec.ts` the case in which two seeds
   give different starts, each runner within the scatter of its place, run
   alone.
3. An attempt: `libs/shared/scene-engine/src/lib/attempt.ts` (the table of
   goals with `reach` in it; `runAttempt`: the run until the goal says it is
   over or the limit passes; the parts and the figure; the runners counted by
   what each was doing at the end) and its spec `attempt.spec.ts`. Check: the
   case in which two pieces sent through each other give one touch and a
   figure of their seconds plus the touch's cost, run alone.
4. The judgment: `attempt.ts` (`judgmentOf`: from attempts' results the mean,
   the starts covered and the seeds without a figure; `judgeSetup`: a course's
   attempts run and judged by it; a refusal as a result) and the cases of
   criterion 3's rows on a repeated run, on a set-up's figure, on a timed card
   and on a refusal. Check: the case in which one seed without a figure leaves
   the set-up with none and names that seed, run alone.
5. The ladder's shape and its file, with the pass's starting values:
   `scene-courses-v1.schema.json` and `scene-courses.json` (the six courses
   and the roll's template) in `libs/features/scene/src/testing/fixtures`,
   `tools/scripts/check-scene-fixtures.mjs` and
   `tools/scene-fixtures.test.mjs` (the file judged by its schema, and each
   course and the template held as criterion 4's first row says). Check:
   `npm run check:fixtures` prints a passing line for the ladder's file.
6. The marks and their proofs: the executor's own search of each course with
   `judgeSetup`, kept in scratch; the house's figure, each set mark, its
   proof and the proof's figure written into the course's entry;
   `libs/features/scene/src/lib/courses/ladder.ts` (`ladderOf`: a ladder
   document's courses in order and its template) and its two spec files,
   `courses/ladder.spec.ts` (the file, the figures and the marks) and
   `courses/ladder-liveness.spec.ts` (no card and no knob dead on any
   course, with the table of set-ups its rows try first), which between
   them hold criterion 4's rows, each case with a timeout of its own; Under
   fire's damage set inside the Design's limits. The decisions
   record how the search ran, the figures it found on each course, each
   mark it set and the time each of the two files takes. Check:
   `npx nx test scene` passes the ladder's cases.
7. A rolled course: `libs/shared/scene-engine/src/lib/roll.ts`
   (`rolledCourse`, from a seed and the template, its chance from the engine's
   generator alone) and its spec `roll.spec.ts`, with its export. Check: the
   case in which each of the first forty seeds gives a course valid under the
   schema's rules, run alone.
8. The runner port, the inline runner and the ledger:
   `libs/features/scene/src/lib/models/attempt-runner.ts` (a request, its key
   and its replies: a result, a frame at a tick, a recording's parts),
   `models/scene-tokens.ts` (`SceneAttemptRunnerToken` and
   `SceneLadderToken`), `workers/inline-attempt-runner.ts` and
   `workers/attempt-runner.spec.ts` (the contract both runners meet: every
   reply under its request's key, a recording in parts of at most 120 ticks,
   an attempt once started always answered), and `facades/attempt-ledger.ts`
   with `facades/attempt-ledger.spec.ts` (the memo and its bounds, what each
   of the three lanes wants, and the turn between them). Check: the ledger's
   case in which, with work in all three lanes, six attempts started in a row
   are two of each lane, run alone.
9. The worker: `workers/attempt.worker.ts` and
   `workers/worker-attempt-runner.ts` (the pool); `apps/dotln/project.json`
   (`webWorkerTsConfig`) and `apps/dotln/tsconfig.worker.json`;
   `providers/provide-scene-feature.ts` (the pool's runner, and the inline
   one where the browser has no worker). Check: `npx nx build dotln` exits 0
   and its output lists a worker's file, and `npm run check:bundle` passes.
10. The store: `libs/features/scene-data-access/src/lib/` `course-store.ts`,
    `stored-course.ts` and `course-store.spec.ts`, with their exports: a
    record for each course of the ladder and for each of the twenty most
    recent rolls, holding the deck and the best's set-up with its figure, and
    the id of the course last open. Check: the case in which a stored value of
    an unknown version is left unread and the store opens empty, run alone.
11. The source of tools and the course facade:
    `libs/features/scene/src/lib/facades/scene-tools.ts` (the rail's typed
    tools, their state and their retry) with `scene.facade.ts` reading it
    and the feature's testing kit providing it; `facades/course.facade.ts`
    and `course.facade.spec.ts`: the course, the set-up and its history,
    the set-up put on the deck on a knob's `input` and committed on its
    `change`, what the board, the field, the ghost, the curve and the best
    each want of the ledger, results folded into one write a frame, the
    playhead on the course's clock, the shown seed, and a stored set-up
    read as a proof is and judged again before it counts. Check: the case
    in which a judgment is asked on `input` before any `change`, run alone,
    and `npx nx test scene` passes the scene facade's case on a catalog
    failure and its retry.
12. The deck: `mappers/course-mapper.ts` (the cards, their knobs through
    `tool-mapper.ts`, the hand) and `composites/knob-deck/` (the cards, the
    start knob, add, remove, earlier and later, back to the default, undo
    and redo), with their cases in `mappers/mappers.spec.ts` and
    `composites/composites.spec.ts`. Check: the mapper's case in which the
    deck's controls equal the inspector's for every tool of every hand, run
    alone.
13. The curve: its samples on the knob's own values, what the facade wants
    of the ledger for them, and the deck's drawing of it with its text.
    Check: the case of a curve with two gaps, a marked lowest sample and the
    count of gaps in its text, and the case of a curve with no figure at any
    sample, run alone.
14. The figure, the ladder and the transport: `composites/figure-board/`,
    `composites/course-ladder/` and `composites/attempt-transport/`, with
    their cases. Check: the case in which the board reads the figure, its
    three parts, its sample size and each seed's figure, run alone.
15. The paths, the ghost and the runners' list:
    `wrappers/scene-canvas/paths-painter.ts`, `canvas-scene-renderer.ts`
    where it calls it, `scene-canvas.ts` (the paths as an input) and
    `composites/runner-list/`, with the cases in
    `canvas-scene-renderer.spec.ts` and `composites.spec.ts`. Check: the
    renderer's case in which the paths of a whole attempt are drawn with
    the frame at tick 0, run alone.
16. The page: `containers/course-page/` with its spec and its story,
    `layouts/course-layout/` (candidates A and B, each a layout of its own),
    `scene.routes.ts` (the course page where the address holds neither `scene`
    nor `tool`), `facades/scene.facade.ts` (The Twenty's address kept) and the
    provider (the shipped file, imported as the scenes' files are and given
    whole to `ladderOf` under `SceneLadderToken`). Check: the route's case in
    which `/scene` opens the course page and `/scene?scene=the-twenty` the
    scene page, run alone.
17. Messages: `apps/dotln/public/i18n/en.json` and
    `libs/features/scene/testing/src/lib/scene-en.json` for every string the
    course page shows, each course's title and two lines and a rolled
    course's three among them. Check: `npm run i18n:check` and
    `node --test tools/i18n-copies.test.mjs` pass.
18. The design brief and the first pair, as the Design states them:
    `docs/evidence/WO-049/design/brief.md` and `comparisons.md` with both
    candidates at about 2080 by 1460 and at 360, A then B; the pair put to
    the operator; each pick, and how the rounds stood, recorded in the
    decisions; the unpicked candidate's layout removed when its round is
    decided or at handoff, with the `ls` and `grep` of criterion 11 run
    before and after. Check: `comparisons.md` shows both candidates at both
    sizes.
19. Browser cases: the new `apps/dotln-e2e/src/scene-courses.spec.ts` (the
    rows criteria 5 to 10 give the browser), and the opening address
    changed to `/scene?scene=the-twenty` in `scene.spec.ts`,
    `scene-demos.spec.ts` and `scene.visual.spec.ts` where a case means The
    Twenty, with the root's case restated for the first course, the case
    that visits another page returning through the course page's link to
    The Twenty, and the course page's story listed in `storybook.spec.ts`.
    Check: `npx nx e2e dotln-e2e` exits 0.
20. Baselines: the course page's new images generated on macOS with
    `npx nx e2e-visual dotln-e2e -- --update-snapshots=missing`, each read
    at reading size before it is accepted and listed in
    `docs/evidence/WO-049/README.md` with what it shows; the base's twelve
    `scene-*.png` left as they are. Check: `npx nx e2e-visual dotln-e2e`
    exits 0 and the command of criterion 2's row on the baselines prints
    nothing.
21. The performance record, in the served production build at about 2080 by
    1460, from the browser's performance timeline, into
    `docs/evidence/WO-049/perf.md` with how each was taken: on The door, the
    time from a knob's input event to the figure's change over thirty events
    of one drag; the time a curve's samples take to arrive; the longest task
    on the page's thread while a recording arrives; how long Roll waited for a
    course; how long the kept lane took to empty after an arrow key was held
    across one knob's range; how many workers ran; and one sample of frame
    time while an attempt plays with its ghost. Check: the file names the
    build, the size, the course, the units and each sample's length, and its
    frame time beside WO-047's two and WO-048's one.
22. The walkthrough as WO-020 step 11, under `docs/evidence/WO-049/`, with
    screenshots at 360, 768, 1440, about 2080 by 1460 and 3840 by 1620, a
    knob in mid-drag with its curve and a held playhead among them. Check:
    the files exist.
23. Documents: `docs/dev-reference/architecture/scene.md` (the ladder's
    file and a course in it, a goal and the figure's parts, an attempt and
    when its group is there, the runner with its keys, the memo and the
    three lanes, the deck and its history, the curve, the playhead, the
    paths and the ghost, bests as claims a visit judges again, the marks,
    the addresses, rolled courses and their template, the source of tools,
    and how a later layer adds a course, a goal, a knob and a part of the
    figure); `docs/ai-reference/scene-rules.md` (the course page simulates
    nothing and asks the runner; one function computes a figure; an attempt
    is over when every standing runner is there, which the stopwatch alone
    does not say; a result is a fact under its key and the page shows what
    it wants; the page's code names no tool and no course; a course is an
    entry of the ladder's file and a mark carries its proof; a figure is a
    mean over a course's seeds; a best is kept only from a committed
    set-up's judgment, and a stored one counts only once the visit has
    judged it again; one source loads the rail's tools; the engine's files
    change only by an order that says so); and the root `README.md`, whose
    Scene row says what `/scene` opens now and how free play is reached.
    Check: `grep -ci "the runner" docs/ai-reference/scene-rules.md` is at
    least 1, and `grep -c "scene=the-twenty" README.md` is at least 1.
24. The dependency check as the profile states it (§Run the app and its
    checks), run once with a line planted inside `dependencies` and once
    clean, both outputs kept in `controls.json` (criterion 12's control);
    `npm run check:bundle`; the Preflight line; gate plain and review.
25. The launchpad write-back (the profile's §The soldier scene map;
    WS-003's delivery state and §What exists; WS-001's table row) and the
    publish, review and records steps as the profile's route states them
    (§Publish a change), with the branch `feat/scene-a-figure-to-beat`, the
    title `:sparkles: Open the scene on courses with a figure to beat, a
    deck of knobs that answers while it is dragged, a best to race and
    courses rolled from a seed`, `docs/evidence/WO-049/` and
    `docs/final-reviews/WO-049/`; the final reviewer commits the order's
    records on the order branch before `npm run resume -- target-records`
    (the profile's publish route, step 3). Check: passing gate rows with no
    tracked-byte mutation, and `npm run test:docs` in the launchpad order
    worktree.

**Preflight:** in the target worktree `npx nx format:check`,
`npx nx run-many -t lint test build`, `npm run typecheck:e2e`,
`npm run lint:fixtures`, `npm run lint:components`, `npm run check:fixtures`,
`npm run i18n:check`, `npm run test:tooling`, `npm run check:bundle`,
`npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e`; in the launchpad
order worktree `npm run test:docs`; then the target gate plain and review
once each.

**Acceptance criteria (all required)**

1. **Use (WS-001 rule 24).** The verifier performs the Objective's session in
   the served production build at about 2080 by 1460, and its first three
   steps again at 3840 by 1620: the root address opened and the first course
   seen to play once; Separation's weight dragged, with the figure, the paths
   and the curve seen to follow the drag before the pointer is released, and
   the browser's own list of the page's workers read with the course open; the
   playhead held and the knob turned again; a figure under the house's kept
   and raced as a ghost; on The door a tool added from the hand, removed, and
   the removal undone; on Two needles the page's words for why the house has
   no figure read, a figure got by taking a card out and another with a
   column, Seek's start set at once and at eight seconds with the board's
   figure read at each, and the curve under that start read; on Under fire an
   attempt watched with its numbers; the page reloaded and the marks and bests
   found; a course rolled, and its address opened afresh to the same course;
   free play opened from the course page, with The Twenty and one demo seen as
   before. The VER report carries a `## Walkthrough` section with the dated
   steps and screenshots at 360, 768, 1440, about 2080 by 1460 and 3840 by
   1620 under `docs/evidence/WO-049/walkthrough/`, and states in the
   verifier's own words the first figure it beat and by which change, what the
   curve under one knob showed, which marks it earned on which courses, the
   workers the browser listed, and what it still wanted to try when the
   session ended, as read from the page alone. Met only when every step
   completed and that statement is present. Rule 28 applies: a sloppy or
   uncool page fails here, and the verifier says so in their words; a figure
   that trails the drag so that the knob feels dead, a field that stands
   unchanged while a knob turns or a deck that pushes the field out of view
   fails here, and so does a UI issue at about 2080 by 1460 or 3840 by 1620
   (rule 29).

   Control: the base, where the session's first step fails: the root opens
   The Twenty standing still, and a dragged slider changes nothing until
   it is released (the Observed gap; step 1 records it).
2. **What was there before plays as it did.** Shown by
   `npx nx test scene-engine`, `npx nx test scene`,
   `npx nx test scene-data-access`, `npm run check:fixtures`,
   `npx nx e2e dotln-e2e`, `npx nx e2e-visual dotln-e2e` and the `git`
   commands of its rows.
   - With `E` for `libs/shared/scene-engine`,
     `git diff --exit-code <base> -- E ':(exclude)E/src/lib/attempt.ts'
     ':(exclude)E/src/lib/attempt.spec.ts' ':(exclude)E/src/lib/course.ts'
     ':(exclude)E/src/lib/course.spec.ts' ':(exclude)E/src/lib/roll.ts'
     ':(exclude)E/src/lib/roll.spec.ts' ':(exclude)E/src/public_api.ts'`
     prints nothing, and `git ls-files --others --exclude-standard -- E`
     prints nothing: the engine's whole project differs from the base by
     the three new modules, their specs and its list of exports alone, and
     holds no file Git does not track. Of that list,
     `git diff <base> -- E/src/public_api.ts | grep -cE '^-[^-]'` prints 0:
     no export the base had is gone, and the verifier reads the lines added
     as exports of the three modules.
   - With `F` for `libs/features/scene/src/testing/fixtures`,
     `git diff --exit-code <base> -- F ':(exclude)F/scene-courses.json'
     ':(exclude)F/scene-courses-v1.schema.json'` prints nothing, and
     `git ls-files --others --exclude-standard -- F` prints nothing.
   - `git diff --exit-code --diff-filter=MDRT <base> --
     'apps/dotln-e2e/src/visual-baselines/darwin/scene-*.png'` prints
     nothing: none of the twelve images the base holds is changed, removed
     or renamed, whatever images the course page adds beside them. The
     visual suite passes against those twelve.
   - `/scene?scene=the-twenty` opens The Twenty with twenty units standing;
     the shelf's entry for The Twenty leads to that address; each demo
     opens at its address and plays as its cases hold; and
     `/scene?tool=aifg-a:145` opens free play with Flocking chosen.
   - Every case `scene.spec.ts`, `scene-demos.spec.ts`,
     `scene.visual.spec.ts` and `facades/scene.facade.spec.ts` hold at the
     base is still in its file and passes, the facade's case on a catalog
     failure and its retry among them. `git diff <base>` over the three
     browser files shows an opening address changed to
     `/scene?scene=the-twenty`, the root's case restated for the first
     course, the return of the case that visits another page made through
     the course page's link to The Twenty, where at the base it is the
     menu's Scene link, and cases added.
   - `git diff --exit-code <base> -- apps/dotln-e2e/src/sub-apps.spec.ts
     apps/dotln-e2e/src/catalog.spec.ts
     apps/dotln-e2e/src/study-messages.spec.ts` prints nothing, and their
     cases that land on `/scene` or open it with `?tool=` pass.

   Control: with the default of one steering constant changed in
   `steering.ts`, the first row's `git diff` prints the change and
   `npx nx test scene-engine` fails a known-outcome case; and with a fourth
   module added untracked at `libs/shared/scene-engine/src/extra.ts`, the
   first row's `git ls-files` prints it.
3. **An attempt and its figure.** Shown by `npx nx test scene-engine`, with
   the cases in `attempt.spec.ts` and `course.spec.ts`.
   - One attempt runs the course's steps and the set-up's cards from the
     start its seed scatters. Each card is a step with the card's tool id,
     kind, tick and every parameter, given to every runner.
   - For `reach` the attempt is over on the first tick on which the
     engine's stopwatch for the group has stopped and every runner still
     standing is `arrived` or `formed` in the engine's frame; on the tick
     the last runner goes down; or at the course's limit. Only the first
     gives a figure.
   - The stopwatch's stop alone gives none. On a field with one wall and a
     door three wide, with the house's cards, a column, and A\* given again
     from second 8, the stopwatch stops with runners blocked short of the
     door: the attempt runs on to the limit, and its result has no figure
     and counts the blocked runners.
   - A fixed formation's followers are waited for. With the house's cards
     and a fixed formation on open ground, the attempt is over on the tick
     the last follower is formed, later than the tick the stopwatch
     stopped, and its seconds are that later tick's.
   - A card whose start lies after the tick the attempt was over changes
     nothing in its result.
   - A runner down is not waited for and costs its amount, and with every
     runner down there is no figure.
   - For `reach` the result carries three parts: the seconds from the
     attempt's first tick to the tick it was over, the touches and the
     runners down. With nothing driving a runner before tick 300, and
     Arrive and A\* given from there, the seconds are counted from tick 0,
     five more than the stopwatch's own reading. A touch is counted once
     from the tick two pieces, of which at least one is a runner, come into
     contact until they part. The figure is the sum of each part's amount
     times its cost, the seconds at one and the other two at the course's
     costs.
   - A result counts the runners by what each was doing on its last tick,
     in the engine's words, and the counts add up to the course's runners.
   - A goal given in the spec, one that is over at the limit and has one
     part of its own, is run and judged by the same functions: its result
     carries that part, and its figure is the part's amount times its cost.
   - The same course, seed and set-up, run twice, give the same result and
     the same frame hash at every sixtieth tick.
   - Two seeds of a course whose scatter is above zero start each runner
     from a different position within the scatter of its place in the file.
     With a scatter of zero every seed starts from the file's positions.
   - A set-up's figure on a course is the mean of its attempts over the
     course's seeds. Where any attempt has no figure it is none, and the
     judgment names those seeds.
   - A card that starts after tick 0 takes effect at its tick: with a column
     formed at the start and a route step from tick 360, each runner is in
     the formation at tick 359 and out of it at tick 361.
   - A set-up with a step the engine refuses, for one a card whose kind it
     does not run, gives a result that carries the run's refusal, and no
     exception. Forty set-ups drawn by a seeded generator across the whole
     range of every knob of a course's hand, each run for 600 ticks, all end
     with a result.

   Control: with a touch counted on every tick a pair stays in contact, the
   row on the parts fails on its case of two pieces; with the seconds read
   from the stopwatch's own start, it fails on its case of a late card; and
   with an attempt ended on the stopwatch's stop alone, the rows on a
   blocked runner and on a fixed formation fail.
4. **The ladder's courses hold what they promise.** Shown by
   `npx nx test scene`, with the cases in `courses/ladder.spec.ts` and
   `courses/ladder-liveness.spec.ts`; by `npm run check:fixtures`; and by
   `npm run test:tooling`, with the cases in
   `tools/scene-fixtures.test.mjs`.
   - `scene-courses.json` is valid under `scene-courses-v1.schema.json`. The
     checker holds each of its six courses to an id no other has, to runners
     its scene has, to a hand of rail tools the catalog types and to exactly
     two set marks, and the roll's template to the same with no set mark. It
     holds the house and every proof to cards of the course's hand: each
     card's kind the catalog's for its tool, its parameters the ones the
     catalog types for that tool, none more and none missing, each inside
     its range, and each start inside the limit.
   - The ladder's spec holds each parameter of the house and of every proof
     to the catalog's default or a step of its control, through
     `tool-mapper.ts`, each start to a half second, and every course to its
     three messages.
   - On every course each figure the file records, the house's and each
     proof's, is the figure the engine gives. Each proof earns its own mark,
     the third mark is under the second, and the second mark's proof does
     not earn the third.
   - On Open ground, The door, Two doors, The slalom and Under fire the
     house has a figure, the second mark is under it, and the third mark is
     at most three quarters of it. On the first four of them the second
     mark's proof holds the house's four cards and no other, with knobs
     changed.
   - On Two needles the house has no figure, and on every start its result
     counts all twenty runners blocked. The house's cards without A\* have a
     figure. The second mark's proof, the house's cards with a column, has
     one, and the third mark's proof is at most 0.85 times it.
   - A card's start moves the figure. On Two needles, with the house's
     cards, a column at the catalog's other defaults and Seek as one more
     card, the figure with Seek from second 0 is at least twice the figure
     with it from second 8; and with A\* as that card from second 8 there
     is no figure.
   - On Under fire the house loses at least four of its twelve runners as a
     mean over the seeds, the second mark's proof fewer than the house, and
     the third mark's proof at most two.
   - No one set-up is best everywhere: of the third marks' proofs of Open
     ground, The door, Two doors and The slalom, judged on each of those
     four courses, none earns the third mark on all four.
   - No card is dead where it is offered: for each course and each tool of
     its hand, some set-up made of that hand that holds the tool has a
     figure over every start, and the same set-up without that card is
     judged differently. The case tries a set-up the spec's table names for
     that course and tool where it names one, then the tool in the house's
     set-up at the catalog's defaults, then with each of its knobs at each
     end of its range, and names the set-up it found.
   - No knob is dead where it is offered: for each course, each tool of its
     hand and each parameter the catalog types for that tool, two values
     the deck can give that parameter give one set-up made of that hand two
     different judgments over every start, at least one of them a figure.
     The case tries a set-up the spec's table names where it names one,
     then the house's set-up with the tool, and names the course, the
     set-up and the two values.
   - There is a valley to find: on The door, with the other cards as the
     house has them, Collision avoidance's weight at seventeen values across
     its range gives its lowest figure strictly inside the range, with the
     figure at each end at least a fifth above it; and Separation's weight
     has no figure at its least value.

   Control: with Dijkstra's algorithm, which finds A\*'s route, added to The
   door's hand, the row on a dead card fails and names it, having judged a
   set-up with it and without; with the path tools' entries taken out of the
   spec's table for Two needles, the same row fails there and names the three;
   with `stepsOf` leaving one parameter of a card out of its step, the row on
   a dead knob fails and names that parameter; and with a path tool's card put
   into a proof of Open ground, whose hand holds none, the checker's case over
   that document fails and names the card.
5. **The deck answers a knob while it is dragged.** Shown by
   `npx nx test scene`, with the cases in `facades/course.facade.spec.ts`,
   `facades/attempt-ledger.spec.ts`, `workers/attempt-runner.spec.ts` and
   `composites/composites.spec.ts`, by `npx nx e2e dotln-e2e`, with the
   cases in `scene-courses.spec.ts`, and by the `grep` of its last row.
   - A knob's `input` event, with no `change` event sent, puts the set-up
     with the knob's new value on the deck and asks for its attempts. Its
     figure, the number of starts it covers, its difference from the best,
     its parts, each answered seed's figure, the shown seed's paths and the
     frame at the playhead's tick are on the page.
   - Every reply carries its request's key: the course, the set-up and the
     seed, with a frame's tick and a recording part's first tick. With
     set-ups A and then B put on the deck and their replies handed over in
     each order, the board and the field end on B's. While only A's has
     come they show A's, with the knob's value it is for beside the figure,
     and A's coming after B's changes nothing shown. In each of those
     states the figure, its parts, the seeds' figures, the paths and the
     frame on the page are of one set-up.
   - With a runner that runs one attempt at a time and answers when the
     case tells it to, an `input` event starts the set-up's attempt on the
     shown seed, and nine more sent while it runs leave that attempt
     answered and shown. The last event's attempt is the shown lane's next,
     and the eight between are never started.
   - The lanes take turns. With work waiting in all three and that runner,
     six attempts started in a row are two from each lane, and with none
     waiting in the curve's they alternate between the other two.
   - A judgment covers the starts answered. With two of five answered, at 8
     and 9, the board shows 8.5 over two of five starts. With the third
     answered with no figure and the last two still held, the board already
     shows no figure, names the third start and says what its runners were
     doing. With the five answered, at 8, 9, none, 10 and 9, it shows the
     same, and the chips show the other four figures.
   - A recording is handed over in parts of at most 120 ticks, each with
     its first tick, and the parts together are every frame of the attempt,
     the frames `runAttempt` gives for it. The frame asked for at a tick is
     the recording's at that tick, and past the attempt's last tick its
     last.
   - The memo answers what it holds, a result and a drawing each under its
     own bound, given in the case. With the playhead held and room for two
     drawings, set-ups A, B and A again put on the deck by `input` ask the
     runner for nothing the third time. With room for one, the third asks
     for A's attempt on the shown seed with its drawing and for no other
     seed's; the board and the field stay B's until that drawing has come,
     and then show A's figure, paths and frame together. With room for
     three results, a fourth drops the first, which is asked for again when
     wanted.
   - A result is not a drawing. With a knob's curve answered and the
     playhead held, the knob moved to one of the values sampled asks for
     that set-up's attempt on the shown seed with its drawing, and the
     board and the field move to it together once the drawing has come.
   - Three replies inside one animation frame make one write to the page's
     view model.
   - A knob that takes focus is given its curve: the figure at seventeen of
     the knob's own values across its range, or at every value where it has
     fewer, the ends and the middle first. Every sample is a value the knob
     can be set to: for Arrive's slow radius each is a step of its slider,
     and for a card's start each is a half second. The dot stands at the
     knob's value, the lowest sample is marked, and a value without a
     figure is a gap that the text beside the curve counts. Where no sample
     has a figure the text says that none of the values sampled has one,
     and where all hold one figure, that the values sampled all give it.
   - The curve is the focused knob's. With the focus moved to a second knob
     while the first's samples are on their way, the curve under the second
     holds its own samples and no other, whenever the first's arrive. After
     a change to another knob or card no sample of the earlier set-up is
     drawn, and the knob's own drag asks for no sample again.
   - A worker that fails leaves the page working. Where a worker cannot be
     started, or sends an `error` event, the pool
     (`workers/worker-attempt-runner.ts`) ends for the visit: the requests
     it held are asked again of the inline runner and later requests go
     there, so every request is still answered, with the same answers, and
     no error leaves the runner. The cases in
     `workers/attempt-runner.spec.ts` give the pool a worker whose
     construction throws, and one that sends an `error` event while it
     holds requests. A worker that is only slow is waited for: while one
     holds a request and has sent no error, nothing is asked of the inline
     runner. In the served build, with `Worker` replaced before the app
     starts by a constructor that throws (Playwright's `addInitScript`),
     `/scene` shows the house's figure and its paths.
   - In the served build the figure on the page is the one a worker sent.
     With a course open, Playwright's `page.workers()` lists at least one.
     With the replies of every worker the page has held inside the worker,
     through Playwright's `worker.evaluate`, a knob moved with the pointer
     to a value it has not had leaves the figure as it was while the
     pointer stays down. The held replies are then let go with the seconds
     of each result raised by 1,000, and before the pointer is released
     the seconds on the board are over 1,000.
   - Every build takes that runner. With `C` for
     `libs/features/scene/src/lib`, each of three commands prints nothing:
     `grep -rn "SceneAttemptRunnerToken" apps/dotln/src`; `grep -rnE
     "environment|DOTLN_MOCKS_ENABLED|isDevMode|ngDevMode"
     --exclude='*.spec.ts' C/providers/provide-scene-feature.ts C/workers`;
     and `git diff --exit-code
     -G'fileReplacements|environment|DOTLN_MOCKS_ENABLED|"define"' <base> --
     apps/dotln/project.json`. So the runner is given in the feature's
     provider alone, neither that provider nor a runner reads a flag of a
     build, and the builds differ from one another only as they did at the
     base: by one environment file and one flag, which the app's `main.ts`
     and `app.config.ts` alone read, and one asset. The production build of
     criterion 1 therefore runs what the row before this one shows of the
     served build.
   - With `C` as in the row before, `grep -rnE
     "startRun|advanceRun|runAttempt|judgeSetup" --include='*.ts'
     --exclude='*.spec.ts' --exclude='*.stories.ts'
     C/facades/course.facade.ts C/facades/attempt-ledger.ts
     C/mappers/course-mapper.ts C/containers/course-page
     C/layouts/course-layout C/composites/knob-deck
     C/composites/figure-board C/composites/course-ladder
     C/composites/attempt-transport C/composites/runner-list` prints
     nothing: the course page simulates nothing, and asks the runner.

   Control: with the set-up put on the deck on `change` in place of
   `input`, the first row's case fails; with the board showing the newest
   reply whatever set-up it is for, the row on A and B fails on its case of
   A's reply after B's; with the app's provider giving the inline runner
   while the worker is still built and started, the row on the served
   build fails, the figure changing while the workers' replies are held;
   and with the figure computed on the page's thread while the worker
   sends the drawing, that row fails again, the seconds on the board never
   over 1,000; with the provider choosing its runner by `isDevMode()`,
   the row on every build fails on the line its `grep` prints; and with a
   failed worker's requests left unanswered, the row on a worker that
   fails fails on the request it held.
6. **The set-up is edited in place, and the page's code names no tool.**
   Shown by `npx nx test scene`, with the cases in
   `facades/course.facade.spec.ts`, `mappers/mappers.spec.ts`,
   `composites/composites.spec.ts` and
   `containers/course-page/course-page.spec.ts`, by `npm run test:tooling`,
   by `npx nx e2e dotln-e2e`, and by the `grep` of its row on names.
   - A card is added from the hand, with the catalog's defaults, a start
     of 0 and the last place among the cards; removed; moved earlier and later
     among the cards; given another start by its start knob; and a knob is
     set back to the catalog's default.
   - Each of those is one entry of a history. Undo restores the set-up
     before it and redo the one after it, across ten entries, and a drag
     is one entry however many values it passed through.
   - The set-up's steps are its cards: after twenty changes of one knob
     the set-up holds as many steps as before the first. Each knob the
     deck offers for a card is a parameter of that card: a knob changed on
     the deck changes that parameter, and no other, in the set-up the
     runner is asked to judge.
   - A knob shows its parameter's value as a number, and that number is the
     value the runner is asked to judge. On a card just added each knob
     shows the catalog's default: Arrive's slow radius shows 10, which is
     no step of its slider. Moved, it shows the step it stands at, and set
     back to the default it shows 10 again.
   - The hand offers the course's tools and no other, and a tool already
     in the set-up can be added again. While the feature's tools load the
     deck says so, and when the load fails the deck shows the failure with
     a retry that loads them.
   - For every tool of every hand, the deck's controls for its parameters
     (the kind of control, its range, its step, its default and its
     choices) equal the inspector's, both through `tool-mapper.ts`.
   - With `C` as in criterion 5,
     `grep -rnE "aifg-[ab]:[0-9]+|open-ground|the-door|two-doors|the-slalom|two-needles|under-fire"
     --include='*.ts' --include='*.html' --exclude='*.spec.ts'
     --exclude='*.stories.ts'` over the same ten paths prints nothing.
   - A seventh course works by being added. A case of the page's spec
     stands a copy of `scene-courses.json` that holds a seventh course in
     the place of the file the feature's provider imports, and gives the
     test translator the shipped English messages with the seventh's three
     added. It gives the route no ladder: the route's providers are
     `provideSceneFeature()`'s own. The seventh is listed after the six,
     `?course=` with its id opens it, and it plays to a figure. The
     checker's case passes that copy.

   Control: with each `input` event entered in the history, the second
   row's case fails; and with the provider's ladder cut to the file's
   first six courses, the row on a seventh course fails.
7. **Time, the paths and the ghost.** Shown by `npx nx test scene`, with
   the cases in `facades/course.facade.spec.ts`,
   `wrappers/scene-canvas/canvas-scene-renderer.spec.ts` and
   `composites/composites.spec.ts`, and by `npx nx e2e dotln-e2e`.
   - The playhead moved to a tick shows that tick's frame of the shown
     attempt, and the same tick asked for twice shows the same frame. With
     the attempt's recording held by the page, a scrub asks the runner for
     nothing.
   - The field draws no frame of another tick. With the frames asked for
     held, the playhead moved to tick 100, then 200, then 150, and the
     replies let go in the order 200, 100, 150, the canvas is given tick
     150's frame and neither of the other two. Let go in the order 150,
     200, 100, the canvas is given tick 150's frame and keeps it as each of
     the other two comes, and the runner is asked for tick 150 once. Both
     hold with room in the memo for one drawing.
   - With the playhead held at a tick, a knob turned shows the new set-up's
     frame at that tick, and the playhead's tick is unchanged. Where the new
     attempt ended before that tick, the field shows its last frame, the
     playhead's tick is still unchanged, and the transport marks the tick
     the attempt ended.
   - Play moves the playhead at sixty ticks for each second of the clock
     and stops at the attempt's last tick. Under reduced motion nothing
     plays until Play is pressed or the playhead is moved.
   - With motion on, the attempt plays once when a course opens. After a
     set-up changes, an attempt that stood at its last tick plays again,
     and a playhead held at another tick stays there.
   - Play reads the recording. With the recording handed over in parts of
     120 ticks that the case holds, Play pressed leaves the playhead at
     tick 0 until the first part comes, and at tick 119 until the second.
   - An edit made while the attempt plays stops the play. With the attempt
     playing, a knob's `input` leaves the playhead at the tick it had
     reached and the field showing the new set-up's frame at that tick,
     and after the `change` the playhead is still there.
   - The paths of the shown seed's runners are drawn for the whole attempt
     whatever the playhead's tick, with a mark where each touch began and
     where each runner went down, and the runners' list gives each
     runner's touches, whether it is down and whether it arrived.
   - With a best kept, its attempt on the shown seed is drawn as the ghost
     at the playhead's tick; with none, the house's is; and the Race
     switch hides it. The ghost is the best's whatever is on the deck: with
     another set-up on the deck and a knob dragged, the ghost's frames stay
     the best's, asked for under the best's own set-up.
   - A chip for each seed shows that seed's figure, and choosing one shows
     that seed's attempt, paths and ghost. With replies delayed, a seed
     chosen while the frame, the paths or the ghost of the seed before it
     are still on their way leaves the page showing the chosen seed's, the
     playhead's tick unchanged. With best A kept, set-up B on the deck and
     replies delayed, a seed chosen is given A's attempt on that seed as
     its ghost when that recording comes, whether it comes before B's
     frame or after it.
   - A layer switched off in free play is off on a course, and the
     reverse.

   Control: with the paths drawn only as far as the playhead's tick, the
   renderer's case of the row on the paths fails; with a frame drawn
   whenever one arrives, the row on tick 150 fails; and with the play left
   running through an edit of the deck, the row on an edit made while the
   attempt plays fails.
8. **Bests, marks and addresses.** Shown by `npx nx test scene-data-access`,
   with the cases in `course-store.spec.ts`, by `npx nx test scene` and by
   `npx nx e2e dotln-e2e`.
   - A committed set-up's judgment, over every start, becomes the best with
     its set-up when its figure is under the course's best, or is the first
     figure a course gets. It is kept in the store's own key
     `dotln-angular.scene.courses`, with a version.
   - Every set-up committed in a visit is judged in it. With a runner that
     answers when the case tells it to, `change` A, `change` B and
     `change` C sent while an attempt runs leave each of the three judged
     over every start, in that order; where B's figure is the lowest, B's
     set-up and figure are the best though C is on the deck.
   - A page closed before a judgment answers keeps the last commit. With a
     best stored, `change` A and `change` B sent and every reply held, the
     store holds B as the course's deck and the best as it was. The course
     opened afresh from that store judges the stored best and B, each over
     every start, and B's set-up and figure become the best where its
     figure is under the one the best earns now. A is not judged in the
     new visit.
   - A set-up the deck only passed through is never the best. With `input`
     at a value whose figure is under the best and `change` at another, the
     best is the released value's own figure where that is under the best,
     and as it was where it is not or has none. With `input` alone and no
     `change`, the best is as it was.
   - After a reload, and after a visit to another page of the app, the bests
     and marks are on the ladder and a course opens with the set-up last on
     its deck, or the house's on a first visit. The deck can be set to the
     house's set-up or the best's, each one entry of the history, and
     setting it to the best's leaves the best as it was.
   - A stored set-up is read as a proof is. A stored deck or best that holds a
     card of a tool the course's hand lacks, a card with a parameter the
     catalog does not type for its tool or without one it does, a value out of
     its range or neither the default nor a step of its control, or a start
     past the limit, is not read: the deck opens with the house's set-up, a
     best is forgotten, and the page says which. While the feature's tools
     load or have failed nothing stored is dropped, and it is read once they
     load.
   - A stored best counts only once the visit has judged it. With a runner
     that answers when the case tells it to and a best stored under the
     second mark, the ladder shows the stored figure as one to confirm and
     the mark as not earned until the best's judgment answers, and a set-up
     committed meanwhile is compared with the figure the best earns now.
     That figure is the best and is stored; where it differs from the
     stored one the page says the best was kept under an earlier version.
     A best that earns no figure now earns no mark, and any figure beats
     it.
   - A stored value of an unknown version, or one that is malformed, is left
     unread: the course opens with the house's set-up and nothing throws.
   - The first mark is earned by a best under the house's figure, and by any
     best where the house has none; a best equal to the house's figure does
     not earn it. A set mark is earned by a best at or under its figure. The
     ladder shows each course's three marks and its best.
   - `/` and `/scene` open the ladder's course last open: with Two doors
     opened and the page reloaded, each opens Two doors. On a first visit,
     and where the stored id is no course of the ladder, they open the
     first course. `/scene?course=<id>` opens that course, and an id the
     ladder lacks opens the first course with a notice. An address that
     holds `scene` or `tool` opens free play.

   Control: with the stored version left unchecked on reading, the row on an
   unknown version fails; with a stored best counted before the visit has
   judged it, the row on a stored best fails; with a committed set-up let
   go when a newer one is committed, the row on A, B and C fails; and with
   a course's deck stored when its judgment answers in place of at its
   commit, the row on a page closed sooner fails.
9. **Courses rolled from a seed.** Shown by `npx nx test scene-engine`, with
   the cases in `roll.spec.ts` and `course.spec.ts`, by `npx nx test scene`,
   by `npx nx test scene-data-access` and by `npx nx e2e dotln-e2e`.
   - `rolledCourse` gives the same course for the same seed and template,
     equal as JSON. Among the first forty seeds no two courses have the
     same ground: their walls compared as segments, each with its ends in
     one order and the list sorted, with no shape number, and their points.
     Two courses given in the case with the same segments in another order
     and under other shape numbers count as the same ground.
   - Its chance is the engine's generator and the seed alone: with
     `Math.random` replaced by a function that throws, each of the first
     forty seeds gives its course, and `startOf` gives each start its
     scatter.
   - Each of the first forty seeds gives one to three walls across the
     field, each with one or two doors between four and ten units wide, a
     point in the east, the template's runners, house and hand, and no set
     marks, in a shape the course's schema admits.
   - On at least thirty of the first forty seeds of the template the
     shipped file holds, the house has a figure: it is there on every start
     of the course (`courses/ladder.spec.ts`).
   - Roll offers a course with a figure to beat, and waits for the house
     on every start. The case gives a seed source of three seeds and a
     runner that answers one attempt at a time, when told to, with the
     result the case gives: the first seed's house has a figure on its
     first start and none on its second, the second seed's has none on its
     first, and the third's has one on all five. Roll opens nothing while
     only the first seed's first start has answered, passes that seed once
     its second start has answered, and opens the third at
     `/scene?roll=<seed>` only when its fifth start has answered. The
     first seed's own address opens its course saying the house has no
     figure, and the third's, opened afresh with the same answers, shows
     the house's figure Roll had.
     With eight seeds answered with no figure, Roll opens none and says it
     found no course.
   - An address may name any seed. With a runner that answers the house's
     judgment on a rolled course with no figure, the course opens saying
     so, and any figure earns its mark.
   - On the page, Roll opens a rolled course with the house's figure as the
     one to beat and a title that names the seed, from a message. Roll
     again takes another seed from the seed source, and the same address
     opened afresh gives the same walls and the same house figure.
   - The store holds a roll's deck and its best in one record, for the
     twenty most recent rolls: after twenty-one rolls, each with a card
     changed, it holds twenty roll records and the first roll's is gone.

   Control: with one draw of the generator taken from `Math.random`, the
   second row's case fails on the function that throws; with Roll opening
   the first seed it takes, the row on Roll fails; and with Roll opening a
   seed as soon as one of its starts has a figure, that row fails on the
   first seed; and with the grounds compared as the walls the file lists,
   the first row's case on the same segments in another order fails.
10. **The page holds at every size and by keyboard.** Shown by
    `npx nx e2e dotln-e2e` and `npx nx e2e-visual dotln-e2e`.
    - No horizontal overflow at 360, 768, 1440, about 2080 by 1460 and
      3840 by 1620, on each course of the ladder and on a rolled one.
    - At 1440 by 900, about 2080 by 1460 and 3840 by 1620, with the first
      course open and a knob focused, the field, the figure and that
      knob's card lie inside the viewport together.
    - Axe finds nothing at the board spec's threshold on a course page
      with a curve shown.
    - What the canvas shows has text on the page: the figure with its
      parts and its sample size, each seed's figure, each mark, a curve's
      samples as a table a screen reader reaches, and the runners' list.
    - Every step of criterion 1's session on a course can be done by
      keyboard: a knob answers an arrow key as it answers a drag, and
      cards, the playhead, the seeds, the ladder and Roll are reached and
      worked without a pointer.
    - The visual suite passes with the course page's new baselines, among
      them Open ground at 360, 768 and 1440, The door at 1440 with a curve
      shown and Under fire at 1440, and `docs/evidence/WO-049/README.md`
      lists each new image with what it shows.

    Control: with the deck given a fixed width wider than 360 pixels, the
    first row's case fails at 360.
11. **The design rounds, whatever the operator did (WS-001 rule 25; WS-003
    rule 8).** `docs/evidence/WO-049/design/comparisons.md` records the
    first pair (A the deck beside the field, B a console under it) at
    about 2080 by 1460 and at 360 and every later pair, and the decisions
    file keeps every pick the operator made, round one's included, and how
    the rounds stood at handoff, which is one of these: the operator's
    word that ended them; the operator's word that delayed them; the round
    the operator declined, or the word that ended them without a pick,
    with that round's pair; or, where a pair went unanswered by handoff,
    the first or a later one, that pair and the times it was presented. In
    each case the decisions name the candidate that shipped, the last one
    picked or A where none was, and what was removed: each file only the
    removed candidate used, on which `ls` prints nothing, and the removed
    candidate's layout by its name, for which
    `grep -rn "<name>" libs/features/scene/src` prints nothing.

    Control: run before the removal, the same `ls` and `grep` print the
    candidate's files and its name; the executor keeps that output in
    `controls.json` beside the empty output after it. No program reads the
    record's own entries: the verifier reads the comparisons and the
    decisions against the list above, so this control reaches the removal
    and nothing else.
12. **The gates.** `node scripts/target-gate.mjs WO-049 --review` records a
    passing row for every declared command with no tracked-byte mutation,
    `package.json`'s `dependencies` keys equal the base's, and
    `npm run test:docs` passes in the launchpad order worktree; the
    Preflight line ran before the first full gate; and `controls.json`
    holds both arms of the control of each of criteria 2 to 10.

    Control: each planted fault of criteria 2 to 10 fails the check its
    control names, and `controls.json` records each arm's command, what it
    printed and its verdict. A command the gate declares fails by exiting
    other than 0. A `git` or `grep` command of a row that must print nothing
    fails by printing the planted file or line, whatever it exits with. With a
    line planted inside `dependencies` the profile's dependency check shows
    it. That the row holds every declared command is the launchpad's own
    check: a review reading refuses a row that leaves one out
    (`targetGateEvidence` in `scripts/lib/target-gate.mjs`), which the
    launchpad's suite tests, and this order plants no fault in the launchpad's
    records.

**Evidence gate:** the gate rows, `docs/evidence/WO-049/README.md`,
`controls.json`, `design/`, `perf.md`, `walkthrough.md` and its screenshots,
and `docs/evidence/WO-049/host-qualification.md`.

**Known issues and carry-ins:**

- **What this order does not take from WO-048's close.** Camp's standing
  clump (`FUP-d9c69dd65c9317f9`), a ten-second comparison that can end
  level (`FUP-17945f66c947846f`) and the words on how a compared figure is
  formed (`FUP-91e32608646ce891`) are deferred to the planned item a camp
  that holds. The rounds on how a piece's needs are drawn stay WO-048's
  (`FUP-190f42fc6cee0a9e`). This order changes no line of Camp, of Compare
  or of `needs-painter.ts`.
- **WO-047's three open follow-ups stay WO-047's.** The delayed rounds on
  where the shelf and the layer switches sit (`FUP-53b1e09874d73d98`), the
  field height the two disclosures take when open
  (`FUP-2e5992b92947a5bf`) and a number's box hiding a standing piece
  (`FUP-e7ae5330e0c32ade`). They are about the free-play page, which this
  order leaves as it is; the course page is a layout of its own and its
  rounds are this order's.
- **A worker whose entry lies in a library.** The Angular guide sets a
  worker up in an application. Where the application builder does not
  bundle a worker whose entry lies in the scene's library, the entry moves
  into `apps/dotln/src` and the app's route provides the runner through
  the feature's token. The executor settles which under its own authority
  and records it; criterion 5's row on the served build holds either way.
- **Unit tests have no worker.** Vitest's page has none, so every spec
  provides the inline runner, and only the e2e cases meet the worker.
- **The marks are the executor's to set.** The pass's figures were taken
  with a scatter local to its probes and will not be the built engine's to
  the last digit. Criterion 4 holds the marks to relations, not to the
  pass's numbers, and the executor's search sets them.
- **Every card and knob of the hands was probed, on every course that offers
  it.** The pass judged each of the sixty-six cards and 167 knobs the six
  hands offer, over every start of its own course, in set-ups made of that
  course's hand at values the deck can give (the Observed gap gives the method
  and the count). All are alive. Fifty cards are alive beside the house's
  cards at the catalog's defaults and twelve more with one knob moved; Arrive
  and Path following are among those that wait on a knob. On Two needles the
  house's four cards have no figure, so the spec's table names a set-up for
  every tool of that hand, for most of them the house's other three cards with
  the tool. Dijkstra's algorithm, the control, is not alive on The door.

  Eighteen need a set-up a fixed search would not reach quickly, and are why
  criterion 4's rows let the spec's table name one. Priority steering's
  separation priority needs the card's avoidance priority at 2, on each of the
  four courses that offer it. On Under fire, Obstacle and wall avoidance's
  weight showed with its look-ahead at 15.25, its whisker angle with a
  look-ahead of 20, and its avoid distance with a look-ahead of 20 and a
  whisker angle of 60. On Two needles A\* and its heuristic, and the three
  path tools with their six knobs, need A\* as a late card: after the house's
  other three cards and a column, from second 15, with the path tool from the
  same second.

  A tool the built engine leaves dead on a course, or with a knob dead there,
  leaves that hand under the executor's own authority, with what was tried
  recorded.
- **The ladder's two spec files are slow for unit tests.** Their rows run
  about three thousand attempts, some 2,300 of them the rows on dead cards and
  knobs where the spec's table names each set-up. The pass's probes ran
  twenty-four to fifty-six attempts a second in one thread, so the two files
  add a minute or two, and the scene project's cases have Vitest's default of
  five seconds each.

  So each case of the two files takes a timeout of its own, at least three
  times what it measured on the executor's host and never under twenty
  seconds, the allowance the tools project gives its study sweeps for a hosted
  runner. The rows on a dead card and a dead knob are one case for each course
  and tool, so no case runs long and a failure names both. The executor
  records the time each file adds and may cut the number of seeds a row judges
  only where the row's words allow it.
- **Roll's search is bounded by the kept lane.** Each seed Roll takes costs
  the house's five attempts before the course opens, about a fifth of a second
  in one thread at the pass's measure, and a course without a house figure was
  not met in forty rolls. The executor records what Roll's wait was in
  `perf.md`.
- **A held arrow key commits at every step.** A slider moved by a key is
  expected to send `change` with each `input`, so a key held across a
  knob's range commits every value it passes and the kept lane judges each
  over every start. The memo answers the values a curve has sampled and
  any passed before, and the lanes take turns, so the deck and the curve
  keep theirs. The executor confirms the events in the served build and
  records in `perf.md` how long the kept lane took to empty (step 21).
- **Verification's named step (WO-024-D031).** Once `verification-result
  pass` is recorded, the verifier's session writes the draft's body from the
  Objective, with no launchpad identifier in it, which the publish helper
  refuses in a target's pull request, to
  `docs/evidence/WO-049/draft-body.md`, opens the draft from the launchpad
  root with `node scripts/worktree.mjs publish WO-049
  --target-worktree --draft --branch feat/scene-a-figure-to-beat --title
  ":sparkles: Open the scene on courses with a figure to beat, a deck of
  knobs that answers while it is dragged, a best to race and courses rolled
  from a seed" --body-file docs/evidence/WO-049/draft-body.md` and files
  `docs/evidence/WO-049/preview-pr.json` before it ends; the kit admits the
  draft form only in that phase. The session opens the draft itself and
  asks nobody, and runs the helper in exactly that spelling, with no `cd`
  before it and no pipe or redirect after it (the operator record's The
  draft at verification). The draft and its workflow runs are a
  final-review obligation and never a criterion.
- **The record a phase ends with.** From starter v1.14.0 each phase files a
  `PhaseResult` record beside its report. A criterion recorded unmet names
  its class in that entry's `evidence`, since the record refuses a `class`
  field.
- **The orders that follow in the scene's files.** WO-045 (the inspector's
  study link, two engine exports and the search trace), WO-035 (the rail's,
  inspector's and log's text through the translator) and WO-018 (The Twenty
  as a built toy, whose page links to the scene's front page at `/scene`)
  are sequenced after this order and integrate the target's `main` by their
  own first steps. WO-040 and the research batches run beside it and touch
  nothing in the scene; after one of them merges, this order integrates the
  target's `main`, keeps both sets of English messages and runs
  `node --test tools/i18n-copies.test.mjs` before it lands.
- **What comes after it in WS-003.** The layers of the workstream's layout
  each add courses, knobs and, where they have one, a part of the figure:
  more kinds of rolled course, the landscape of two knobs, sides and
  bouts, a camp course, squads on a course. A pass files the next one when
  this order is released, the one the operator's play picks.
- **Beside other orders on one host.** Playwright serves the app on 4200
  and Storybook on 6006 and reuses no server, so a browser run waits for a
  sibling order's to end and is run again when a port was taken; a failure
  to bind a port is no finding about this order.
- **Baselines are macOS pixels.** The scene's baselines are tracked for
  darwin and CI reads them on macOS; a session on another system records
  that it generated none and leaves step 20 to a session on macOS before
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

**Non-goals:** sides, teams, a target a piece chooses, sight, a fight with
an end and a result, and runners that shoot back; a card for part of the
group, and an objective for each squad; minds, props and Camp on a course,
and any change to Camp, to its pin or to how a prop is waited at; any
change to Compare, to its window or to its words; any change to the
free-play page, its rail, its inspector, its strip, its shelf or its
layout; speed, step back or a scrubber in free play; any change to a file
of the engine a run passes through; a new kind of step, a new rail tool or
a typed catalog row; a second generator of rolled courses, a seed of the
day, a set-up shared as a code or carried in the address; a map of two
knobs at once, and a tool that searches a course by itself; a course drawn
by the operator; sound; a tutorial beyond each course's two lines; hotkeys
beyond the platform's own on its controls and undo; a study, and the
inspector's link to one (WO-045); the catalog's mined text through the
translator (WO-035); Babylon.js; any runtime dependency; any change to The
Twenty's roster or schema.

**Operator-review assumptions:** the operator

- accepts that the app's root and `/scene` open on the ladder's course last
  open, the first on a first visit, and that The Twenty and the demos are
  one link away at their own addresses, The Twenty's being
  `/scene?scene=the-twenty`;
- accepts courses with a figure as the core, ahead of a contest of two
  sides, which is the first large layer planned on it, and ahead of Camp's
  repair;
- accepts the figure as seconds, plus one for each touch, plus five for
  each piece down, lower being better, as a mean over a course's five
  starts, with no figure unless every runner still standing is there on
  every start;
- accepts a hand that grows by a few tools a course, with all sixteen of
  the ladder's on Under fire and on a rolled course;
- accepts three marks a course: to beat the house, and two the executor
  sets from its own search inside criterion 4's relations, each with a
  proof that is kept in the file and not shown;
- accepts that this order is the core and six courses with rolled ones
  after them, and that the hours they asked for are the workstream's
  outcome, reached as layers land on this loop;
- judges the first pair and ends, delays or declines the rounds in their
  own words, or says nothing and finds A shipped with the rounds carried;
- reads the one draft pull request before final review, which the final
  publish reuses.


Filed from the launchpad Launchpad at commit eaf13b7c8e48bbe8eef74cf8ae5ece75ef0989d9, where this record's path was docs/work-orders/WO-049-scene-a-figure-to-beat.md: its relative links resolve at that commit on the launchpad, whose order branch history the launchpad records publish pushes, and not in this repository.
