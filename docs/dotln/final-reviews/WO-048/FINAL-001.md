# WO-048 FINAL-001: lives of their own, opened as Camp

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.346","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

The reviewer was Claude Code 2.1.346, the version this session's hook observed, running Claude Fable 5.2 (`claude-fable-5-2`). The effort was `max`, read back from `CLAUDE_EFFORT`; that is the selected effort, not the effective one. The order recommends `xhigh` for the reviewer and the operator selected `max` for this session. No subagent was launched.

**Process cost:** entry 105471 tokens; handoff 64450365 tokens; source claude-transcript-message-usage

The cost line is scoped to this dispatch. The entry reading has cutoff 2026-12-14T03:38:48Z and the handoff reading 2026-12-14T04:39:43Z, taken before this report was written, so the report's own writing and the publication steps after it are not in the figure. Cached input accounts for 62,862,155 of the handoff total. No money counter was available. The dispatch stood at 1 h 1 min of its 8 h 0 min bound at the handoff reading.

**Verdict:** pass. All twelve criteria are met, none waived and none recorded defective. The review performed the order's session itself at the operator's two sizes, changed nothing in the target and boards two follow-ups of its own. The first is plain to see, and the operator should look at it before merging: left playing under the rule it opens with, Camp settles inside a minute into a standing clump at the windbreak's ends.

**Subject:** DotLn-Angular commit `976b8c85f307e6f8354daed92ef689f02f970943`, tree `121ef386a9da98ce04278c48aed86bb61d9fe9ba`, five commits over `main` at `0f03947b3b13466f3b5a12e8113eb0bc810e411a`, and the order's launchpad records on `wo-048`. The tree is the one [VER-001](../../verifications/WO-048/VER-001.md) verified and the one the draft pull request's head carries. The review committed it without changing a byte.

## What the review did

- **Read.** [The order](../../work-orders/WO-048-scene-lives-of-their-own.md), VER-001, the executor's [handoff](../../evidence/WO-048/handoff.md) and [evidence](../../evidence/WO-048/README.md), the order's decisions, the workstream's rules, the operator record, the repository profile and the publication contract. In the target: the engine's two new modules, the changed parts of the simulation, the path follower and the interpreter, the three painters, the mappers, the fixtures and schemas, and the two documents.
- **Integrated.** `npm run worktree -- integrate WO-048` took in nothing: the order worktree is not behind the launchpad's `main`. The target's `main` still stood at the order's base, so the target needed no integration either.
- **Used it.** I built the target for production (`npx nx build dotln --configuration=production --skip-nx-cache`, bundle `main-BQ3JZSCF.js`, the bundle VER-001 names), served a copy of the output from session scratch on a local port and drove it in Chromium launched by the project's own Playwright. No desktop control and no browser of the operator's was used. The session is described in the next section.
- **Watched it.** Beyond the order's steps I left Camp alone for five minutes, and then ran the three rules side by side for four minutes each. VER-001's look at normal motion ended at frame 1525, about 25 seconds, and the executor's probe counted uses and overlapping bodies, so neither had seen where the pieces come to stand.
- **Ran the gate.** `node scripts/target-gate.mjs WO-048 --review` passed install, lint, type check, unit tests, format, build, browser tests and visual tests at the subject tree in 0 h 5 min, with no tracked-byte change (`target-gate:825ade3f-7a15-4035-ae67-eda8d45c8cfe`).
- **Read the draft pull request** and recorded it in [preview-pr.json](../../evidence/WO-048/preview-pr.json).
- **Judged the standing documents** the order changed and brought three of them to the reviewed state.
- **Committed the reviewed tree** in the target as five commits, by layer: the engine with the outcomes its spec pins, the catalog rows, the scene feature, the browser tests and the two documents.

## The session (WS-001 rule 24)

The session ran on 2026-12-14 between 03:50 and 04:23 UTC, in normal motion, at 2080 by 1460 and again in part at 3840 by 1620. No step raised a page error, a console error or a failed request, and the page never scrolled sideways at either size. Frames are the page's own counter. Captures are under [walkthrough/](../../evidence/WO-048/walkthrough/) with names that begin `fin1-`.

**At 2080 by 1460.**

