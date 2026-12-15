# WO-049 FINAL-001: a figure to beat

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.347","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

The reviewer was Claude Code 2.1.347, the version this session's hook observed, running Claude Fable 5.2 (`claude-fable-5-2`). The effort was `max`, read back from `CLAUDE_EFFORT`; that is the selected effort, not the effective one. The order recommends `xhigh` for the reviewer and the operator selected `max` for this session. No subagent was launched: 0 of 40 worker uses.

**Process cost:** entry 108091 tokens; handoff 136251029 tokens; source claude-transcript-message-usage

The cost line is scoped to this dispatch. The entry reading has cutoff 2026-12-14T22:53:28Z and the handoff reading 2026-12-15T00:38:29Z, taken before this report's last edits, so those edits, the document gate and the publication steps after it are not in the figure. Cached input accounts for 133,668,317 tokens of the handoff total, 98 percent, and output for 540,575. No money counter was available. The dispatch stood at 1 h 45 min of its 8 h 0 min bound at the handoff reading, with no complete launchpad run used of three.

**Verdict:** pass. All twelve criteria are met, none waived and none recorded defective. The review performed the order's session itself at the operator's two sizes, repaired one defect in the target and boards four follow-ups of its own.

The repair: with keyboard focus on the playhead, the focus ring ran through the tops of the end label's letters at every size, the operator's two included, and one committed baseline held it. The ring now frames the whole rail, a browser case at five sizes fails without that, and two course baselines follow it ([D020](../../evidence/WO-049/decisions.md#wo-049-d020)). Verification had read both sizes and reported nothing overlapped, so this is an escape.

One thing to look at before merging: when a drag crosses from a figure to none, the board gains a line of failed starts and the field under it is redrawn 8 to 10 px shorter, so the whole field shifts by a few pixels. I judge it no failing issue at the operator's sizes and board it ([D022](../../evidence/WO-049/decisions.md#wo-049-d022)); the operator can overrule that.

**Subject:** DotLn-Angular commit `e53eebb5309a10a738079c5178d81daf0269d191`, tree `e09475168b3cad7e4fbd120f97e9ce982229412b`, five commits over `main` at `220a2487acb6271741aee7bc47a426885d3bb6de`, and the order's launchpad records on `wo-049`. [VER-001](../../verifications/WO-049/VER-001.md) verified tree `b0db18397e213377c928d39121da9264101ff111`, which the draft pull request's head carries. The reviewed tree differs from it in six files, all the review's own: the transport's stylesheet, one browser spec, two baselines and two files where a comment moved (56 lines added, 3 removed).

## What the review did

- **Read.** [The order](../../work-orders/WO-049-scene-a-figure-to-beat.md), VER-001 and its record, the executor's [handoff](../../evidence/WO-049/handoff.md), [evidence](../../evidence/WO-049/README.md), [walkthrough](../../evidence/WO-049/walkthrough.md), [timing record](../../evidence/WO-049/perf.md) and [design comparisons](../../evidence/WO-049/design/comparisons.md), decisions D001 to D019, `controls.json`, the planning receipt's findings on this order, both workstreams' rules, the operator record, the repository profile and the publication contract. In the target I read the whole change against its base: the engine's three modules and their specs, the ladder file, its schema and its checker, the course store and the persisted-state option, the course page with its facade, ledger, mapper, five composites, layout, runners and worker, the paths painter, the test kits, the browser specs, the messages and the documents.
- **Integrated.** `node scripts/worktree.mjs integrate WO-049` took in nothing: neither worktree is behind its `main`.
- **Used it.** I built the target for production (`npx nx build dotln --configuration=production --skip-nx-cache`), served its output on a loopback port from a small server in session scratch and drove it in a Chromium launched by the project's own Playwright. No desktop control and no browser of the operator's was used. The next section describes the session.
- **Probed it.** Beyond the order's steps I planted malformed, unknown-version and forged stored values, opened a second tab, tried fourteen addresses, walked the history, turned motion off, clicked down the ladder faster than it answers, held a key for a hundred repeats, failed the worker four ways, chose another start with the playhead past its end, and pressed a knob while the attempt played.
- **Repaired one thing and tidied two comments** in the target ([D020](../../evidence/WO-049/decisions.md#wo-049-d020), [D021](../../evidence/WO-049/decisions.md#wo-049-d021)).
- **Ran the gate.** `node scripts/target-gate.mjs WO-049 --review` passed install, lint, type check, unit tests, format, build, browser tests and visual tests at the subject tree in 0 h 14 min of command time, with no tracked-byte change (`target-gate:b43debf2-bda0-4b98-aa65-7df1ceca7eed`, recorded 2026-12-15T00:16:23Z). The browser and visual suites ran in full; the unit and lint commands replayed the task cache for projects the review's edits do not reach.
- **Read the draft pull request** and recorded it in [preview-pr.json](../../evidence/WO-049/preview-pr.json).
- **Read the executor's nine review reports**, which verification had read at their findings only, and judged the planning receipt's three known issues ([D025](../../evidence/WO-049/decisions.md#wo-049-d025)).
- **Recorded the follow-ups.** Nine rows of the register belong to this order, and each now has its reason and the condition that reopens it.
- **Judged the standing documents** the order changed and brought three of them to the reviewed state.
- **Committed the reviewed tree** in the target as five commits: the engine with the ladder file its specs read, the course store, the scene feature, the browser tests and the documents.

## The session (WS-001 rule 24)

The session ran on 2026-12-14, in normal motion. Steps 1 to 4 ran at 2080 by 1460 and at 3840 by 1620 between 23:14 and 23:18 UTC on the verified tree's build (`main-JXJ75PCN.js`), and again at both sizes between 23:47 and 23:49 on the reviewed tree's build (`main-OB4RF222.js`), with the same figures. Steps 5 to 10 ran at 2080 by 1460 between 23:24 and 23:27 on the verified tree's build. No run raised a page error, a console error or warning, or a failed request, and the page never scrolled sideways. Logs and captures are under [walkthrough/fin-001/](../../evidence/WO-049/README.md#final-review--14-december-2026).

1. **The root.** `/` went to `/scene` and Open ground played once, from tick 2 to tick 669, 11.15 s. The board read **12.89**: Seconds 11.49, Touches 1.4, Down 0 at 5 each, over 5 of 5 starts, with the five starts at 12.15, 9.97, 14.72, 12.55 and 15.07. The marks stood at 12.89, 8.20 and 7.60. The browser listed six workers, each `worker-L6GLRRI6.js`.
2. **The drag.** With the pointer down on Separation weight I moved it through fourteen stops. Before release the board read 14.00 at 0.95 and 25.80 at 0.85, and from 0.80 down it read No figure and named what each start's runners were doing. The canvas changed at every stop. The curve under the knob held seventeen samples and read Lowest 9.07 at 3.15, Gaps 3. From an input to the next change of the figure took a median 34 ms.
3. **The playhead held.** At tick 240 I turned the same knob through eight values. The board read 12.89, 10.42, 9.60, 10.21, 9.54, 9.37, 10.64 and 9.07, the field redrew each time and the tick did not move. Releasing at 3.15 made 9.07 the best and lit the first mark.
4. **A best raced.** Twelve steps of the arrow key, each a commit, ended on a best of **8.31** at 2.9. With Race best on, the ghost ran beside the deck's own attempt, and switching it off and on at a held tick changed the canvas each way.
5. **The door.** The house read 16.64 with marks at 16.64, 10.30 and 9.20, and the hand offered seven tools. Path smoothing, added from the hand, gave 13.41, the best and the first mark. Removing it gave 16.64, 3.23 over the best. Undo brought the card and 13.41 back, with redo offered.
6. **Two needles.** The page said No figure and No house figure, and each start read 20 blocked. With A\* taken out the figure was 41.01 and the first mark lit. With A\* back and a column added it was 40.03, under the second mark's 40.20. Seek added at once cost **109.62**. Walking its start by half seconds gave 122.84, 125.23, 116.29, 112.44, 76.33, 69.91, 46.27, 39.81, 37.91, 36.84, **36.76** at 5.5 s, then 38.09, 39.63, 37.16, 38.68 and **37.80** at 8 s. The curve under that start read 109.62 at 0, 69.91 at 3, its lowest sample 39.63 at 6.5, and 40.03 from 19 s on, with no gap.
7. **Under fire.** The house read 40.68: Seconds 11.28, Touches 0.4, Down 5.8 at 5 each. Shots, damage numbers and falls showed on the field, the runners' list gave each runner's health and hits, and nine of twelve were down on the first start. A wedge at its defaults read 68.74 and a line 78.78. The curve under the line's anchor speed had five gaps and its lowest sample at the top of the range, 25.34 at 5, with two down. I left the course at a best of 24.31, with two marks.
8. **Reload.** The ladder first showed the four bests as figures to confirm, 8.31, 13.41, 36.76 and 24.31, and then the same ladder and board as before.
9. **Roll.** Roll opened `/scene?roll=1418412123` with a house figure of 22.43. Roll again opened seed 162292865 at 19.59. I tuned it to a best of 13.31, which the ladder called all earned, and a reload kept its deck, figure and best. The first address, opened afresh, gave the same canvas, the same house figure and the same five start figures.
10. **Free play.** The link opened the shelf with The Twenty, Numbers, Gauntlet and Camp. The Twenty stood with twenty units, thirty-seven tools and twelve instruments, and Flocking, applied, set them moving. Numbers, Gauntlet and Camp each played. The Scene link came back to Under fire with the ladder as I left it.

**In my own words, from the page alone.** The first figure I beat was Open ground's 12.89, by turning Separation weight up from 1 to 3.15 for 9.07, and then down a little to 2.9 for 8.31. The curve told me where to look: it fell from the left, had three holes where the group never finished, and bottomed near 3. On Two needles the curve under Seek's start showed a cliff I would not have guessed: started at once it more than doubles the cost, and the cost falls off steeply between three and six seconds. The curve's seventeen samples put the low at 6.5 s, and walking by hand found 36.76 at 5.5 s, a value between two samples. I earned the first mark on Open ground and The door, the first and second on Two needles and Under fire, and the one mark a rolled course has. The browser listed six workers throughout. When the session ended I still wanted three things. Open ground's second mark is 8.20 and I stood at 8.31 with three of its four cards untouched. Two needles' third mark, 26.30, is ten under anything I found, which says a different set-up and not a better knob. And the executor's walkthrough reports Under fire at 12.92 with a line I had tried only at its defaults, so I know that mark is there to be found.

## Look and play (rules 28 and 29)

The page reads as one designed thing at both of the operator's sizes: the figure large over the field, its parts and the five starts beside it, the deck in a column on the right, the clock under the field. The knob does not feel dead: with the pointer down the figure moved in a median 34 ms and the paths with it. The field never stood still while a knob turned, held tick or not, and the deck never pushed the field out of view. A hundred key repeats in a fifth of a second came to rest in 636 ms on the last value, with no stale figure shown on the way.

Two things at the operator's sizes were not right.

- **The playhead's focus ring crossed its end label.** With keyboard focus on the playhead the ring's lower edge lay 5 px inside the label's box, across the tops of `End 11.15 s · tick 669`, at every size. This is a UI issue at 2080 by 1460 and 3840 by 1620, which criterion 1 names. I repaired it as the review's one bounded edit: the ring is drawn round the rail, and the narrow layout's rows stand 3 px further apart so the ring clears the buttons below. `ring-before-2080-enlarged.png` and `ring-after-2080.png` under `walkthrough/fin-001/` show it.
- **The field shifts at the edge of a figure.** The board grows 9 to 10 px when its line of failed starts appears, and the canvas gives that up: at 2080 by 1460 it goes from 929 to 921 px tall with its top edge 8 px lower, and at 3840 by 1620 from 1055 to 1045. Nothing clips, overlaps or leaves the view. It happens once per crossing, at the moment the paths themselves are redrawn. WO-047 boarded a loss of field height to its open disclosures as no failing issue, and this is smaller. I board it in the same way, and say so here so that the operator can overrule it.

Two observations are not findings. At 3840 by 1620 the field keeps its proportion and about a quarter of the canvas's width stands empty on either side; VER-001 records that the operator saw this in the first design round. And one start at one tick is not the same picture to the pixel by every route: after a play the last points of each runner's motion trail are still drawn (18 pixels at 2080 by 1460), and after a change of start the target's ring is stroked twice until the tick moves (95 pixels). Both are the released renderer's motion marks, neither shows at reading size, and a repeated route gives the same pixels.

## Criteria

| Criterion | Judgment | Basis |
| --- | --- | --- |
| 1. Use | met | The session above, every step completed, with the statement in my words. VER-001 carries the dated walkthrough at five sizes and the verifier's statement. The one UI issue at the operator's sizes is repaired and held by a case. |
| 2. What was there before plays as it did | met | At the reviewed tree the engine differs from the base by the three modules, their specs and its export list alone, with no export removed and no untracked file; the fixtures differ by the two new files; the twelve earlier scene baselines keep their bytes; the three protected browser specs are unchanged. In my session The Twenty stood with twenty units, the three demos played and `?tool=aifg-a:145` chose Flocking. The gate's unit, browser and visual commands passed. |
| 3. An attempt and its figure | met | The gate's unit tests, with `attempt.spec.ts` and `course.spec.ts`. On the page the parts add up to the figure (11.49 + 1.4 = 12.89 on Open ground; 11.28 + 0.4 + 5.8 × 5 = 40.68 on Under fire), a blocked start has no figure and names its runners, and one seed and set-up gave one result on every visit. |
| 4. The ladder's courses hold what they promise | met | The gate's unit tests, lint's fixture check and tooling tests. On the page each course's house figure is the file's (12.89, 16.64, 16.45, 21.00, none, 40.68), Two needles' house is blocked on every start, Seek at once costs 2.9 times Seek at 8 s, and Under fire's house loses 5.8 of twelve. |
| 5. The deck answers a knob while it is dragged | met | The gate's unit and browser tests. In my session the figure, parts, starts, paths and curve followed the drag before release, and six workers answered. With the worker's script blocked, answering 404 or throwing, and with its constructor throwing, the page showed 12.89 and its paths and a knob still answered. The four `grep` and `git` rows print nothing. |
| 6. The set-up is edited in place, and the page's code names no tool | met | The gate's unit, tooling and browser tests, the seventh-course case among them. In my session a card was added, removed and restored by undo, and a drag was one entry. The `grep` for tool ids and course names over the ten paths prints nothing. |
| 7. Time, the paths and the ghost | met | The gate's unit and browser tests. In my session the playhead held its tick through eight settings, whole paths stayed drawn at every tick, the ghost was the best's and Race best hid it, and under reduced motion nothing played until Play. A probe on the reviewed tree chose the second start with the playhead at tick 669: the field showed that start's last frame, the end mark moved to tick 598 and the playhead's tick stayed. A knob pressed while the attempt played stopped the play at tick 43 and left it there through the release. |
| 8. Bests, marks and addresses | met | The gate's unit and browser tests. In my session a best became the best only on release, a reload showed bests as figures to confirm before lighting marks, and `/` reopened the course last open. Planted unknown-version, malformed and forged values were left unread or judged again as the criterion says, and nothing threw. |
| 9. Courses rolled from a seed | met | The gate's unit and browser tests. Two rolls gave two grounds, and the first address opened afresh gave the same canvas, house figure and start figures. `?roll=-3` opened its own course, and a seed that is no whole number opened the first course with a notice. |
| 10. The page holds at every size and by keyboard | met | The gate's browser and visual tests, with the five course baselines, two of them regenerated for D020. I measured the field, the figure and the focused card inside the viewport at 2080 by 1460 and 3840 by 1620 at every stop, did the session's commits by arrow key, and read all five images. The evidence README lists each image with what it shows. |
| 11. The design rounds | met | `design/comparisons.md` records four pairs with captures at 2080 by 1460, 360 and 3840. D005, D009 and D010 keep the operator's three picks and D013 the fourth pair, open at handoff, with when it was presented. The four removed layouts' files and names print nothing. |
| 12. The gates | met | The review gate's row passes all eight declared commands with no tracked-byte change (`target-gate:b43debf2-bda0-4b98-aa65-7df1ceca7eed`). `package.json` and its lockfile are unchanged, so the `dependencies` keys are the base's. The document gate passed after the last document edit. D016 records the Preflight line before the first full gate. `controls.json` holds both arms of 29 controls for criteria 2 to 10, with criterion 11's removals and criterion 12's planted dependency beside them. |

## Findings

Five findings, none blocking.

- **F1, follow-up, escape. Repaired in review.** The playhead's focus ring ran through its end label at every size. It was in the verified tree and inside what verification was asked to read: the operator's two sizes, and criterion 10's keyboard rows. [D020](../../evidence/WO-049/decisions.md#wo-049-d020).
- **F2, follow-up, escape.** The field is redrawn about one percent smaller while the board shows its line of failed starts. It was in the verified tree, and verification's session crossed that edge in its second step. [D022](../../evidence/WO-049/decisions.md#wo-049-d022).
- **F3, follow-up, new-scope.** A stored value the page cannot read is never replaced, and the page offers no way to start over. Criterion 8 asks only that it be left unread, which holds, and VER-001 named planted stored values as unread. [D023](../../evidence/WO-049/decisions.md#wo-049-d023).
- **F4, follow-up, new-scope.** Five small departures from the repository's standards in files the change adds or touches, for the next coding-standards pass. Maintainability alone is a follow-up. [D024](../../evidence/WO-049/decisions.md#wo-049-d024).
- **F5, follow-up, new-scope.** The target gate has no time ceiling, and the plain selection the executor recorded ran past the planning receipt's condition. The order asks for none; the figure and the ceiling are the next planning pass's. [D025](../../evidence/WO-049/decisions.md#wo-049-d025).

Verification's two findings stand as it routed them: two adjacent seeds at the top of the safe range roll one course ([D018](../../evidence/WO-049/decisions.md#wo-049-d018)), and the line of failed starts reads its counts together ([D019](../../evidence/WO-049/decisions.md#wo-049-d019)), which I reproduced as `Start 2 18 moving2 arrived`.

## Follow-ups carried

Nine rows of the register belong to this order. I recorded each as deferred, with its reason and the condition that reopens it: this review's four (D022, D023, D024 and D025), verification's two (D018 and D019), and the executor's three: the second review round's leftovers (D012), the fourth design round (D013) and the direction for two sides and deeper individual behaviour (D007), which WS-003 plans as a later layer. The two-tab row of D012 now says what the store does: a tab whose stored value another tab has changed declines its own write, says that progress is kept for this visit only and stops saving until it is reloaded, so the other tab's record stands.

Nine earlier rows matched this order's paths or its identifier. I read each one's reopening condition and none occurred, so they are left as they are.

## What verification named as unread

- **Composites, painter, layout, stories, messages, checkers, test kits and specs beyond its named cases.** I read them as part of the whole change. What I found there is F4.
- **The pixels of the five new baselines.** I read all five as images. Under fire's held the ring of F1.
- **The executor's review reports.** I read all nine: the four of each of the first two rounds and the third round's combined report, with each later round's rechecks of the round before. The executor's dispositions in D008, D012 and D015 match them. I checked three of the first round's findings against the reviewed tree myself: the free-play inspector and its mappers are byte for byte the base's, so its choice names read as they did; an unknown-version stored value survives a visit and a commit; and the runners' list reads out health and hits at a held tick. Of the findings the rechecks call not held, the trail that restarts after a scrub is the short motion trail and not the recorded paths, the rebuilt view rows cost nothing I could measure, and the engine spec's read of the ladder file is a recorded choice.
- **Forged and unknown-version stored values, and a best on a rolled course across a reload.** Planted and done, above.
- **The planning cost table.** Below.

## The planning receipt's known issues

The receipt judged the order aligned and named three known issues, each with the condition that reopens it ([D025](../../evidence/WO-049/decisions.md#wo-049-d025)).

- **No failure path for the runner.** Its condition did not occur. On the reviewed tree's build, with the worker's script request aborted, answered 404 or throwing, and with the `Worker` constructor throwing, `/` showed the house's figure and paths with the link to free play, a knob answered, and no error left the page.
- **Gate time with no ceiling.** Its condition occurred as worded: the executor's decisions record the plain selection at 0 h 4 min against 0 h 2 min before. Of that, 0 h 3 min was one cold install, and both selections then ran on a warm task cache, so neither row measures what the ladder adds. This review's gate is a fuller measure, though still not an uncached one: 0 h 14 min of command time, of which a clean install took 0 h 4 min, the unit tests 0 h 3 min with ten of eighteen tasks replayed, and the browser and visual suites, run in full, 0 h 5 min and 0 h 1 min. The order set no ceiling and the criteria ask for none, so this goes to the next planning pass as D025's follow-up.
- **No measured base.** The cost table is a planning pass's to refresh and no phase of this order ran it, so its row for this order is still absent. The other half of the condition does not occur: D001 records the base's root case of twenty standing units and its sliders that act on release, and the base's source agrees (`setParam` stores a value and `commitParam`, on the slider's `change` event, applies it; the scene starts with nothing playing).

## Standing documents

The order changed three standing documents, and I judged each diff as a replacement of current state.

- [The repository profile](../../repositories/dotln-angular.md#the-soldier-scene): the scene map gains six rows for the course page, the ladder file, the three engine modules, the live deck, the course store and the browser tests. Its opening sentence said the implementation was under review; it now says the map reads the scene as the reviewed change leaves it.
- [WS-003](../../workstreams/WS-003-scene-toolbox.md): What exists describes courses, the figure and the runner as built; the core's row and the member table read final-reviewed; the open questions carry the fourth design round and the measured drag.
- [WS-001](../../workstreams/WS-001-dotln-angular.md): this order's row reads final-reviewed with its pull request.

None adds a dated account under a standing heading.

## Expected data and its consumers

- **Two regenerated baselines** (D020 names the cause, the command, the host and the hashes before and after). Their consumer is `scene.visual.spec.ts`, which the gate's visual command ran against them. CI's visual job runs on macOS against the same directory.
- **`scene-courses.json`** is read by the feature's provider, the scene test kit, the fixture checker, the tooling test, the engine's roll spec and the browser spec's size loop. I traced each from the file; the gate ran all of them.
- **The engine's export list** grows by the three modules' exports. Its consumers are the feature's facade, runners and worker, which the type check and the build cover.
- **The persisted-state option** is read only where a store sets it, and the course store is the one store that does.

## The draft pull request

DotLn-Angular #24 was open as a draft at head `8072f0c5ac9ea10137bf07ac0b939161b06bea61`, mergeable and clean, with no review, comment or thread. Its CI run (`checks` and `visual`) and its title run passed at that head. The final publish replaces that head with the reviewed commits, so those runs are evidence for the verified tree and the forge's runs on the new head are the ones that count for the reviewed tree.

## Terms, gates and limits

- `node scripts/terms.mjs branch` screened 37 changed files and listed no line, refused or in context, so there were 0 lines to read.
- The document gate runs once after this report and its record are written, and the completion consumes its row. No complete launchpad run is owed: the order's launchpad changes are documents and records.
- Release prepare returned that a target order records no release, and changed no file. The target's release class is minor with reviewed notes, and [RELEASE-NOTES.md](RELEASE-NOTES.md) holds them for the release that follows the merge.
- `FOR-CORE.md` gains no entry. The two kit troubles this review met, a refused write to the scratchpad the host printed and a briefing that offers the waiver and defect routes for a criterion verification had met, are both entered there already.
- The session and probes ran in Chromium only, headless, on one macOS arm64 host.
- Steps 5 to 10 and the first two probe sets ran on the verified tree's build. The reviewed tree differs from it by a focus rule, a row gap under 48rem and two comments, which those steps do not reach. Steps 1 to 4, the ring's measures, the worker probes and the last two probes ran on the reviewed tree's build.
- The gate's unit and lint commands replayed the task cache for the tasks whose inputs the review's edits did not change. Those runs are earlier sessions' on this host at the same input bytes.
- Unread: the review reports' JSON forms and their lists of files read; the executor's 120 walkthrough captures beyond the five-size table that indexes them.

## Goal alignment at handoff

The order exists because the scene gave a player a minute of knobs and nothing to win. The traps I named before judging were three: passing a page that only looks alive, where the figure trails the drag; passing on the verifier's session in place of my own; and spending the review's one edit on taste. For the first I timed the drag myself and failed the workers to see what answers. For the second I ran the session at both sizes and then went looking outside its steps. For the third I spent the edit on the one thing that was wrong at the operator's sizes and could be held by a case, and boarded the rest.

The outcome matches the goal as far as a session can tell. There is a figure, it moves under the hand, the curve says where to look, and after half an hour three marks I wanted were still open. Whether that holds for hours is the operator's to find by playing; nothing I met says it will not. The NoOp, leaving the root on a still Twenty, would have kept the minute.


Filed from the launchpad Launchpad at commit eaf13b7c8e48bbe8eef74cf8ae5ece75ef0989d9, where this record's path was docs/final-reviews/WO-049/FINAL-001.md: its relative links resolve at that commit on the launchpad, whose order branch history the launchpad records publish pushes, and not in this repository.
