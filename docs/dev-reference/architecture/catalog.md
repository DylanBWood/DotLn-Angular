# Toolbox catalog

Tools at `/tools` opens a library of works ([the inventory](#reproducible-source-join));
`/tools/catalog` is its reading surface, and `/tools/catalog/<tool id>` is one concept's reading.
Choosing a concept changes the reading session, never the platform or a running scene. The catalog
is a foundation for studying and trying ideas: [a study](#studies) explains one concept from several
sides.

## Data and provenance

The readonly `Tool` union in `libs/shared/models/src/lib/toolbox.ts` uses the
closed `tool-v1` schema. Every row carries its definition, place in the work,
related concepts, suggested hooks and verification note. The place retains
part, chapter, section and subsection where supplied. Each relation preserves
its source title and has either an exact target id or null. Hook domains are
the declared D1–D11 set. Verification distinguishes sourced, model-knowledge
and partial; the original note remains visible in a disclosure.

Definitions are the mining run's mapping prose. A sourced label preserves the
run's assessment; it is not a new claim that this implementation checked the
book. Model-knowledge and partial rows have an adjacent explanatory note.
Relations resolve only when an exact title has one match within the same work.
Missing, ambiguous or self-referring matches stay readable as unlinked text. No fuzzy match or
cross-work guess supplies a false destination.

Executable candidates retain five faces: scene, selection, transform,
observable and toy metric. The optional role analog can accompany any status.
Typed rows use the closed `TransformKind`; untyped candidates carry a specific
reason. Background concepts, scene elements and metrics have no faces.
A typed label states a contract, not an implemented engine: only the kinds in
`sceneTransformKinds` run, in [the soldier scene](scene.md).

Mapped ids retain the fixed map slug and one-based JSONL line. A mapped row
requires a basename, line and original-byte SHA-256; public-work provenance
requires a null map. Never silently renumber rows. The schema rejects unknown
fields and invalid enum values, while permitting the full source prose without
arbitrary string-length ceilings.

The schema is `libs/shared/catalog/src/schema/tool-v1.schema.json`
(`additionalProperties: false` throughout):

| Shape       | Fields                                                                                                                                                                                                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tool        | `id`, `work`, `title`, `rowType`, `kind` (`behaviour`, `rule`, `mode`, `relationship`, `analysis`, `sceneType`, `sceneElement`, `metric`, `background`), `status` (typed, untyped, background), `classifiedBy`, `provenance`, `map`, `definition`, `place`, `related`, `hooks`, `verified`, optional `faces` and `analog` |
| `map`       | `file` (basename), `line` (one-based), `sha256`; null for public-work provenance                                                                                                                                                                                                                                          |
| `place`     | optional `part`, required `chapter`, optional `section` and `subsection`                                                                                                                                                                                                                                                  |
| `related`   | `{ title, id }`, with `id` a same-work tool id or null                                                                                                                                                                                                                                                                    |
| `hooks`     | `{ domain, clause }`, domain D1–D11                                                                                                                                                                                                                                                                                       |
| `verified`  | `{ kind: sourced, model-knowledge or partial, note }`                                                                                                                                                                                                                                                                     |
| `faces`     | `scene`, `selection { target, min, max }`, `transform`, `observable`, `toyMetric`                                                                                                                                                                                                                                         |
| `transform` | typed `{ kind, params: [{ name, unit, default, min, max }] }` or `{ kind: 'untyped', reason }`                                                                                                                                                                                                                            |
| `analog`    | `{ roles, clause }`                                                                                                                                                                                                                                                                                                       |
| Checkpoint  | `{ schema: 'tool-v1', batch, maps: [{ file, rows, sha256 }], tools }`                                                                                                                                                                                                                                                     |

The data lives in `libs/shared/catalog/src/data/`: one checkpoint per batch and the
summary, `catalog-summary.json`, which has `schema: 'catalog-summary-v1'`, `date`,
`mappedRows`, `totalRows`, `maps`, `counts` (work, kind, transform kind,
status), `workers` and per work `work`, `sceneType`, `typedShortfall`,
`chapters: [{ part, title, count }]` and `sceneTools`, the ids of the work's typed rows
whose kind is in `sceneTransformKinds`. The summary's `date` is the UTC day the join last
wrote it. Team
Topologies' typed shortfall of one stays visible, and `catalog:check` pins it.

The clean room does not govern the books, films or ideas the operator
references for this app. The locked employer and secret boundary still applies.
Catalog validation therefore does not apply the board scrubber to reference
text. Map paths stay local input; committed provenance uses basenames and
digests. Quarantine material is not an input.

## Reproducible source join

`tools/scripts/catalog/join-maps.mjs`, run as
`npm run catalog:join -- <research-run-directory>`, reads exactly the declared
maps beneath that run's `out/maps`, `out/geb` and `out/tt` (each
batch names its folder in `tools/scripts/catalog/check-catalog.mjs`). It never
enumerates or writes the source directory. It verifies every digest, row count and
line identity, restores content by source line, resolves relations and validates the
complete result before replacing any output. A changed digest or row count stops the join
before any write; accepting a changed map is a recorded decision, never a silent
renumbering. A malformed source row stops it with the map file and line. Each
checkpoint and the summary is replaced atomically; this is not a transaction across
the files if the filesystem fails during replacement.
Run `npx prettier --write libs/shared/catalog/src/data` afterwards; the format
check covers the data files.

The verification kind comes from the run's note: a note that says "partial" as a
word is partial (a URL naming `PartialObserver` is not), a note starting
`model-knowledge` or `MK` is model-knowledge, and any other note is sourced. The
check refuses a row whose stored kind differs from its note.

The fixed inventory is 3,463 mapped rows across AI for Games A/B, EIP, PoEAA,
RxJS core and patterns, GEB and Team Topologies: six works, eleven maps and eight
checkpoints, which `tools/scripts/catalog/check-catalog.mjs` pins. Coverage and
usefulness are distinct: an untyped concept can still be valuable.

`catalog:check` validates schema, full line coverage, provenance, relation
destinations and summary counts. `--partial` is only intermediate evidence;
ordinary validation requires the full inventory. Hidden filesystem metadata is
ignored; unexpected data files fail. `catalog:report` prints count dimensions,
each work's resolved relations as a count and a percentage, and its scene tools.

The join preserves classifications and faces. Source-warranted steering and
formation rows expose the parameters the soldier scene reads. No invented
objective or squad operation is attached to an unrelated source term.
A changed transform contract needs its own explicit provenance and review
decision.

A new work needs a source and provenance decision, its own classification and
review, and corresponding tests. It then touches:

- `batches` in `tools/scripts/catalog/check-catalog.mjs` (work, folder and map
  id prefixes) and the pinned digests in its checkpoint and the summary `maps`;
- `workSlugs` in `libs/shared/models/src/lib/toolbox.ts` and the schema's
  `work` enum;
- the shelf's title and scene type in `libs/shared/catalog/src/lib/reading.ts`
  (the data spec runs the shelf over every bundled work) and the loader's chunk
  map in `catalog-loader.ts`;
- a `works` entry (`work`, `sceneType`, `typedShortfall`) seeded in
  `catalog-summary.json`, which the join carries forward, the recorded totals in
  `check-catalog.mjs` and `catalog-data.spec.ts`, and the inventory above;
- a `--dotln-work-<slug>` colour token and the shelf's per-work style.

## Loading and state

`CatalogToken` exposes `CatalogLoader`: `load(work?)` reads the tools, `summary()` reads the works
and their studies without loading a work, and `study(id)` reads one concept's study, loading that
work's studies once, or answers null. `provideCatalog()`, in
`libs/shared/catalog/src/lib/catalog-loader.ts`, provides the bundled loader and
the store. The Tools routes provide it once on
their shared parent route, so the home and the catalog page read one store; the
scene's route provides it too and injects only the
token. Each work imports its named JSON chunks; parallel requests share a pending
promise and failed requests are evicted for retry. A loading failure is visible and
retryable, never presented as an empty success, and a summary that fails where the tools loaded
says so above the catalog, which stays readable without its counts and marks. A page opened again
over loaded data fetches nothing, so moving between `/tools/catalog` and a reading shows no loading
state.
Features do not import the data files. A later API can replace the provider
without changing the reading feature. Presentational components and mappers take
shared shapes (`CatalogWork`, `CatalogChapter`, `isSceneTool`) from
`@dotln-angular/models`; lint refuses their imports of `@dotln-angular/catalog`.

The loader reads `tool-v1` checkpoints only and refuses any other schema as an unsupported shape,
so a row without its definition, relations, hooks and place never reaches the reading. The
complete catalog check uses the same schema.

`CatalogStore`, in `libs/shared/catalog/src/lib/catalog-store.ts`, uses the shared
event, command, call-state and persistence features.
UI intents include workChosen, chapterChosen, sectionChosen, conceptOpened,
readingReturned, readingClosed and searched; filtersChanged and pageChanged
remain for the search facets and paging. Choosing the open chapter or section
again closes it. An empty section key denotes the Concepts group of a chapter with
no named sections; null denotes no group chosen, and this distinction survives
restoration. Reading navigation updates the selected work, chapter and
section, a bounded return stack and the ten most recent unique ids.

The address owns the open reading. `ChildPaths.Reading`, `catalog/:toolId`, binds the id to the
catalog page's `toolId` input, and `ToolsFacade.arrive` brings the store in line with it, so a
shared link opens a reading and `/tools/catalog` opens none. Reaching the id on top of the return
stack counts as going back, so the browser's Back and the page's own return control make the same
transition. `buildRoute` fills the route's parameter. Every link to a reading is a real address,
so it can be copied or opened in a new tab: composites take a `hrefFor` function and handle a plain
click themselves, because they may not use the router. An id the catalog does not have says so.

Only versioned reading state is persisted at `dotln-angular.tools`: work,
chapter, section, last ten readings and the newest reading's title, which lets the home name it
without loading its work. Catalog data, query, facets,
page, return stack, the open reading and loading errors are transient. The old filter-shaped
state is ignored. Restored ids are checked against loaded data.

## Reading and studying

The shelf on the catalog page shows each work's title, count, studied count and primary scene.
Tools home lists the titles, counts and studied counts with a last-reading link, all from
`catalog-summary.json`, `studies-summary.json` and the stored history, so it loads no work's chunk;
`ToolsHomeFacade` reads them. Each work has one
colour token, `--dotln-work-<slug>` in `libs/shared/ui/src/styles/_tokens.scss`;
the shelf draws its spine and title in that colour and widens the chosen work's
spine. The soldier scene's rail uses the same tokens for a tool's provenance,
and the field skin lightens them so they read on its dark ground.

Contents groups chapters, sections and concepts in source-line order, and marks a concept with a
study by a glyph with a text equivalent. With a work chosen and no concept open, the reading area
lists that work's studied concepts. The reading
measure is bounded for prose. It renders the full definition, related links, grouped
hook sentences and a typed tool's faces as one sentence (`tools.reading.faces`) with
its parameters and defaults. Unlinked relations and untyped reasons remain visible. A
line under the title jumps to the study, when there is one, and a
tool the scene runs links there to `/scene?tool=<id>`, which arrives with it chosen; the
link is the container's, projected into the reading so the composite stays free of
the router. Opening a concept focuses its reading region; following a relation
provides a return action.

Search covers titles and definitions, prioritizes an exact title, and shows
30 results per page with work, kind, status and studied facets. Each result names its work
by title and carries the studied mark. Long unbroken titles wrap. Enter opens the first result.

`ToolsFacade`, in `libs/features/tools/src/lib/facades/tools.facade.ts`, derives one
view model and handles intents. The container connects shelf, contents, reading mapper,
search and history; presentational components receive inputs and emit intent outputs.
Authored study text and framing use the message system, including model-generated narration.
A record field is not an exemption from translation. The house menu stays in the lazy Tools route, so opening a facet downloads no further
script.

The surface's look is refined through repeated rendered pairs. A preference informs the next
comparison; the operator alone ends that process. Contents sit beside the reading and explanations behind
disclosures, and several explanations can stay open for cross-reference. Decided
alternatives are removed during execution; screenshots, decisions and an implementation
record preserve the history, and no comparison switches remain in the application.
Content, usability and usefulness are addressed before UI polish.

## Studies

A study explains one concept from several sides, on one example, in its author's own words. It sits
in the reading below the definition, marked as authored, and the definition keeps its provenance
beside it. Choose complementary explanations for the idea: intuition and a concrete
situation, an inspectable visual with a text equivalent, ordinary pseudocode, an
RxJS reading where streams clarify the mechanism, attributed public implementations
and references, and limits and nearby concepts. Connect those views through the
same example where practical, so a reader can recognize a drawing element in the
algorithm and see what changes with an input. Distinguish illustrative readings
from executable, tested ones, and authored examples from mined definitions. Omit
representations the idea does not need; never fill missing material with invented
references or empty sections. Choose the visual medium for what it explains, keep
it legible at narrow widths and give motion deliberate controls.

### The record

`ConceptStudy`, in `libs/shared/models/src/lib/concept-study.ts`, is one JSON file per study at
`libs/shared/catalog/src/studies/<work>/<slug>.json`, validated by the closed
`concept-study-v1.schema.json`. Reader-visible fields contain message keys, resolved from
`apps/dotln/public/i18n/studyAifg/en.json`, `studyRxjs/en.json`, `studyEip/en.json`,
`studyPoeaa/en.json`, `studyGeb/en.json` or `studyTt/en.json`. The corresponding work loads on
demand together with the shared `studyCommon` catalog.
IDs, source URLs, module paths, dates and simulation parameters retain their machine meaning. It carries the authored state, the intuition with a situation it
serves, the example with its parameters, the mechanism's steps, ordinary pseudocode, an optional
RxJS reading and executable module, the visual, implementations, references, limits and nearby
concepts. A stream study's `pseudocode.executable` is `{ kind: 'rxjs', module }`, its RxJS reading
resolves to the pipeline that module runs, and its visual is the `marbles` family over the same module. A
messaging study's visual is the `flow` family; when its example runs, its `pseudocode.executable`
is `{ kind: 'rxjs', module }` as well, and the flow is drawn from that same module. An enterprise pattern with a mechanism to run draws the `states` family: its `pseudocode.executable`
is `{ kind: 'typescript', module }`, naming the same model entry the drawing reads. A pattern that
is a structural choice with nothing to run carries `executable: null` and `visual: null`, with its
reason in the batch's decisions. A change to the record's shape after
it has shipped is a new schema version, never an edit of `concept-study-v0`.

A representation an idea does not need is null or an empty list, never filled. The mechanism's
steps and the blocks of the ordinary pseudocode separated by a blank line match one to one, so the
page shows each step beside its own lines. Prose reads the selected moment through `{name}`
placeholders in the example's description, the text equivalent, the mechanism's steps and the
limits, so a number a model computes never lives in prose.

`MessageCatalog` loads only the requested language scopes; `ToolsFacade` waits for
both code and messages, exposes a failed load for retry, and ignores superseded
responses. Changing language reloads presentation for the same reading.
The drawing and explanation templates retain `translate="no"` on resolved content
to prevent a browser from translating it again. This is not an authored-text
exemption: record keys, model message consumers and the rendered model corpus are
checked upstream. New machine symbols or paths displayed directly use a house
message template too.
Each work's records load as one lazy chunk, `studies/<work>.ts`, beside the tool data and apart
from it, so a regenerated join never touches a study. A new work's chunk also needs an entry in
`studyChunks` in `catalog-loader.ts`.

### The models

For Gödel, Escher, Bach and Team Topologies, `studies/relations.ts` builds a map from named nodes,
directed relationships and an ordered list of steps. A drawn study supplies that data in one
module under `studies/geb/` or `studies/tt/`. Chunking, Gödel numbering, the toy decision procedure
and the Conway mapping each run a language-free simulation. Their model entries pass the run's
results to `relationsModel`. A missing endpoint, focus or named moment fails when the model builds.

A model module, `libs/features/tools/src/lib/studies/<subject>/<slug>.model.ts` with a spec beside
it, exports `model(parameters, translate)`: a pure composition of the simulation and its presentation
(`StudyModel` in `studies/study-model.ts`). Movement `.simulation.ts` files own
the mechanism, `.presentation.ts` files describe frames and explanations, and the
entry module composes them. A run retains the step calculations and next states
that its presentation needs, so frame labels, worked arithmetic and comparisons
read the same results that advanced the simulation. Existing state-only helpers
can project those samples for callers that need only a trajectory.

A presentation describes its example once, with named interfaces for the run and
the frame values its prose needs. A function takes that description, a frame, a
translator or a selection, rather than repeating a list of scalar arguments;
four parameters is the reading rule, not a lint target. Keep each function whole
around one job. `studies/number-format.ts` supplies the shared formatter, whose
options preserve the study's authored precision and negative-zero convention.
The presentations of both movement batches and the enterprise batch follow
this shape. In both movement batches all model messages nest under a study
and a part, such as `studyAifg.seek.model.worked`. Their placeholders name
what they hold, such as `speed` or `clearance`, and never use numbered
`valueN` placeholders.

A standards pass reads hand-written presentations study by study
where planning finds measured residue. When a family builder such as
`marbleModel` or `flowModel` takes a batch as data, read the shared builder
for that residue. The batch needs no pass of its own.

The translator is a presentation dependency; changing language never changes
physics or executable stream values. The result contains the frames the drawing reads, a timeline, the
named moments, the legend and caption, and, where they help, each moment's note, the worked
arithmetic of that moment, a comparison that makes a failure visible and the inputs a reader may
change. `studies/study-models.ts` lists the modules by the path the record names, and each loads
with the study that reads it. Where the scene engine has the behaviour, the model calls the
engine's pure function, so the study explains what actually runs; the drawing stays the study's
own, a few bodies and not the twenty-unit scene. Arrive keeps a study-local step because its
worked numbers are pinned. `studies/drawing.ts` holds what the models share about laying a drawing
out: the width it is drawn at, the box round a run's frames and the rule that drops a name which
would collide with one already placed.

A stream study's module, `libs/features/tools/src/lib/studies/rxjs/<slug>.ts` with a spec beside
it, exports `example`, a `MarbleExample`: its input streams, the inner streams an operator opens,
the outputs and their subscriptions as marble strings in the TestScheduler's syntax, the operator's
line, the named moments and the notes, and `run`, the pipeline over those streams. Its `model`
builds the drawing from that same example through `marbleModel` in `studies/rxjs/marbles.ts`, which
parses the strings with the TestScheduler's own parser in run mode, so a frame in the drawing is a
frame in the test. Display labels, value descriptions and errors use message keys separately from
the raw stream payloads. The spec calls `expectMarbleExample` from `marble-testing.ts`, which runs the
pipeline under the TestScheduler, asserts every output's marbles, every inner stream's subscription
marbles (an inner stream must declare them, since they place it in the drawing) and every input's
declared ones, then holds the drawing to the run: what the model draws as delivered on each output
is what the output delivered, frame for frame, and a cold input the example does not place was first
subscribed at frame 0, where the model draws it.

The helper's options name a custom `translate` function and a `descriptions` mode. The default
`payload` mode also checks that each description names its raw value, including when a spec uses
a fixture translator. A spec whose displayed words intentionally differ chooses `authored` and
asserts that wording separately; scheduler and rendered-delivery checks still run. Translator
identity never selects which assertions run.

The model names where each output value comes
from, for the courier that rides down while playing: the example's `origins` where it names one (a
stream id, or null for a value a scheduler held back), else the inner stream, then the input, that
emits at that frame, else the one that errors or completes there. Origin references retain
stable stream IDs through the drawing; labels may translate to the same visible text. The
builder rejects duplicate IDs across input, inner and output lanes.

A messaging study's module, `libs/features/tools/src/lib/studies/eip/<slug>.ts` with a spec beside
it, exports `model` built by one of the two builders in `studies/flow.ts`. `flowModel` reads a flow
written step by step: its nodes, each an endpoint or a channel drawn as a place of its own and each
standing in a column by its stage; the links messages travel along; the messages by id; and each
step's moves, the states that change and what each node holds, which carry forward until a later
step changes them. `flowFromMarbles` reads a `MarbleExample` that runs and routes each line's
delivered emissions onto a link, one link for the line or one for each letter, so each frame of the
diagram is a step of the flow and the flow, the marble drawing and the spec read the same strings;
the model carries that diagram, with its own legend and caption, for the reader to switch to. Each
step offers `{step}`, `{moves}`, `{states}` and `{held}` to the prose, with the parameters and,
over marbles, `{frame}`, `{now}` and `{delivered}`. Both builders refuse a flow that names a node,
link, message, moment or step it does not have, and `flowFromMarbles` one that routes a line the
example does not run, so the spec fails at once. A variant of an example that changes what is
delivered gives its flow the holdings that variant delivers. The spec loads its record
through `loadModelStudy(id, 'flow')` in the tools test kit, checks that the record names its module
and asserts each claim the prose makes; one whose example runs also calls `expectMarbleExample`.

An enterprise pattern's module, `libs/features/tools/src/lib/studies/poeaa/<slug>.model.ts` with a
spec beside it, composes `<slug>.simulation.ts`, a small pure or in-memory model of the mechanism (a
unit of work over an in-memory store, an identity map, a lock table) that knows no language, with
`<slug>.presentation.ts`, which reads the simulation's run into a `states` drawing through
`statesModel` in `studies/states.ts`. The presentation names the states, the objects and the
transitions, and gives one language-free snapshot per moment: where each object stands, or null
where the example does not track it, and the transition it took only where its states cannot tell
it, where two transitions join the same two states or an object takes a transition back into the
state it was in. The builder derives each step's moves from the snapshot before it, gives a move the
one transition that joins its two states, supplies `{step}`, `{moves}` and `{placements}` to the
prose, and refuses a state, object or transition the example does not have and a move two
transitions could have taken, so the drawing and the spec read the same run. The spec loads its
record through `loadModelStudy(id, 'states')`, the tools test kit's one loader for a study whose
drawing a model draws, and drives the mechanism through the study's example; it reads the model's
frames, never the register drawing, whose own spec judges the geometry.

A presentation reads as the example the next batch copies. A display name or a token letter comes
from a table keyed by the study's id union and checked with `satisfies Record<CompositionId, string>`,
as `names` and `tokens` in `unit-of-work.presentation.ts`; a choice by an operation's kind is a
table of one function per kind through `matchKind` in `studies/match-kind.ts`, and a choice by a
state is a `Record` of one function per state, so the compiler requires an entry for every id and
kind and no `default` branch waits for one that cannot occur. Lists join through `listOf` in
`studies/states.ts`, the builder drops a null placement or note, and an on/off input is a boolean
read by `booleanParameter` in `studies/parameters.ts`. A comparison's runs travel in the run
description the entry module builds, and its chart names its x values for what they hold: `steps`
for the steps of a run, `counts` for a count, and `seconds`, the default `TimelineModel`, for a
movement example's clock; `xValuesOf` reads them whatever their name, and a chart or comparison
over one axis is never taken for one over another.

`study-model.ts` discriminates a model by its family, `motion` with a chart beside it, `marbles`,
`flow` with its marble diagram beside it when its example runs, `states` or `relations`, and the mapper,
playback and the study composite read the moments every family shares through `ticksOf`.

A model that throws, or a record naming a model the list lacks, fails that study alone: the reading
stays open and offers the study again, from the record's own inputs.

### The families

A visual family, under `libs/features/tools/src/lib/composites/study-visuals/<family>/`, is one
composite that takes a declarative model and a step index and draws an SVG with a text equivalent.
The relations builder lays out labeled nodes and routes directed links in `studies/relations-layout.ts`.
The other families derive geometry in drawing modules with their own specs. The `states`
register's is `states/states-register.ts`, beside the family's measures in `states-drawing.ts`, and
the `flow` and `states` families wrap and place their words through the shared `drawn-text.ts`. `motion` draws the
positions of bodies, with their vectors, zones, links and marks, over frames in one or two
dimensions. Its names are placed independently of the physical points: `motion/motion-labels.ts`
keeps each above its anchor when there is room, then uses the nearest clear row or horizontal gap,
with a thin guide ending at the near edge of the name. It reserves space for the font size in use,
including the larger narrow-screen font; all guides render before all names, and names render above vectors with a surface-coloured
outline. The corpus check retains every
supplied name on every default frame, and browser regressions measure real glyphs at narrow and
operator-sized viewports. The [placement decision and corpus comparison](../../dotln/evidence/WO-028/decisions.md#wo-028-d026)
record the evidence behind this behavior. `timeline` draws series over time with the moment marked, or a still chart when it has
no step. `marbles` draws a marble diagram: the input streams and the streams the operator opens
above the operator's band, the outputs below it, time in frames left to right with every frame
numbered, the stepped frame as a dotted line down every lane with its emissions ringed, a stream
opened later than frame 0 dotted before its opening, and a cut-off lane ending in a small hollow
ring where the operator stopped listening, with nothing it would have delivered afterwards drawn.
Every frame is a step, the slider names the frame out of the last, and Play lingers 1.2 seconds on
each while the line of the frame glides to the next. A marble example opens on its last frame, the
whole run; its output lanes show only what has been emitted by the selected frame, so stepping
back, or pressing Play, which runs from the first frame when the last is selected, watches the
outputs arrive: an emission the frame reaches pops and a soft disc swells out of it, and an output
value rides down from the emission it comes from, through the operator's band, and pops as it
lands. Under a reduced-motion preference nothing glides or animates. `flow` draws a messaging
example. On a wide screen its stages stand in columns, left to right; below 600 pixels they run top
to bottom, a row each, laid out for a phone's width. Endpoints are boxes and channels are pipes whose
round ends keep their size; each box holds its name, its state in short prose and the messages it
holds, outlined, and the pattern's own node has a dark outline and a bold name. A message moving at
the selected step is a green token with its letter, resting a little past the middle of its line,
and the nodes it leaves or reaches are outlined in green; messages that cannot sit apart on one line
share one capsule naming them all, and a line that skips a stage runs round the boxes through a
gutter. A node keeps room for the longest state it ever has, so the drawing keeps one shape from
step to step, and a name too wide for its box is scaled to fit. A message moving at the selected
step glides in from its sender; under a reduced-motion preference it is simply there. The slider
names the step out of the last. The design records are in the launchpad repository
`dylanwoodconsulting/DotLn-Enterprise-Starter`, under
[`docs/evidence/WO-022/design/`](https://github.com/dylanwoodconsulting/DotLn-Enterprise-Starter/tree/a33191ae54f68ea9d0051f2dc9f54ccd1a1069fa/docs/evidence/WO-022/design).
A flow whose example runs offers a switch between Flow and Marbles, the marble
diagram of the same run at the same step, which then shows its own legend and caption. `scrubber`
and `inputs` are the controls they share. `states` draws a register: the example's states across as
columns and its objects down as rows, each tracked object's token in the column of its state, with
the row's name and a few words on what the object holds at its left. A token that moves at the
selected step is green and glides in from the column it left, with an arrow from that column and
the operation that moved it above the arrow; the column it enters is tinted, and an object that
leaves the example leaves a dashed ring. Below 600 pixels the same register is drawn at a phone's
width, so names, notes and operations keep their size; a state's name is drawn at the largest size
at which its widest line fits its column, but never below two thirds of the stylesheet's size: a
word that would need less breaks across lines with a hyphen, the longer part first, and its lines
are drawn at the size at which they then fit. The
[heading decision](../../dotln/evidence/WO-039/decisions.md#wo-039-d011) records the measurements
at 360 pixels and the alternatives. The family's first pair of
rendered comparisons, this register
against a state machine of the same model, waits for a dedicated A/B testing pass; until that pass
decides, the register is the family's drawing.

`relations` draws a stack of descriptive levels or a graph in columns. The stack reads from
the bottom up, with a return arrow outside it for a loop. Two columns can place teams alongside
the system boundaries they shape. Chunking uses three columns. The five events feed peer groups
in the middle column, and every group contributes to the same summary. Stepping highlights one node or one directed relationship. The
sentence below the controls names it and explains what happens there. A reader can jump to a
named moment or return to the start at the last step.

The worked example and the directions for reading the arrows appear before the map. The selected
shortcut names its current step. After the map, the separate DotLn analogy explains how the idea
applies to a public feature or record and where the comparison ends.

An example can introduce a short visible sample before the map. Its author identifies the source,
prints the sample itself, explains how to read it and poses a question whose answer the reader can
reveal. The Levels of description study starts with observed test output. The Strange loop study
uses two original cards before it links to the museum’s image of the lithograph.

Nothing runs by itself. A reader moves through the example by the slider, Step back, Step forward
and the named moments, or presses Play, which runs from the selected moment at the example's own
pace and stops on any hand step, on leaving the reading and at the end. A reader who asks for
reduced motion is not offered Play, and asking while the example runs stops it. The moment's short
sentence stays on screen; its full text is the drawing's accessible name and sits behind Show the
numbers (Show the emissions on a marble study, Show the messages on a flow, Show the states on a
states study). A slider under Try another value reruns the whole
model with one input changed, and Back to the example restores it. A movement study opens on the
moment its author chose as the most telling, and its switch's two views are always Movement and
Chart, with the chart's own title above it. How to read keys the selected view: the movement
legend explains bodies and vectors, and the chart legend names each time series alongside
its tone and axis labels. A marble study opens on its last frame and has no
switch; a messaging study opens at its start, before anything moves, so a reader steps through the
flow in order, and its switch, when its example runs, is Flow and Marbles. A states study opens
where its author chose, usually at the start, and has no switch.

### The composite

`composites/study/study.ts` shows the study in the order the operator chose: the authored mark, the
idea and the situation, the drawing with its controls, then the explanations in native disclosures,
with the mechanism, the RxJS reading, the limits and then the implementations with the references,
then the nearby concepts and a link to the work's next study. Everything a reader may want only
sometimes is one click away: the full example for the earlier families, the moment's numbers, the inputs and how to read
the drawing. `ToolsFacade` derives one `StudyView` from the record and the model through `mapStudy`,
and `ReadingView` carries it; the facade is the single source of the main disclosures' open state,
bound onto the disclosures, so switching between the drawing and the chart keeps them, and every
reader intent reaches it as one `StudyIntent`. A TypeScript study exposes its executable model and
spec paths inside Follow the mechanism; illustrative models make no executable claim. The study
owns its focus, and element ids carry a
per-instance suffix.

Explanations use native disclosure semantics and Angular `@defer` on first expansion, so a section
never opened creates no view and downloads no code. A loaded explanation is kept when it is
collapsed. Loading and failure text accompany delayed imports. Implementations are introduced on
their own terms, references are links with the claim each supports, and the RxJS reading says from
the record whether it is illustrative or executable.

### The check and the coverage

`npm run studies:check`, `tools/scripts/catalog/check-studies.mjs`, runs inside `check:fixtures`. It
validates every shipped record against v1, checks that every message exists, resolves
the English prose for semantic checks, resolves its id, work and nearby ids against the catalog,
checks that a model or executable module exists with a spec beside it, matches the mechanism's steps
to the pseudocode's blocks, refuses a draft and a record with fewer than two different reviewers, and
compares `studies-summary.json` with the records. `--write-summary` rewrites the summary, a stale
one fails, and a work's chunk must import and export each of its records. A record the schema refuses
is reported and stops the check before anything counts it, so nothing is written from it; a file
named on the command line that does not parse is reported the same way. For an executable RxJS
reading the check requires the record's `pseudocode.rxjs` to be in the module it names, whitespace,
trailing commas and comments aside (a comment cannot stand in for the code on either side), the
spec beside that module to call `expectMarbleExample`, and a `marbles` drawing, or a `flow` drawn
over that example, to read that same module. A `states` drawing of a study whose model runs reads
that model's module as well. In the RxJS and messaging works a reading either runs or begins with
`// Illustrative:` and its reason; in the enterprise application work, whose models run as
TypeScript, an RxJS reading a study gives always begins with it.
`npm run studies:report`
prints each work's studied, checked and total rows, and `npm run studies:links` opens every cited
address once; it reaches the network, so a batch runs it by hand and records the result, and no
gate does.

| Work                                            | Studied | The batch                                                                                                                                                                                                                                                    |
| ----------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| AI for Games                                    | forty   | the first movement batch (WO-020) and the next twenty Movement concepts (WO-028), drawn by `motion` and `timeline`                                                                                                                                           |
| RxJS                                            | twenty  | the operators and subjects the app runs on, each with an executable marble example drawn by `marbles`                                                                                                                                                        |
| Enterprise Integration Patterns                 | twenty  | the messaging patterns of agents handing records through channels, each a `flow` that steps its messages, the stream patterns drawn from an executable marble example                                                                                        |
| Patterns of Enterprise Application Architecture | twenty  | the patterns behind the app's own data and state layers: sixteen drawn as a `states` register of one example set in the app, four structural choices described without a drawing, each naming first the app's own file where the pattern or its cousin lives |
| Gödel, Escher, Bach                             | ten     | descriptive levels, formal systems and self-reference, with executable examples of grouping events, deciding reachability and encoding symbols                                                                                                               |
| Team Topologies                                 | ten     | team interactions and system boundaries, with a graph mapping that shows how a communication link can be reflected in a system                                                                                                                               |

### Writing a batch

A batch is authored by a fan-out: authors with two concepts each, a factual critic who opens every
reference and implementation and checks each supports its claim, and a reading critic who reads as
the operator would. Each author receives the current record contract, its catalog rows, a decided study as
a worked example, and the house rules. The critics judge those rules independently:
all visible study text uses messages, mechanisms are separate from presentation,
and useful shared helpers keep code readable and efficient. A reused example grants
no exemption. The gate rejects untranslated presentation fields, missing study keys
and model functions above 80 nonblank, noncomment lines; the complete model suite
also tests translation coverage and numeric behavior. These are guardrails, not
a target for artificial function splitting; a rewrite continues the same author. A stream batch's authors
deliver an executable module and its spec beside each record, and the factual critic runs each spec
and records the result beside its findings. A batch whose examples come from the platform or from
this app states each as an analogy and names the public record it reads, and its factual critic
checks that every analogy is marked as one and that no study claims the platform implements the
pattern that way. A batch whose studies say where the app embodies a pattern names that file,
pinned to a commit, as the first implementation and marks the sentence as its author's reading of
the code; its factual critic confirms that each file exists at the integrated base and that the
reading is accurate and reads as the author's, never as a claim the pattern was designed in. The batch's decisions dispose of every critic finding,
then the records are set to `checked` with the reviewers named. Link rot after a batch merges is a
content defect the next batch's link check reports.

## Evidence

Unit and tooling checks cover all rows and source-join safeguards, summary
counts, exact relation targets, schema refusal, retries, persistence, search,
paging, recent readings, the study check's rules and every model's claims, across
each input's range. Browser tests
exercise the objective reading session, shared links and Back, keyboard/touch controls, loading
boundaries, disclosure rendering, reduced motion, the board's serious/critical axe threshold
and overflow at 360, 768 and 1440 pixels. Review actual screenshots before
accepting new visual baselines.

The feature's Nx name is `tools`; shared data lives under `catalog` and
workspace scripts under `workspace-tools`. Run [the checks](../README.md#checks)
after changing any of them.

See [the catalog rules](../../ai-reference/catalog-rules.md), and
[the mapping method](concept-mapping.md) for applying a concept in several contexts
without exhausting it in its first analogy.
