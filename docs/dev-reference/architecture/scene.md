# The soldier scene

`/scene` opens a course. Try Open ground, move Separation weight with the pointer still
down and watch the paths and figure change. Lower wins. Release to save the deck. Use
**House deck** to race it against the best, or **Free play** to select units, draw
obstacles, try tools and compare branches in The Twenty or a demo.

## Courses and addresses

The root redirects to `/scene`. On a first visit this opens Open ground. Subsequent
visits open the last ladder course. `/scene?course=the-door` selects a course directly.
An unknown course opens the first with a notice. `/scene?roll=17` reconstructs a
particular field. A `scene` or `tool` query selects free play, including
`/scene?scene=the-twenty` and `/scene?tool=aifg-a:145`. The routes share feature
providers. The course page owns its own `CourseFacade` and discards its pending work
when the page closes.

The ladder and the template for rolls live in
`libs/features/scene/src/testing/fixtures/scene-courses.json`. Each course supplies
its scene, runner ids, field and objective steps, goal, tick limit, scatter radius,
start seeds, prices for contacts and downs, hand, house deck and two further marks.
For example, The door sends twenty runners through a gap. Its house scores 16.64
across five starts. Beating the house earns the first mark. If the house has no
figure, any complete figure earns it. The next two marks have inclusive ceilings
and each carries a proof deck and its measured figure. The page offers every course
immediately.

### From a deck to a figure

`course.ts` scatters the runners within a disc using the start seed. `stepsOf` appends
each ordered card to the course steps with all runners selected. One card supplies a
tool, its kind, parameters and a start tick. The existing interpreter applies steps
when due, including at tick zero.

`attempt.ts` owns the score. `runAttempt` follows the same run as free play, ending on
a decided goal, a refusal or the limit. For `reach`, the objective stopwatch must
have stopped and every standing runner must have arrived or formed. The stopwatch
alone can omit a blocked runner or a follower. Losing every runner also fails.
An unsuccessful attempt has no figure. The result still gives the last tick, parts,
activity counts, each runner's activity and touches, and any refusal.

The goal prices elapsed seconds, new contacts involving a runner and runners down.
A pair costs one touch on meeting, including at the start. A separation and reunion
cost another. Each runner in that pair gets a touch in its row. The sum of each
amount times its cost is the attempt figure. `judgmentOf` averages parts and figures
over the starts answered. One failure removes the figure even while other starts
are pending. The board gives the count and an individual chip per start. The
complete judgment covers every start. `judgeSetup` uses this path for proofs.

### Replies and playback

The facade asks the runner for an attempt under a key made from ladder or roll,
course id, ordered cards with sorted parameter names, and seed. It can ask for just the result, a drawing at one tick with
whole paths, or a recording delivered in parts of up to 120 frames with their
starting ticks. The worker and the inline runner both use `answerAttempt`.
`provideSceneFeature` starts up to six workers. A worker error ends the pool and
replays outstanding work inline. The browser yields between inline attempts.
A busy worker keeps its job.

`facades/attempt-ledger.ts` shares answers across three lanes that take turns.

- The **shown** lane asks for the visible seed's drawing, all seed results and,
  after commit, playback. Another input replaces requests still waiting to start.
- The **kept** lane finishes commits in order per course, with the current course
  first. It also checks stored scores, records the ghost and tests prospective rolls.
- The **curve** lane samples the focused knob at up to seventeen legal values, ends
  and middle first. Other edits replace the sample keys. A gap means no figure.
  The curve marks its low point and has a table of the values and results.

The memo keeps separate budgets of 4,096 results, sixteen drawings and two
recordings. Demanding an existing answer refreshes its place. Visible results,
the ghost's finish, active samples and committed judgments stay available.
The runner can finish a superseded recording while the page drops its parts.
An outstanding job reserves its place at dispatch. Its answer does not jump the queue.
The page holds its visible frame when a replacement replay arrives before its paths. A result alone
cannot replace a drawing. The page shows the latest matching drawing and results
together, naming the previous value if the deck has moved ahead. Replies update
the model at most once per animation frame.

Select a start to change what the field shows. Each path uses its runner's colour. The paths painter overlays touches
and downs on the tracks. The usual canvas painters handle motion and labels.
The Runners table pairs touches and final state with current health changes and
recent hits from the frame at the playhead. The seed buttons keep their focus
while a new drawing is pending. A ghost can appear before the live drawing.
The clock waits for recorded frames. Dragging a knob holds the tick, scrubbing
pauses, and a shorter attempt holds its final frame. The ghost uses the best deck
or the house on the same seed. With motion enabled the course plays once upon
opening, and committing after the end starts again. Reduced motion waits for Play.

### History, persistence and rolls

A knob previews on input. Named choices use radio groups. Cost parameters take the inspector's number input. Change commits one history entry per drag. Add, remove,
move, restore, reset, undo and redo all submit a deck for judgment. Only a committed
deck with a complete figure can improve the best. The sparkline shows recent
committed figures for the course in this visit.

