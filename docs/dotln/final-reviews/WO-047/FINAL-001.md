# WO-047 FINAL-001: damage you can read, opened from a shelf

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.333","model":"claude-fable-5-2","effort":"xhigh","source":"claude-session-readback"}

The reviewer was Claude Code 2.1.333, the version this session's hook observed, running Claude Fable 5.2 (`claude-fable-5-2`). The effort was `xhigh`, read back from `CLAUDE_EFFORT`; that is the selected effort, not the effective one, and it is the effort the order recommends for review. No subagent was launched.

**Process cost:** entry 102,341 tokens; handoff 33,911,124 tokens; source claude-transcript-message-usage

The cost line is scoped to this dispatch. The entry reading has cutoff 2026-11-30T23:35:15Z and the handoff reading 2026-12-01T00:02:43Z, taken before this report was written, so the report's own writing and the publication steps after it are not in the figure. Cached input accounts for 33,311,502 of the handoff total. No money counter was available. The dispatch stood at 0 h 28 min of its 8 h 0 min bound at the handoff reading.

**Verdict:** pass. All twelve criteria are met, none waived and none recorded defective. The review repaired two small defects in the order's surfaces and settled one follow-up with the first. Two follow-ups from verification and the delayed design rounds stay boarded.

**Subject:** DotLn-Angular commit `6ecee82ce3f16a9987d067d5d1da56b25b9dbb29`, tree `32b003a824828a2679ccb181467adc801ab5c6b2`, four commits over integrated `main` `b6e47f16bf8a1f7a31bb70282ca72ed615c029d5`, and the order's launchpad records on `wo-047`. The reviewed tree is the verified tree `6215ca37036817c6924bbe22f8441b3ddd6fe620` with the review's two repairs: four added lines and three removed, in three files.

## What the review did

- **Integration.** `node scripts/worktree.mjs integrate WO-047` took in nothing. The launchpad's `wo-047`, `main` and fetched `origin/main` all named `be4f762`, and the target's `HEAD` and fetched `origin/main` both named `b6e47f1`, so the integrated base is the base the verification judged.
- **The verification sequence.** VER-001 is the whole sequence, a pass with three follow-ups and no blocking claim, so there was no blocker to reproduce before the reading.
- **The change.** The review read the target change against its base: 94 files, 4,625 insertions and 101 deletions at the reviewed commit. Every source, template, style, schema, message, tool and document file was read in full, with the engine, mapper, renderer, composite, store, fixture-tool and browser specs. The facade spec's new cases were read in full for the fire settings and by title for the rest. The Gauntlet definition, its bundled composition and the two outcome pins are data. They were judged through the `scene-v1` schema, the fixture checker and the two specs that replay them, not line by line.
- **The screens.** The review read five of the verifier's screenshots as images: Numbers playing at 2080 × 1460, the six placement crops, Gauntlet at 3840 × 1620, both disclosures open at 3840 × 1620 and the label-masking crop. It did not repeat the browser session.
- **The gate.** `node scripts/target-gate.mjs WO-047 --review` ran twice, after each repair, and passed all eight commands both times with no tracked-byte mutation. The second run stands at the reviewed tree: install, lint with the workspace checks, e2e types, unit tests, format, build, browser tests and visual tests, 0 h 7 min in all.
- **The draft pull request.** DotLn-Angular #22 was read back from the forge twice. [Its reading](../../evidence/WO-047/preview-pr.json) is below.
- **Release preparation.** `npm run release -- prepare` printed that a target order records no release and changed no file.

## Criteria

**Criterion 1:** met. VER-001 carries a `## Walkthrough` section with twelve dated steps, performed in the served production build on 2026-11-30 between 22:28 and 22:44 UTC. They cover Numbers from the shelf, its three placements, the size and stay of a number, the layers switched, a piece taken to zero, the critical chance raised, the fire view opened on firing pieces, Gauntlet, and The Twenty's saved compositions. Screenshots at 360, 768, 1440, 2080 × 1460 and 3840 × 1620 are under `docs/evidence/WO-047/walkthrough/` with the prefix `ver-001-`, and the report states in the verifier's own words what a critical hit looked like beside an ordinary one and what each placement did to a crowded volley. Every step completed. Reading the images, the review agrees on the two rules that can fail the criterion. The gold critical numbers stand out of a crowd of white ones over a squad that closes up, and Gauntlet reads as two lines trading fire across a wall, so the scene is not sloppy or dull. At the operator's two sizes nothing overflows or overlaps and every control reads. The amounts that cover pieces under a column and the band left under the instruments when both disclosures are open are polish, boarded as [WO-047-D013](../../evidence/WO-047/decisions.md#wo-047-d013) and [WO-047-D015](../../evidence/WO-047/decisions.md#wo-047-d015). The executor's handoff recorded this criterion unmet only because the session is the verifier's to perform. It is judged as it stands, and no off-ramp was used.