- **Camp from the shelf.** The shelf listed Camp after The Twenty, Numbers and Gauntlet, with its two lines of what to watch and what to try. It opened playing with twelve characters, a cookfire, two bunks behind the windbreak, a bench and a dartboard.
- **One piece from a pressing need to its relief.** I selected unit-01 and read its row. At frame 5 it was free with food at 42. At frame 47, food having passed the pressing level, it read heading to Cookfire 2 for food. At frame 137 it was place 1 in line, the three places being taken. At frame 281 it was using the cookfire, and at frame 461 it came away with food at 13 (`fin1-2080-01-follow-using-f281.png`). Company was the next to press: it walked to Bench 5 and used it from frame 569 to 797, and company fell from 55 to 8. Its next errand was the line at Bunk 3.
- **A queue.** I gave Cookfire 2 one place in the field list. Its entry read 1 of 1 in use with 2 waiting, then 4, then 3 as turns were taken (`fin1-2080-02-queue-f1294.png`).
- **The queue splits.** With the prop tool I placed a second cookfire at (40, 24). Cookfire 2 read 1 of 1 in use and 0 waiting at once: the piece eating kept its turn and the waiters left for Cookfire 7, which took one and then two (`fin1-2080-03-split-f2234.png`).
- **A bunk cleared under a walker.** I removed Bunk 3 while unit-07 was walking to it. Within 31 frames its row read heading to Bunk 4 for rest, then place 1 in line there, then using (`fin1-2080-04-bunk-cleared-f2469.png`).
- **Two rules compared, twice.** I forked at frame 749, gave all twelve pieces Overall utility from the rail's Minds group and compared. The panel said the branches first differ at frame 1130 and listed discontentment first as 2.6508 → 2.6508: over those ten seconds the two rules left the camp equally discontented (`fin1-2080-05-compare-utility-f787.png`). In the same run I forked again at frame 2797 and gave Timing in goal selection. The branches first differed at frame 3035 and discontentment read 3.0772 → 3.0072, so Timing left the camp a little less discontented than Overall utility (`fin1-2080-06-compare-timing-f2847.png`).
- **Six sent to a point.** In a fresh run I selected unit-07 to unit-12 and right-clicked at (30, 68) at frame 380. The six dropped their errands and went. From frame 921 each left for a prop when a need pressed, and its row then read returning to the point before its next errand: unit-09 used Cookfire 2 until frame 1263, was returning until 1317 and then headed to Bunk 4 (`fin1-2080-07-sent-six-f2842.png`).
- **The two layers.** Need marks and Errand lines each switched off and on, and the captures differ as they should (`fin1-2080-08-layers-off.png`).
- **The Twenty.** I placed a cookfire at (60, 40) and gave eight pieces Goal-oriented behavior. Those eight rows carried four levels and went through free, heading, waiting and using at Cookfire 1. The other twelve read still and idle throughout (`fin1-2080-09-twenty-eight-minds-f1504.png`).

**At 3840 by 1620.** Camp opened from the shelf, unit-03 was followed to a use, Cookfire 2 at one place read 1 of 1 in use with 4 waiting, and the second cookfire took three users. The page's width equalled the viewport's (`fin1-3840-01-camp-f839.png`, `fin1-3840-02-queue-f2299.png`).

**What one piece did, in my words.** A piece stands about until one of its four numbers climbs past the pressing level. Then it walks to the thing that brings that number down, queues if the places are taken, stays for the use and walks off with the number low. For unit-01 that was food from 42 up through the pressing level, a short wait at a full cookfire, three seconds of eating and food at 13 afterwards. Company was the next number to press, and the bench answered it.

**What the comparison showed, in my words.** The comparison plays both branches for ten seconds from the fork and puts each branch's last discontentment figure side by side, lower being better. One of my two comparisons named a better rule, Timing over Overall utility by 0.07. The other ended level to four decimals, because the two branches only began to differ six seconds into the ten.

## Look and play (rules 28 and 29)

**Rule 29.** I found no UI issue at 2080 by 1460 or at 3840 by 1620: nothing clipped, nothing overlapping in the page's own controls and no sideways scroll. At 3840 by 1620 the field sits letterboxed in the middle of a very wide page, which is WO-047's open follow-up on the field's height and not this order's.

**Rule 28, what is good.** The first half minute of Camp is the best thing the scene has shown. Characters with role labels set off one at a time, a mark appears over the piece whose need presses, and the line to its prop is dashed while it walks, dotted while it waits and solid while it uses. A prop's ring fills as its places are taken. The edits answer at once: one place makes a line, a second fire empties it, a removed bunk sends its walker elsewhere. The three rules give three different camps, which is the point of the demo. Over four minutes each, the mean need level was 91.8 under Simple selection, 85.4 under Overall utility and 68.1 under Timing, and the bench went from nearly unused to more than half full (`fin1-2080-rules.json`).