`CourseStore` persists version one under `dotln-angular.scene.courses`. It writes the
last deck immediately and keeps the best separately. The facade sends
`deckCommitted` and `bestChanged` to the store through the scene event group.
An unreadable record or a change from another tab leaves new progress in memory. On return, `playable` checks
membership, kind, start, parameter names and legal values against today's catalog.
A stored best is a claim. It can be raced while confirming, but earns marks and
enters comparisons only after a fresh judgment. The page reports a changed figure,
an invalid deck or best, and storage problems. A pending intermediate edit can be
lost on close. The last committed deck is judged again.

`roll.ts` uses the seed and template to build one to three walls, each with one or
two openings, and an objective to the east. Roll tries up to eight seeds, stopping
a candidate at its first failed start and opening it only after every start succeeds.
A direct address also opens an unsolved roll. Rolls have the house mark alone,
and the store keeps the most recent twenty separately from ladder progress.
The facade drops evicted standings and ignores later answers for them.

### Extending a course

1. Add an entry, its house and proofs to the ladder, with title, watch and hint
   messages in both English copies. Run `npm run check:fixtures`, `npm run i18n:check`
   and the scene tests. The ladder specs visit every hand and check each parameter.
2. Register a goal's outcome and parts in `goals`, admit its name in the schema and
   exercise success, refusal and the limit in the engine tests. Keep parts in the
   same order on every start. For a new part, add its label to the figure board
   and the translations, and test its amount, cost and mean.
3. Give a runnable catalog transform a typed parameter, its range, default and
   any choices. The deck shares the inspector's parameter mapping. Add label and
   choice messages as needed. The catalog name is the fallback for a new parameter. Demonstrate a change of judgment at two legal values
   on each course offering that tool. A specialised deck can go in the liveness spec.

## Free play and saved compositions

The shelf opens The Twenty, Numbers, Gauntlet and Camp. Use `/scene?scene=camp` to watch twelve travellers share one cookfire, two bunks behind a windbreak, a bench and a dartboard. With reduced motion, Step applies the opening steps and advances a tick. Numbers puts three streams into a cluster. Gauntlet opens with twenty pieces firing across a field split by walls.

A URL can name a scene and a rail tool together. An unknown scene opens The Twenty with a notice. The Twenty keeps its twenty-piece `scene-v0` definition. The demos use `scene-v1`, which accepts one to twenty pieces, and each starts with its bundled composition.

The fixture checker and the shelf pass each bundled composition through the import reader, including its kept trials and replay bounds. Opening it uses its seed and steps. Saving retains compositions for every scene and the log lists the open scene's saves. Restoring a saved composition from that list applies its own seed and steps. A transfer into a different scene is refused. A new navigation reports its own scene result, and a later import or save reports its own outcome. The pins include a digest of every recorded starting step. Gauntlet is sampled through tick 800, capturing its first down at 779 as well as the earlier detour and contact with an identified wall.

## The engine

`libs/shared/scene-engine` is pure TypeScript, tagged `type:util`, so every later scene
can reuse it and nothing in it knows Angular or the DOM. Three things keep it that way.
The tag lets it import only other `type:util` projects, so it holds its own types and
takes nothing from `models`. `libs/shared/scene-engine/vite.config.mts` runs its specs in
Vitest's `node` environment, with no Angular plugin and no DOM to reach for. And outside
its specs, no module in `libs/shared/scene-engine/src/lib/` imports a package at all,
which is a rule to keep rather than a check: nothing refuses an `@angular/core` import
([the scene rules](../../ai-reference/scene-rules.md)).
In `simulation.ts` one fixed step takes a state and returns the next. Steering reads
the same positions and velocities for every unit. Two decisions use roster order.
Each chooser sees the reservations made earlier in the tick. When travellers would
cross, each checks the steps already taken and leaves room for those still to move.