**Criterion 2:** met. At the reviewed commit, `git diff --exit-code b6e47f1 HEAD` over `scene-twenty.json`, `scene-v0.schema.json` and the three legacy outcome files exited 0, so their `hashes` arrays equal the base's byte for byte, and `git diff --stat b6e47f1 HEAD -- libs/features/tools/src/lib/studies` printed nothing. The gate's unit-test row covers the engine, scene, data-access and tools projects. The facade case that imports a legacy volley checks the original frame hashes, full health and the rest tick through the page's import path, and VER-001 watched the same export stop by itself on frame 105 with nine hits on the live clock. In the source, `hashFrame` adds a unit's health only below its maximum and `drawDamage` takes no draw for a launcher with no damage and no critical chance, which is why an older run cannot change. VER-001 re-proved the control in a scratch copy.

**Criterion 3:** met. `vitals.spec.ts` holds each row: a hit of 10 leaves 90 and a critical one at ×2 leaves 80, a step with no `damage` leaves 100, chance 0 gives an ordinary hit and chance 100 a critical one, a zero-damage critical is still named critical, two runs from one seed give the same mix with `Math.random` mocked to two different values, and a piece at zero reads `down` while its two-level formation takes the slots `patternSlots` gives the two members left. VER-001's wider probe counted 0 critical of 12 and 7 of 7. The control was re-proved by the verifier.

**Criterion 4:** met. `floating-labels.spec.ts` holds each row over a volley at targets 0.35 field units apart: Overlap boxes meet, no two Push boxes meet on any frame of the feed's window, no Mixed box meets the critical box, the critical box's height ratio is the size factor, two calls return equal placements, and at the longest stay a critical label is placed on every frame up to its last. The mapper holds no state and never drops a label: when a column and its neighbours fill, it shrinks earlier boxes inside their own bounds and repeats the same ordered pass. VER-001 checked the same rules over every frame of both shipped compositions at three settings.

**Criterion 5:** met. The frame mapper's case keeps two same-tick contacts on one unit with their amounts, the critical flag and the health, and the unit list's case reads them as two rows, the second through `scene.units.criticalHit`, whose placeholders are `{{tick}}` and `{{amount}}`. The Numbers browser case reads a critical 16 and a health of 328 of 360 in the text layer.