**Rule 28, what is not.** Left alone under the rule it opens with, Camp does not stay that good. Within a minute three to six pieces stand in a clump at the windbreak's north end, and often three more at its south end, with characters, marks and labels on top of one another (`fin1-2080-clump-f4805.png`, `fin1-2080-watch-f09081.png`). Those pieces are waiting for a bunk or using it from 8 to 18 field units away, while the ring drawn at each bunk stays empty. Nearly every level reads 100, so nearly every mark is the same flame, and the bench sits unused. It holds like that for as long as I watched, five minutes. Nothing is stranded, but the clump is in the way: the longest walk was a piece that took 28 seconds to reach a cookfire with places free.

**Why this does not fail the criterion.** I weighed failing criterion 1 on it and decided against, for three reasons.

- Every step of the session completed, and the clump contradicts no row of any criterion. Where a piece stands is the order's own Design: a piece has arrived once it is inside the prop's reach widened for the crowd bound there, or has been held up within twice that, and it stands from its arrival to the end of its use. Criterion 3's rows pin exactly that. Product 14 section 3 returns an order for a failed scenario, a broken invariant, a wrong result accepted, a regression or a breach, and this is none of them.
- Rule 28 judges the screen. Taken whole, with the edits and the three rules a visitor is told to try on the shelf's second line, it is not sloppy and I would call it cool. The clump is one state of one rule, and giving the pieces Overall utility dissolves it.
- A real repair changes where a piece stands while it waits and uses, which the Design fixes, so it needs the owner's word and a design of its own. Retuning Camp's rates in review would re-pin its outcome, its baseline and its browser test, and would narrow the difference between the rules that the demo exists to show.