| Module                               | Holds                                                                                                                                                                                                                                                                    |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `vectors.ts`, `random.ts`            | 2D arithmetic, a mulberry32 generator whose state is the seed it returns                                                                                                                                                                                                 |
| `steering.ts`, `blending.ts`         | Seek, arrive, flee, separation, velocity matching, collision avoidance and the head-on policy beside it, obstacle and wall avoidance, wander, what its neighbours add to a unit in a crowd; weighted blending clipped to the maximum acceleration; first-active priority |
| `geometry.ts`                        | Walls and obstacles as one shape model, its three clearance queries (standing, moving, a ray), and the stop at a shape                                                                                                                                                   |
| `graph.ts`, `pathfinding.ts`         | The tile graph over the field at its cell size, or from a plain grid; A* with its heuristics, Dijkstra as the zero heuristic, every expansion kept; line-of-sight smoothing; planning a route                                                                            |
| `path-following.ts`                  | Where a following unit aims, passing its waypoints, planning and planning again                                                                                                                                                                                          |
| `formation.ts`, `slot-assignment.ts` | Wedge, line and column; the two-level anchor; greedy assignment, most constrained first                                                                                                                                                                                  |
| `props.ts`                           | The saved kind order, places, reach, duration and effects of each prop                                                                                                                                                                                                   |
| `mind.ts`                            | Starting levels, rules, lines, use and return                                                                                                                                                                                                                            |
| `interpreter.ts`                     | A `CompositionStep` becoming a behaviour on units, or a change to the field                                                                                                                                                                                              |
| `simulation.ts`                      | One fixed step of 1/60 s, the `SceneFrame` a painter draws, and whether a scene is at rest                                                                                                                                                                               |
| `queries.ts`                         | What a feature may ask of a scene: a unit's squad, the slot table, who is free to take an order, which units touch                                                                                                                                                       |
| `run.ts`                             | A run in progress: the steps still to come, what falls due on a frame, and the latest refusal                                                                                                                                                                            |
| `metrics.ts`                         | Cohesion radius, collisions, heading variance, time to objective, stalled units, anchor to mean, slot error, assignment cost, path length, replans, blocked units and discontentment                                                                                     |
| `hash.ts`, `trial.ts`                | Frame fingerprints, first divergence, two branches compared over one window                                                                                                                                                                                              |

**How a tool becomes a behaviour.** `applyStep` reads a step's parameters by name:
`separation-weight` sets a blend term, `slow-radius` tunes one, `avoidance-priority`
ranks a group, `pattern` picks a formation, `heuristic` chooses a search's guess. No tool
has code of its own, so a catalog row with a known kind and known parameter names simply
runs. A later step on the same units overrides the terms it names and keeps the rest; a
blending or path tool takes a unit out of its formation, while priority steering wraps
whatever the unit already does, its formation included. A path step (`path.find`,
`path.smooth`, `path.follow`, `path.cost`) sets its own part of a unit's route whole, so a
parameter it does not carry reads as its default: Dijkstra's algorithm is A* with no
heuristic, and Path following is Predictive path following looking no time ahead; the cost
functions keep the weights a step does not name. `readsParam` says which names are read,
and a spec runs every rail tool at its defaults to prove none is silently ignored.

**Field edits.** Record `field.wall`, `field.obstacle`, `field.prop`, `field.clear` and `field.grid` at their true tick with an empty selection. The field kinds live outside the catalog. A named edit replaces that shape. Clear without a number removes all shapes. The next number exceeds every shape on the field and in the composition, including future steps.

A prop step records `shape`, `x`, `y` and `prop`. Optional `places` and `use-seconds` override the defaults. A numbered prop belongs to the field and leaves the wall geometry and tile graph alone. Bodies, rays and routes pass through it. A body waiting there can still make a traveller step aside.

**Routes.** A wall is a segment with a thickness and an obstacle a disc, both held as a
segment and how far the shape reaches from it, and three queries measure clearance against
that one model alike: `touches` for a body standing, `clearMove` for a body moved in a
straight line, `castRay` for a ray. A cell is free when a unit standing at its centre
touches no shape; an edge between two cells is traversable only when the unit moved along
it clears every shape, so a thin wall between two centres cuts the edge, and a corner step
needs both of its side steps open; smoothing keeps a shortcut only when it passes the same
test, and so do a search's two ends, a follower's sight of its next waypoint and the stop
at geometry; the avoidance rays cast against the same shapes. A body a shape was drawn over
may move only in a direction that does not deepen the contact. The tile graph is eight-connected over the field at its cell size (2.5 by
default, so the field is 48 by 32 cells), with octile edge costs scaled by the cost
weights; it is built once for each geometry, field and radius. A search starts from the
nearest free cell the unit can walk to in a straight line and ends at the nearest one from
which it can walk to the objective, or there is no route, for one of three reasons: the
unit is hemmed in (`unreachable-start`), the objective stands too close to a shape for a
unit to stand there (`unreachable-goal`, decided at once, without trying every cell), or no
way round the walls reaches it (`no-path`). The end nearest a point is tried first, and the
rest are sorted once only when it fails. A* orders cells by
cost so far plus its heuristic's guess (`zero`, `manhattan`, `euclidean`, `octile`), and
the guess stays the unweighted distance whatever the weights, so a travel weight above one
makes the search expand more cells for the same route. Equally cheap routes are told apart
by a cost far below any real difference in length, favouring cells nearer the straight
line, so a weight or a better heuristic never changes which route comes back. The cost
layers that danger, visibility, exposure and cover weigh are uniform until an influence map
lands one. Every expansion is kept, the cell closed and the cells it put on the frontier,
for the painter's search layer and for stepping through a search.