**Criterion 6:** met. One case holds each row. The engine's case selects a shooter and a unit it put down, where that shooter put down a second unit and another shooter a third, and reads two. The facade's cases read the count of pieces at the proposed knockout count before Apply, open on a standing piece's mark and settings, read Mixed for differing marks and damage beside a shared rate, change the rate without dropping the mark, and record two steps for two marks that hold in the live run and after an export and replay. The review reworded the second row's sentence ([WO-047-D016](../../evidence/WO-047/decisions.md#wo-047-d016)). It still says that earlier hits count toward a knockout and how many pieces are at or past the count, and the browser case that reads that count passed at the reviewed tree. The executor's six per-row controls stand as VER-001 judged them.

**Criterion 7:** met. The canvas renderer's case drives `health` alone and then `numbers` alone and sees only that layer's painter called. The browser case reaches both switches by keyboard, turns them off and finds them off after a reload. The facade's live-clock case holds the run while a damage label is inside its stay and settles at engine rest with numbers off, and VER-001 saw the two rest frames, 118 and 96, on the page.

**Criterion 8:** met. The facade opens Numbers from its query beside a requested tool, and opens The Twenty with a notice for an unknown scene. The store keeps both scenes' compositions and lists the requested scene's after a reload, and refuses another scene's export through `parseExport`. The browser case saves in The Twenty and in Numbers, switches scenes, reloads and finds each save with its scene. `npm run check:fixtures`, inside the gate's lint row, validates The Twenty under `scene-v0` and both demos under `scene-v1`, and the tooling test refuses a twenty-first piece.

**Criterion 9:** met. The engine's spec replays each demo twice from its shipped definition, composition and seed to its pin, which holds a critical hit and a down, and for Gauntlet a route round a wall at tick 1 and a wall mark at tick 43. The feature's spec replays the files the provider registers and binds the composition's steps by digest. The facade's case opens Numbers as the shelf does and reads the pin's frame hashes and critical hits, and the engine's spec asserts that the pin's seed differs from the definition's.

**Criterion 10:** met. The browser cases check all three scenes at 360, 768, 1440, 2080 × 1460 and 3840 × 1620 with both disclosures open for horizontal overflow and a floor on the field's height, and run axe at the board's threshold over the open controls and damage text. Both suites passed at the reviewed tree. [The evidence index](../../evidence/WO-047/README.md) lists eight regenerated and two new baselines with what changed in each, and the change's baseline paths are exactly those ten `scene-*.png` files.

**Criterion 11:** met. [The comparison record](../../evidence/WO-047/design/comparisons.md) holds round one, A then B, at 2080 × 1460, 360 and 3840 × 1620, with its six images. [WO-047-D005](../../evidence/WO-047/decisions.md#wo-047-d005) records that the operator delayed the rounds, by its capture's digest, that no pick was made, that A ships and that B's file was removed. `ls` on that file prints nothing, and the review removed the empty directory it had left behind.

**Criterion 12:** met. The review-selection row of `node scripts/target-gate.mjs WO-047 --review` passed every declared command at the reviewed tree with no tracked-byte mutation. `package.json` and `package-lock.json` equal the base's, so the `dependencies` keys are equal. [WO-047-D012](../../evidence/WO-047/decisions.md#wo-047-d012) places the Preflight line before the first full gate. The launchpad's `npm run test:docs` runs after this report's last edit, and the result transition consumes that row.

## Repairs made in the review

Both are in files the order declares, change no behavior and were followed by a full run of the review gate.

- **The knockout sentence.** With one piece at the threshold the fire view read "1 pieces have reached this threshold" (VER-001 F2). The message now gives the count as a labelled figure, in the app's messages and the testing copy. No template, mapper or test changed, and no visual baseline shows the sentence. [WO-047-D016](../../evidence/WO-047/decisions.md#wo-047-d016) records it and settles `FUP-3b1af5be02be054a`.
- **A spelled route.** The facade's effect that honours `?scene=` compared the router's path with the string `/scene`, where WS-001 rule 11 has no feature spell a URL. It now takes the segment from `BasePaths.Scene`, the same value. This is the review's one finding of its own, F1 below, recorded in [WO-047-D017](../../evidence/WO-047/decisions.md#wo-047-d017).

Product 07 says a reviewer never writes a behavioral fix and certifies it. Neither repair is one: the first is copy, the second substitutes a constant for an equal literal. `FOR-CORE.md` already carries the WO-037 entry on how the briefing and that rule read together.

## Implementation review

The design holds together. The feed is display-only: `isAtRest` and the hash never read it, and the page's own pause is what waits for a label. Critical draws step a per-unit seed once per damaging shot, so a run replays. The label mapper is pure and the painter draws the mapper's boxes. A grouped fire edit carries a tagged annotation on its last step, so an older export's extra step fields keep their meaning.

Three points were read closely and are sound as built:

- An idle piece edited beside an armed one keeps its own launcher values, zero damage included, and reads Unmarked when selected alone later. The facade's and the browser's cases assert this, and the architecture page states it. The fire view shows Mixed for the damage in that selection, so the operator can see it before giving that piece a mark.
- A renderer reused across a scene switch clears its trails and objective ripple when the field object changes or the frame number goes back. The field object is the definition's own, so it is stable within a run.
- The fixture checker picks a validator by a demo's file name and then checks the declared schema. The executor recorded this in round two as a point the next demo's author will meet. For the three registered scenes it judges each by the version it declares.

## Standing documents

- **In the target.** `scene.md` gains a section on scenes and saved compositions and one on health, damage and the feed, and `scene-rules.md` gains four rules and widens the regeneration command to the five outcomes. Each addition states what holds now, none is a dated account, and a reader can follow each. `scripts.md` restates what the fixture check covers. The new paragraphs are single lines where the older text is wrapped, which the formatter accepts.
- **In the launchpad.** The profile's scene map gains five rows naming the new modules. WS-003's layout and unknowns were rewritten to the scene as this change leaves it. The review replaced three state lines that still read as awaiting verification, two in WS-003 and one in WS-001, with the present state: final-reviewed, with DotLn-Angular #22 awaiting the operator's merge.
- **Generated.** The work-order index, the current-state projection, the decisions index, the workstream observations and the follow-up register changed only through their commands.

## Expected data and its consumers

- **Known outcomes.** The three legacy files are byte-identical to the base. The two new pins were written by the engine's spec from the shipped definition, composition and seed ([WO-047-D003](../../evidence/WO-047/decisions.md#wo-047-d003), [WO-047-D010](../../evidence/WO-047/decisions.md#wo-047-d010)). Their consumers are the engine's and the feature's known-outcome specs, the facade's shelf case, the `outcome` shape of `scene-v1.schema.json` and `fixtureNames` in the fixture checker, and each reads the same files.
- **Baselines.** Ten images, each with its cause in the evidence index: the two new controls beside playback, the hit rows in the knockout crop and the two demos.
- **The catalog row.** `aifg-a:161` gains three parameters. The interpreter's `fireParams`, `leastValues` and `applyLauncher` read them, the scene's and the catalog page's parameter words name them in the app's messages and both testing copies, and the facade's every-offered-tool case runs the row at its defaults with every parameter read.
- **The stored shape.** A step may carry `applyGroup`. `stored-scene.ts` validates it, the `scene-v1` schema admits it in a bundled composition, and Compare reads it for the split and the focus. A composition without it reads as before.

## The draft pull request

DotLn-Angular #22 was opened as a draft by the verifying session at `a97c995`, whose tree is the verified tree. Read back twice during the review, the second time at 23:52 UTC, it was open, a draft, mergeable and clean, with no review, no comment and no review thread, so no item needed a route. On that head the CI run's `checks` and `visual` jobs and the title run all passed. The title workflow had decorated the draft's conventional title with a gitmoji. The final publish sets the reviewed title, a gitmoji and a subject, which the workflow leaves as written.

## Findings

F1 was present in the verified tree and inside verification's implementation review, so its class is escape. It broke no criterion and no behavior `main` had, and the review fixed it, so it keeps the follow-up route. The verifier's own three findings are not listed again: F2 is repaired above, and F1 and F3 of VER-001 stay boarded under their decisions.

<!-- dotln-findings:start -->
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "escape",
    "summary": "The scene facade's scene-request effect spelled the path /scene where WS-001 rule 11 takes it from the route enum; fixed in the review by reading BasePaths.Scene, recorded as WO-047-D017."
  }
]
<!-- dotln-findings:end -->

## Follow-ups carried

- **The design rounds** for where Scenes and Layers live, delayed by the operator with A shipped: `FUP-53b1e09874d73d98` ([WO-047-D005](../../evidence/WO-047/decisions.md#wo-047-d005)), and with them the field height given up when both disclosures are open: `FUP-2e5992b92947a5bf` ([WO-047-D015](../../evidence/WO-047/decisions.md#wo-047-d015)).
- **Amounts that hide pieces** under a crowded column: `FUP-e7ae5330e0c32ade` ([WO-047-D013](../../evidence/WO-047/decisions.md#wo-047-d013)). The repair changes how every number looks, which is the operator's to judge from a rendered pair, so it was not made here.
- The three carry-ins of WO-037 that this order takes stay allocated to it in the register until the planning pass after the merge reads them.

## Terms, gates and limits

- **Terms scan.** `node scripts/terms.mjs branch` listed no line in refuse or context mode, so the review read 0 lines.
- **Document gate.** The launchpad's document gate ran after the last record edit. No launchpad code changed, so no complete launchpad run is owed.
- **Not covered by this review.** The browser session was not repeated: criterion 1 stands on the verifier's session and the review's reading of its screenshots. The sentence repaired in the review was not looked at in a rendered page; its evidence is the message text and the browser case that reads its count. Browsers other than Chromium, device scales above 1 and the frame-time samples were not rerun. The thirteen planted controls the verifier did not rerun rest on the executor's receipts.

## Goal alignment at handoff

Before repairing in the review, three traps were named: a baseline that renders the sentence, a testing copy left behind, and a fix the reviewer would be certifying as behavior. None occurred. No baseline changed, the copies check inside the lint row passed, and both edits leave behavior as verified. Leaving both defects boarded was the alternative, at the cost of a later order's cycle for four lines. The outcome matched the plan: each repair passed the full review gate on its first run.


Filed from the launchpad Launchpad at commit f33d7cb80c748b7e5064e7d2e8f675c28852dbb2, where this record's path was docs/final-reviews/WO-047/FINAL-001.md: its relative links resolve at that commit on the launchpad, whose order branch history the launchpad records publish pushes, and not in this repository.