It is recorded as [WO-048-D019](../../evidence/WO-048/decisions.md#wo-048-d019) with its reproduction and boarded as `FUP-d9c69dd65c9317f9`. The pull request and the release notes say it in plain words. If the operator, watching Camp for a couple of minutes, finds it is not acceptable as it ships, the order returns through `resume: fix` before the merge.

The other half of rule 28, a criterion missed by work too good to lose, does not arise: no criterion is missed and nothing is waived.

## Criteria

**Criterion 1:** met. I performed the Objective's session in the served production build at 2080 by 1460 and repeated its first four steps at 3840 by 1620, and every step completed: the section above gives the steps, the frames and the captures, and says in my words what one piece did and what the comparison showed. VER-001 carries the walkthrough the criterion names at all five sizes and the control at the base, where the shelf has no Camp and the rail no Minds group. Rule 29 found no UI issue at the operator's two sizes. Rule 28 is judged above: cool on the whole, with the standing clump boarded and not hidden.

**Criterion 2:** met. `git diff --exit-code` against the base over the eight protected fixtures exits 0. The diff over the studies, `package.json` and the lockfile is empty. The three older outcomes differ from the base only by an added `discontentment` series whose values are all null. The unit suites pass in the gate's row, and VER-001 ran the engine's suite uncached at this tree (312 passed, 2 skipped in files the change does not touch).

**Criterion 3:** met. The engine and page cases pass in the gate's row. In use, a piece below the pressing level stood where it was, a pressing need started an errand, the line at a one-place cookfire grew and shortened as turns were taken, and a piece sent to a point went back toward it between errands. VER-001's ten probes go past the cases and I did not repeat them.

**Criterion 4:** met. The rule cases pass in the gate's row. On the page each comparison listed discontentment first, marked the frame at which the branches part and gave each branch's last value. Two forks gave 2.6508 → 2.6508 and 3.0772 → 3.0072, and VER-001's from frame 60 gave 1.1361 → 1.0949. That one window can end level is finding F2 below; no row asks that every fork separate the rules, and criterion 9 pins the comparison from the start.

**Criterion 5:** met. There is a passing engine case for each row. In use I saw four of the causes: a finished use left its piece free and unit-01, first in line, took the place, a second cookfire made the waiters choose again while the user went on, a cleared bunk ended the errand of the piece walking to it, and a send ended six errands at once.

**Criterion 6:** met. The cases pass in the gate's row. In use the prop tool placed a cookfire while the scene played, the field list changed a prop's places, and Remove took a bunk off.

**Criterion 7:** met. Against the base `tools-aifg-a.json` changes at rows `aifg-a:346`, `349`, `350` and `351` and nowhere else, and `aifg-a:352`, `354` and `356` are still untyped. The catalog check runs inside the gate's lint row and passes. The rail showed Minds after Fight with the four tools.

**Criterion 8:** met. In use a piece with a mind read its four levels and a piece without read none. An errand's row named what the piece was doing, the prop, the need and the rule's reason, a waiting row gave the place in line, and a returning row said the piece was going back to the point after the prop it had used. Each prop's entry gave places in use and pieces waiting. The two switches turned their layers off and on. The keyboard and reload row stands on the browser case, which the gate's row passes. Refusals in the inspector are rendered by code through the message catalog.

**Criterion 9:** met. Camp's known outcome, its definition and its composition are held by the engine's and the feature's cases and by the fixture check, all in the gate's row, and VER-001 ran the fixture test separately (11 of 11). The Camp I opened from the shelf and by `?scene=camp` read seed 15 and, at frame 0, the wall, five props, the steering blend, Goal-oriented behavior and Simple selection for all twelve, as the bundled composition lists them. That its frames are the pinned ones rests on the cases.

**Criterion 10:** met. The gate's browser and visual rows pass, and CI's `checks` and `visual` jobs passed on the draft head, which has this tree. My session saw no sideways scroll at 2080 by 1460 or 3840 by 1620 in Camp or The Twenty. The twelve regenerated or new baselines are the twelve the [evidence](../../evidence/WO-048/README.md#reviewed-macos-baselines) lists, every one a `scene-*.png`.

**Criterion 11:** met. [The comparison record](../../evidence/WO-048/design/comparisons.md) holds round 1's pair at 2080 by 1460 and at 360, with 3840 beside them. [WO-048-D006](../../evidence/WO-048/decisions.md#wo-048-d006) keeps the operator's provisional pick of B and the word that delayed the rounds, names B as shipped and `fourBars` as removed. `grep -rn "fourBars" libs/features/scene/src` prints nothing at the subject.

**Criterion 12:** met. The review row above passes every declared command at the subject tree with no tracked-byte change. `package.json` is unchanged from the base, so the dependency keys are equal. The launchpad's document gate passes after this report's last edit. The executor's records place Preflight before the first full gate ([WO-048-D013](../../evidence/WO-048/decisions.md#wo-048-d013), [WO-048-D014](../../evidence/WO-048/decisions.md#wo-048-d014)).

## Findings

<!-- dotln-findings:start -->
[
  {"id": "F1", "route": "follow-up", "class": "escape", "summary": "Left playing under the rule it opens with, Camp settles within a minute into a standing clump at the windbreak's ends: pieces overlap, wait for and use a bunk from 8 to 18 field units away with every need near 100, and a piece coming back to a point turns away about 14 units short of it (WO-048-D019, FUP-d9c69dd65c9317f9)."},
  {"id": "F2", "route": "follow-up", "class": "new-scope", "summary": "A ten-second comparison of two rules can end level, as 2.6508 against 2.6508 did from a fork at frame 749, though over minutes the rules leave different camps (WO-048-D020, FUP-17945f66c947846f)."}
]
<!-- dotln-findings:end -->

F1 is an escape. It is in the verified subject, and the rule of cool was inside what verification was told to judge. VER-001's look at normal motion ended at about 25 seconds, before the clump forms, so the cheapest check that would have caught it is a minute of watching the demo a scene order adds. F2 is new scope: no criterion asks that every window separate two rules. [WO-048-D020](../../evidence/WO-048/decisions.md#wo-048-d020) records it.

## Follow-ups carried

- **How the camp's discontentment figure is formed** is not said on the page: `FUP-91e32608646ce891` ([WO-048-D015](../../evidence/WO-048/decisions.md#wo-048-d015)), VER-001's finding.
- **The need-mark rounds**, delayed by the operator with the single mark shipped provisionally: `FUP-190f42fc6cee0a9e` ([WO-048-D006](../../evidence/WO-048/decisions.md#wo-048-d006)).
- **The draft step's rule in the kit**, which the operator marked critical: `FUP-8f32464ae257c536` ([WO-048-D018](../../evidence/WO-048/decisions.md#wo-048-d018)). `FOR-CORE.md` now carries it for core in generic words.
- WO-047's three open follow-ups are untouched by this order: where Scenes and Layers sit, the field's height with both open, and amounts that hide a piece.

## Standing documents

- **[WS-003](../../workstreams/WS-003-scene-toolbox.md).** The executor replaced §What exists. The replacement reads well, but it dropped facts the planner of the next item uses: what a unit carries, which older tools do little, that a comparison runs ten seconds, what the page still cannot do, and the rows the rail leaves out. I put those back inside the new text, set the lead and the member's state to final-reviewed, and rewrote the unknown that this order answers so that it says what the sessions found.
- **[WS-001](../../workstreams/WS-001-dotln-angular.md).** The member's row now says what the member delivers in the table's own form, and its state reads final-reviewed.
- **[The repository profile](../../repositories/dotln-angular.md).** The scene map's new rows match the target. I corrected the rail's row, which named the mapper that groups the tools and left out the one that builds the rail, restored the sentence on later painters, and added where a piece stands when it arrives, with the follow-up that carries it.
- **[The operator record](../../operator/README.md).** The verifying session added the standing preference on the draft at verification on the operator's direction. It is a preference with its date and its capture's digest, in the form of those beside it, and it passes.
- **`FOR-CORE.md`.** Two entries appended: the draft publish wrapped in a directory change and a pipe, and a final-review briefing that offers waiver routes for a criterion the verification already met. The trouble this session had with the host scratchpad's path is already there from the 2026-12-13 pass.
- The follow-up register, the decisions index, the work-order index and the control projection are generated and were regenerated by their commands.

## Expected data and its consumers

- **The three older outcomes** (`trial`, `walls` and `range`) each gain one `discontentment` series of nulls, because the metrics now carry that series for every run. Their hashes and fifteen earlier series are unchanged. Their consumers are the engine's and the feature's known-outcome cases and the store's reader of a trial saved before a metric existed, which all pass.
- **Camp's outcome** is new, written from the shipped definition, the bundled composition and seed 15 ([WO-048-D001](../../evidence/WO-048/decisions.md#wo-048-d001), [WO-048-D010](../../evidence/WO-048/decisions.md#wo-048-d010)). It declares `scene-demo-outcome-v2`, and the fixture check now picks a demo's validator by the schema its file declares, refusing a schema it does not know and a valid outcome at another demo's path.
- **The catalog summary** follows the four typed rows, and the catalog check holds it.
- **Twelve baselines**, eleven regenerated for the prop chooser and the Minds group and one new for Camp, each with its reading in the evidence. The gate's visual row and CI's visual job agree with them on macOS.

## The draft pull request

DotLn-Angular #23 was open as a draft at `564eb69c4940689c9f989a1a94d1645ff911bf96`, mergeable and clean, when I read it at 04:27 UTC. It had no review, no comment and no review thread, so nothing needed a route. Its `checks`, `visual` and `title` jobs had passed on that head, whose tree is the subject's. The final publish replaces that head with the five reviewed commits and the records commit and marks the pull request ready.

## Terms, gates and limits

- **Terms scan.** `node scripts/terms.mjs branch` screened 35 changed files and listed no line in refuse or context mode, so the review read 0 lines.
- **Document gate.** The launchpad's document gate ran after the last record edit. No launchpad code changed, so no complete launchpad run is owed.
- **The gate's row and the cache.** The registered gate runs its Nx commands with the workspace's computation cache. In my run the unit, build and browser commands each returned in about a second, which I take to be the cache answering for unchanged inputs, since the row does not say. Install, lint and the visual tests ran in full. Fresh executions at this tree are CI's two jobs on the draft head and the verifier's uncached engine run.
- **Not covered by this review.** I did not look at 360, 768 or 1440 in motion; VER-001 judged captures there, and rule 29 makes an issue at those sizes a follow-up. I did not rerun the verifier's ten probes or the executor's thirteen planted faults, and I did not repeat the executor's three review rounds or launch a reviewer of my own. Browsers other than Chromium and device scales above 1 were not tried. The frame-time sample was not rerun, and it covers Camp's opening two seconds, not the crowded minutes this review found. The published head is not looked at in a browser again: its tree is the one used here, and CI's runs on it are recorded after the publish.

## Goal alignment at handoff

Before deciding criterion 1, I named two traps. One was passing a demo that looks finished in a screenshot and falls apart when watched, which is what rule 28 exists to stop. The other was returning an order for behavior its own Design prescribes, which no repair inside the order could change. Against the first I watched far longer than the order's steps need and wrote down what I saw without softening it. Against the second I checked the clump against the Design and the criteria before weighing it. Doing nothing more than rereading VER-001 would have missed the clump entirely.

The outcome matched the order's aim with one shortfall. The operator gets pieces that look after themselves, props to move about and three rules that visibly differ, and Camp as it opens does not yet hold up to being left alone.


Filed from the launchpad Launchpad at commit bbd6907d78d3103cf94d8f0dfeed7b43fb6148b3, where this record's path was docs/final-reviews/WO-048/FINAL-001.md: its relative links resolve at that commit on the launchpad, whose order branch history the launchpad records publish pushes, and not in this repository.