**Following and planning again.** A unit given any path tool finds and follows a route to
the objective; with no seek or arrive of its own it reads arrive at one. It aims
`path-offset` along its current leg beyond where it judges itself to be (its position, or
`predict-time` ahead along its velocity), comes at each turn no faster than it can carry
round it, and arrives at the last waypoint; an aim that falls under its own body, as a
`path-offset` of zero gives a unit standing on its route, sends it to the waypoint the leg
ends at instead. It makes for the next waypoint once it is
within `waypoint-radius` of this one, or past it, and only when it can see the next one.
It plans again when blocking geometry or the grid changes, when the objective moves,
or when a collision leaves the next waypoint out of sight. Each new plan after the
first adds one to `replans`. A unit with no route is blocked: its activity says so,
it is not counted stalled, and it leaves the objective's drivers. Nothing steers it, so it
brakes where it stands whatever else it carries, a blend with wandering in it or a
priority order; it keeps all of that, and goes on as it was composed once a step gives it
a way again. `pathLength` is the focus units' mean route
still to walk, unknown when none follows one.

A formation's assignment is the only record of who stands where. A two-level formation
that loses members moves its anchor to the centre of the slots still held, so nobody
moves and the anchor and the members' mean keep agreeing. A fixed formation's leader
follows nothing: given steering of its own it leaves the slots and still leads them. A
leader that nothing is steering for the objective heads there, whenever one is set, for
as long as it leads. Leaders and members keep the formation's own spacing, closer than a
crowd's. A unit a formation step places steers for its slot and nothing else, so it leaves
its route, as a path tool takes a unit out of its formation; a fixed formation's leader
steers for itself and keeps a route it has, and its followers go where it goes. A
two-level formation's anchor takes no route: it heads straight for the objective, so a
formation sent beyond a wall stalls at it and says so.

These rules are not in the catalog and are the scene's own:

- **Velocity matching needs motion to match.** A unit given it cruises at 40% of its top
  speed along its heading until an objective drives it. Without this a resting flock
  would pull together and stop, and the book's "group motion" would never appear.
- **Free-moving units turn back from the field's edge.** Everything is kept on the
  field; only cruising and wandering units, by blending or by priority, steer away from
  it. The edge, a wall or an obstacle stops a unit dead in the direction that would meet
  it and leaves it what slides along it, so a pinned unit reads as stopped.
- **Forces fade; they do not switch.** Arrive's wanted speed reaches nothing halfway
  inside the target radius, and separation, flee and the anchor's speed all fade to
  nothing at their edges. A force that switches at a line sets a settled group shivering
  across it for ever, and the run never rests.
- **Nothing coasts.** A unit nothing is steering brakes to a stop.
- **Separation under priority claims a unit on its push and adds only what cancels
  across the crowd.** The group fires when its push clears epsilon. Under it the unit's
  own steering keeps its whole pull, and each neighbour inside the separation threshold
  adds two things (`neighbourForces`): a push, divided by the share of the maximum
  acceleration it leaves free, so that it outgrows any pull before the two touch; and
  friction, which matches the pair's velocities faster the harder they press. Both are
  equal and opposite between the two of a pair, so a crowd's centre goes where its units'
  own steering takes it while no unit's sum passes its maximum acceleration, and at
  Arrive's defaults a settled crowd sent somewhere new, however near, starts as the same
  units would with no neighbours. One thing is taken from the unit's own steering: it is
  not asked about the speed the push gives it (`withoutCarriedSpeed`), wholly once the
  push reaches half the unit's maximum acceleration and in proportion below that, so the
  units a crowd carries along do not brake against it. At Arrive's defaults a settled
  crowd then reaches a near objective no later than the same units under Arrive alone,
  and a crowd packed round its objective keeps its spacing and comes to rest; the specs
  hold that for crowds of 3, 6, 7, 12 and 20 by the centre and for twelve units by the
  stopwatch. What the neighbours add fades in over the first epsilon past the claim, so
  nothing switches at a line. The rule does not reach every tuning of Arrive: at a slow
  radius of 3 or less such a crowd reaches a near objective a few frames after the same
  units under Arrive alone, and the case is boarded in `steering.spec.ts`. There the
  acceleration limit takes part of what the crowd asks for on its first frame; whether
  that is the whole cause, and whether another rule would close it, is not established.
- **Two units on a collision course always part.** Collision avoidance steers from the
  neighbour it predicts the soonest collision with; where that neighbour stands on the
  unit's centre, or will at their closest approach, there is no direction to steer, and
  the head-on policy beside it gives one: the perpendicular of the offset from the earlier
  unit in the scene's list to the later, or the world's x-axis when they stand on one spot,
  the earlier steering along it and the later against it. `avoid` itself is unchanged.
- **Obstacle and wall avoidance feels ahead and never runs at what it feels.** It casts a
  ray of `look-ahead` and, above a `whisker-angle` of nothing, two whiskers half as long,
  and steers for a point `avoid-distance` off the nearest hit along the surface's normal,
  fading as the hit nears the end of its ray. Unlike the book's seek of that point, it
  drops any part of the steering along the ray toward the hit, so a wall dead ahead is
  braked for and one met at a slant is turned from.
- **The objective is one point for the whole group.** Arrive sends each unit there, so
  units with no separation pile onto it, collisions and all. That is worth seeing.
- **A group arrives, not a unit.** A group has arrived when its centre is inside the
  target radius and it has nearly stopped, because twelve units cannot all stand inside
  a radius of one. Every part of
  it has to be there too, since a scattered group can start with its centre on the
  objective: a free unit within the crowd's reach of it, and a formation's anchor on it.
  A seeker has no brake and a wanderer never settles, so neither need slow. A group has
  also arrived when it has stayed slow for half a second round the objective, with its
  centre within the crowd's reach and everyone within twice that, which is as close as a
  wall or its own crowding will let it come.
- **The stopwatch times one run.** It restarts when a unit newly heads for the
  objective, not when units already on their way are retuned. A fixed formation's
  followers only copy their leader, so the leader alone is timed.
- **An anchor's step is a planning step.** The catalog gives an anchor's speed as
  distance per step; the engine reads that step as a quarter of a second, not a
  simulation tick.

## Needs and errands

Give a selection Goal-oriented behavior to set the four rates and the press level. Giving a rule first also creates a mind with default rates. When a unit first gains a mind, it draws each starting level from zero up to the threshold using a separate stream seeded by roster position. Reapplying a tool preserves current levels. Food, rest, company and fun rise at 4, 2, 3 and 2.5 points per simulated second by default. Values stay between 0 and 100. The default threshold is 50.

| Saved prop index | Kind      | Places | Use (s) | Reach | Change per second in addition to normal growth |
| ---------------- | --------- | -----: | ------: | ----: | ---------------------------------------------- |
| 0                | Cookfire  |      3 |       3 |     4 | Food −25                                       |
| 1                | Bunk      |      1 |       6 |   2.5 | Rest −12, company +3                           |
| 2                | Bench     |      3 |       4 |     3 | Company −15                                    |
| 3                | Dartboard |      2 |       3 |     3 | Fun −20, rest +4                               |

A free unit starts looking when a pressing need can fall at a reachable prop. A level already at zero, or one growing as fast as the prop can relieve it, cannot fall. If none qualifies it checks again after a simulated second, as soon as another need presses or on the next tick after an edit. A formation holds its members, and a unit sent to an objective goes there with its group first. A blocked driver is free to look after itself. Reaching a local prop across the field from the objective leaves it out of the arrival count. Each choice sees the earlier reservations on that tick in roster order. Ties go to fewer turns ahead, then the shorter route, then the lower shape number. A waiting agent has no travel time left. Its distance to the prop still breaks a tie between available places.

- **Simple selection** chooses the most pressing need it can relieve and favours greater relief on a tie.
- **Overall utility** also considers useful alternatives below the threshold. It projects the effects of one complete use and minimises the sum of the four resulting fractions raised to the chosen power.
- **Timing** also charges growth during the walk, estimated queue and use, scaled by the time weight. A customer keeping their place has no walking time left. A level can reach 100 before the use starts. The forecast caps it there before applying growth and relief together during the use. A weight of zero reproduces Overall utility.

The errand holds the prop, need and rule chosen. `destinationOf` points Arrive toward the prop on the way out and toward the objective on return. A mind uses its existing path settings or the default route around walls. The remaining steering still acts. Camp blends avoidance and separation. Travellers check a whole step relative to their neighbours, try a clear tangent on contact and yield when neither side is free.

Arrival needs a clear straight move for a body of the unit's radius. Reach widens with the crowd. A unit held up for 30 ticks can join within twice that reach, including behind a customer in the same line. A wall between a traveller and a prop still prevents arrival. `lineAt` reads arrival ticks with roster order breaking ties. A unit stands still while waiting or using. A new prop invites walkers and waiters to reconsider. Those who stay keep their arrival ticks.

`endErrand` releases the place and restores the ordinary route on completion or interruption. Losing the destination, losing the route, forming up, going down or receiving a fresh order can interrupt the trip. After a full use a driver walks home first. Clearing the used prop on this leg preserves the return and the original prop name.

**Comparing rules.** Fork, apply a different rule and Compare. Discontentment appears first when either branch has a value. It averages the sum of the four squared fractions over the focused units that have a mind. The metric always uses squares, so changing a rule's power alone leaves the metric comparable. The two final values belong to the same window. A run without minds has no reading, and a kept comparison from before this series existed still opens.

## Shooting on the board

Select the pieces that will shoot, choose **Aiming and shooting** in **Fight**, then
click another glyph. Its roster number becomes the target of the recorded step.
The inspector also offers the same choice by keyboard. Choose **Objective point**
to use the current objective. Shots in the instruments belong to the pieces in
focus. Hits in those instruments count the contacts they made. Each unit's own
text row counts the contacts it received alongside its activity. Accuracy shows the percentage of shots
that made contact and stays unknown until the first shot.

The engine advances existing bullets before the units move. A straight streak
spends its remaining range, slows under drag and stops at the first standing
piece other than its owner or at field geometry. A unit contact produces a
brief radial spark. A wall or obstacle gets a chipped mark. The text layer counts
streaks in flight and both kinds of mark on the current frame.

The two assisted modes play the board animation in beats. **The firing solution**
and **Moving targets** choose one pose from the marked piece's clip. Drag
lengthens the streak's clip. **Iterative targeting** can choose a later pose
up to the **Later cues** setting. The inspector shows the planned clip duration,
the sampled frame for a marked piece, and whether range cuts the clip short.
Contact can end any streak early. Fire and Projectile trajectory share each
piece's speed setting. In an assisted clip the setting chooses two, three or four
beats. Selecting pieces with different speeds preserves each until the player
edits that control. A trial can replay the earlier branch's
dotted streaks behind the live branch and plot both accuracy series.

**Hits to knock out** defaults to zero. A positive setting retires a piece
on the hit that reaches that count. It stays on the board as a dim glyph,
stops moving and leaves its squad. A two-level squad lays out its pattern
again with its existing spacing and role costs. A fixed squad promotes the
next occupied slot if its leader went down. Moving a member by applying another
tool still follows the manual departure rule. Restart restores the original
roster and replays these changes at their recorded ticks.

## Determinism

A run is a seed and a list of steps. Each step records the true tick it was applied at,
so a replay applies it at exactly the same moment; steps take effect on the transition
to the next frame, which is why the first divergence between a branch before and after
an equip is the equip frame plus one. A step made on a frame with one already due goes
after it, which is the order a replay applies them in.
`libs/features/scene/src/testing/fixtures/trial-known-outcome.json` pins the frame hashes
and metric series of a flock, and `walls-known-outcome.json` those of a squad given A* round
a wall, with a branch in which the gap is sealed. `range-known-outcome.json` pins a three-piece volley across clear ground and against a wall. Bullet positions and velocities follow the units in the frame hash. Native `sin` and `cos` are kept out of the engine because the host's
C++ library rounds them differently by architecture, and a committed hash must
reproduce on every machine. `feel` reseeds every run and says so in the transport.

The demo pins use the same definitions, compositions and seeds as the shelf. Numbers and Gauntlet use `scene-demo-outcome-v1` and record contacts. Camp uses `scene-demo-outcome-v2` and records errands, waits and the first detour. Each file selects a validator by its declared schema. The checker also matches schema and identity against the file's role. Frame hashes include need levels, the errand's prop and stage, and each prop's kind, shape, position, places and use time. The engine keeps both words of each prop number so a small duration edit can change the hash. Absence adds no bytes. Compare marks an edit on its own frame, before the next movement. When a composition includes minds or props, `visibleRun` applies each edit before showing its frame, even before the first prop appears. Both sides of a trial use the same sampling point. A composition without either feature keeps its original timing.

The reader checks shape numbers in tick order. A prop cannot take the number of a live wall or obstacle. In a composition with props, the reader gives each unnumbered shape its replay number. Removing a wall after a rewind can then leave later shapes in place without renumbering them.

To rewrite the six outcomes when behaviour intentionally changes, run `WRITE_SCENE_FIXTURES=1 npx nx test scene-engine --skip-nx-cache`, then `npx prettier --write 'libs/features/scene/src/testing/fixtures/*-known-outcome.json'`.

## Health, damage and the event feed

A unit begins at its definition's maximum health, defaulting to 100. A damaging launcher draws from its owner's seeded critical stream when it emits a streak. Each streak carries its amount and critical flag to contact. Health stops at zero. Reaching zero or the existing hit-count threshold takes the recipient down and credits the owner. The Down units instrument counts retirements credited to the selected shooters. Only depleted health contributes new bytes to the frame hash. Legacy steps with no damage keep the original hit counts, hashes and live pause.

The frame exposes a feed of hits and retirements for the most recent 180 ticks. Each hit carries the recipient, contact position, tick, amount and critical flag. The engine resolves contacts from simulation state. The canvas and the unit rows independently read the same events, including simultaneous hits on one piece.

The floating-label mapper takes a frame and the size, stay and placement controls. It orders hits by tick and recipient roster position, then places them in field coordinates. Overlap leaves them where they rise. Push lifts a new box above earlier intersecting boxes. When the stack reaches the top edge, later boxes use the room below the contact, then the nearest available column. If the field fills, the mapper reduces each box inside its existing bounds and continues the same ordered pass. Horizontal centres and baselines stay in place as the boxes and their clearances shrink together. Mixed makes room for every critical label and allows ordinary labels to overlap. Critical amounts are gold, larger and longer-lived. The painter uses the mapper's boxes, with a proportional minimum for small fields. Positive amounts float and keep the live clock running through the last visible label’s stay. A zero-amount critical hit is named in the text layer. Enabling it after automatic rest can resume the clock for a retained label. An explicit pause and reduced motion keep the field still. Health bars and remaining hit points read the same health.

The fire inspector reads the selected standing shooters' settings and marks. Fields with different values show Mixed. The inspector resolves recorded steps due on the current tick before reading a mark. Apply records one step per group of identical settings. A rate edit on a mixed group preserves each mark, including an idle piece beside a piece aiming at the objective. A recorded unmarked piece also keeps its settings when selected alone. The final step of a grouped Apply records its size in a `scene-apply-group-v1` annotation. Compare uses that annotation to reproduce the split and focus after transfer. Older exports can carry extra step properties that have no effect on playback or Compare. Separate edits on the same tick keep their own boundaries. Changing the knockout threshold leaves it staged so the operator can read how many pieces have already taken that many hits before choosing Apply.

## The page around the engine

In `libs/features/scene`, the free-play container `containers/scene-page/scene-page.ts` reads one `vm`
from `facades/scene.facade.ts`. Its composites are the rail, inspector, instrument strip,
shelf, layer switches, field tools, comparison, log, unit list and geometry list.
Selecting one traveller shows their four readings alongside the inspector or below
the field on narrow screens. In
`mappers/`, a flat module holds pure functions and a folder holds a component that
chooses a sentence.

## The renderer seam

`SceneRenderer` is `draw(frame, selection, ghost?)`, `resize` and `dispose`. The engine
emits a frame; a renderer shows it.

- `CanvasSceneRenderer` paints one pass per frame on a 2D context, with no element per
  unit: walls as bars and obstacles as discs, the last search's closed cells and frontier
  when the inspector shows it, the selected units' routes as faint dashed lines, the
  objective and its ripple, slots and the anchor, fading trails, the avoidance rays and
  where they hit. Characters and arrows share role colours, selection rings and positions.
  The scene canvas wrapper owns separate painters for props, errand lines, need marks,
  shots, health and floating labels. A prop's arc shows use and dots count the line.
  The icon above a traveller shows the strongest pressing need. A dashed line means
  walking, a dotted line waiting and a solid line using. Return lines point home.
- `TextSceneRenderer` supplies the same needs, errand stage, reason and place in line
  as plain rows so the facade can publish a whole sample in one write.
- `NullSceneRenderer` draws nothing and remembers what it was given. jsdom has no 2D
  context, so specs run with this one.

`wrappers/scene-canvas/` owns the only `<canvas>`. A WebGL or Babylon.js painter later
implements the same interface behind a dependency decision.

## The clock and the frame loop

`SceneClock` gates a driver with play and pause and takes steps by hand. There are three
drivers: animation frames (at most four fixed steps per frame, so a hidden tab does not
race to catch up), a manual `tick(n)`, and a virtual-time driver over any RxJS scheduler.

`SceneFacade` folds the clock's ticks and its own commands into a run with `scan`. Each
fold reaches two places. `frames$` goes straight to the painter, outside change
detection. A sample of it goes to the page: every sixth driver frame while running and
every change when still, in one signal write, so zoneless change detection runs at most
once per frame and usually ten times a second. The run pauses itself once nothing moves
or would move. A standing mind keeps the clock going while a level can rise or an
errand is active, even in a settled formation. Adding a prop can wake a run that
stopped at rest. A seeker overshoots
for ever, a wanderer wanders, and a wedge of twenty at the widest spacing, too big for the
field, keeps turning.

The facade is provided on the route, so the scene survives a visit to the catalog; the
page pauses it on leaving, so it never runs unwatched.

## Playing with it

- **Selecting:** drag a marquee, click, shift-click, double-click for a unit's group, or
  Tab and Space through the text layer. Escape clears.
- **Sending:** a right-click sets the objective and gives the selected units Arrive, as a
  strategy game's move order does. Units in a formation need no order: their anchor
  follows the objective.
- **Building the field:** the field tools in the transport draw a wall (press, drag,
  release; Shift keeps it straight across or down), place an obstacle (a click places one,
  a drag sets its radius) and clear the walls and obstacles, and set the tile graph's cell
  size, whose name links the Tile graph's reading. Every shape is also a row of the
  walls-and-obstacles list under the unit list, its numbers editable and the shape
  removable from the keyboard, with a wall or an obstacle addable there too; a size below
  what the engine takes is put back, and an edit keeps the shape's other numbers as they
  are, not as the list rounds them. The log tells taking one shape away from clearing the
  field.
- **Routing:** a tool from the rail's ways group sends the selected units round whatever
  stands in the way. The inspector says how many have a route, how long, what the first
  one's search expanded and where it heads next, words a cost function's weights, and
  names every unit with no route and why. Show search shades the cells and frontier for
  the search named in the inspector. After Restart, both follow the selected units' recorded
  routes through playback and pause. While paused, they preview Apply before a route exists
  or when the operator edits a path parameter. The units keep following their recorded routes
  until another step reaches them.
- **Live tuning:** once a tool is applied, changing it reaches the same units at once. A
  slider acts on release, a pattern on the click. Each change is a step, so a replay
  does exactly what the operator did; the log folds a run of them into one line.
- **Comparing:** Compare runs the branch before the last equip (or the fork) against the
  branch after it from one seed over the ten seconds from the split, then takes the live
  run back to the split and plays it, with the other branch as a ghost, so the two can
  be watched parting. What comes before the split runs once and none of it is kept, so a
  late comparison costs the frames it has to run and no more memory than an early one.
  The charts take the instruments' place, so the field keeps its size.
- **Forming:** a formation tool lists the slots Apply would fill. Once applied the table
  is the formation's own, live while the units sort, with a running count beside Apply
  because the table can sit below the fold.
- **The coach line** names the next thing worth trying and goes quiet after a comparison.
  While a field tool is chosen it says how to draw with it instead, over the field, so
  choosing a tool moves nothing on the page.

Metrics read the selected units, or every unit when nothing is selected, and each
sparkline restarts when that changes. Time to objective stays unknown until the group
has arrived: a stopwatch still running is not the time to anything. Path length stays
unknown until a unit follows a route, and a comparison leaves the route figures out when
no unit in either branch had a route.

## The list of tools

`facades/scene-tools.ts` loads one list for the deck, rail, inspector and `?tool=` reader. It uses `sceneTools('aifg')` from
the catalog, filtered by `isRunnable`, grouped as move, ways, group, avoid, form, fight and mind. A `?tool=` naming anything else arrives with
nothing chosen and a notice saying why, reading the wider catalog only to name the
reason. Cohesion has no catalog row of its own; it is a weight of Flocking and Making
the creatures, and no rail entry is invented for it.

The route calls `provideCatalog()`, but only `CatalogToken` is injected: `CatalogStore`,
which comes with it, would write `dotln-angular.tools`.

## The store

`SceneStore`, in `libs/features/scene-data-access/src/lib/scene-store.ts`, holds the live
branch, the trial under comparison and the saved compositions. Compositions persist under
`dotln-angular.scene` through
`withPersistedState`, whose `writeOn` writes only when the count of saves changes, whose
`unreadable` reports a value that failed to parse or validate, and whose `unwritable`
reports a save that did not reach storage. An unreadable value is left exactly as it is
until a save replaces it, and the idle field renders. One unreadable composition costs
only itself. A save reads storage first, so it keeps what another tab has saved, unless
the last save failed and this tab holds the only copy.

`stored-scene.ts` is the only door in: storage and an imported text pass the same
validation. The shape is its own, and what the engine can run is the engine's, through
`isSafeStep`: numbers it can square, a time to target that is a real stretch of time, a
shape no smaller than nothing, a cell at least one unit across, and a last step inside
eight hours of play. `encodeExport` and `parseExport` own the export format, and an import
of another scene's composition is refused. Geometry is carried by field steps, so neither
storage (`version: 1`) nor the export (`scene-composition-v0`) changed version for it.

One rule covers a kept trial saved before a metric existed: it must hold a valid series
for each of the eight metrics the export carried first (`cohesionRadius` to
`assignmentCost`), any later series it holds is checked, and a later one it lacks reads as
a series of nothing as long as the trial's own, which is unknown wherever it is shown.

Display choices persist separately under `dotln-angular.scene.layers`. Version 2 keeps the numbers, health, needs and errands switches, character preference and label placement, size and stay. A version 1 record keeps the original switches and settings, with both new layers on. Until a visual preference is chosen, Camp opens with characters and other scenes with arrows. Display changes leave the composition and replay hashes alone.

## The field skin

`[data-skin='field']` in `libs/shared/ui/src/styles/_field-skin.scss` is a token layer
over the plain skin: `--dotln-field-*` for the field itself, the plain tokens redirected
to them, and the role and work palettes lightened so they read on the dark ground. It
also reaches the shell around the page, through tokens set by
`html:has([data-skin='field'])`. Components change no behaviour for it ([rule G4](../../ai-reference/component-rules.md)). One CSS
rule is not a token: `[data-full-bleed]` on a routed page takes the main region's padding away,
in the app's own styles rather than the shell's.

Reduced motion stops anything starting by itself and turns off trails and ripples. The
text layer opens for it and for keyboard users, and it is present for everyone.

See [the scene rules](../../ai-reference/scene-rules.md) and
[the sub-app convention](sub-apps.md).
