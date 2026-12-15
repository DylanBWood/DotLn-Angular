import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import {
  checkBundledSceneExports,
  checkCourses,
  checkSceneFixtures,
  sceneFindings,
  sceneFixtureDirectory,
  sceneValidator,
} from './scripts/check-scene-fixtures.mjs';

const scene = () =>
  JSON.parse(readFileSync(resolve(sceneFixtureDirectory, 'scene-twenty.json'), 'utf8'));

test('the committed scene fixtures pass', () => {
  assert.doesNotThrow(checkSceneFixtures);
  assert.deepEqual(sceneFindings(scene()), []);
});

test('the schema refuses a scene that is not twenty units', () => {
  const short = scene();
  short.units.pop();
  assert.equal(sceneValidator()(short), false);
});

test('a scene-v1 roster admits one to twenty pieces and refuses a twenty-first', () => {
  const demo = JSON.parse(
    readFileSync(resolve(sceneFixtureDirectory, 'scene-numbers.json'), 'utf8'),
  );
  const validate = sceneValidator('scene-v1');
  for (const count of [0, 1, 20, 21]) {
    const units = Array.from({ length: count }, () => demo.units[0]);
    assert.equal(validate({ ...demo, units }), count === 1 || count === 20);
  }
  assert.equal(validate({ ...demo, id: 'the-twenty' }), false);
});

test('the schema refuses an unknown field and a role outside the label sets', () => {
  const validate = sceneValidator();
  const extra = scene();
  extra.units[0].behaviour = 'flock';
  assert.equal(validate(extra), false);
  const invented = scene();
  invented.units[0].labels.lifecycle = 'captain';
  assert.equal(validate(invented), false);
});

test('a wrong role count, a repeated id and an overlap are each named', () => {
  const miscounted = scene();
  miscounted.units[0].labels.lifecycle = 'refuter';
  miscounted.units[1].labels.lifecycle = 'refuter';
  assert.ok(sceneFindings(miscounted).some((finding) => finding.includes('refuter')));

  const repeated = scene();
  repeated.units[1].id = repeated.units[0].id;
  assert.ok(sceneFindings(repeated).includes('unit ids repeat'));

  const crowded = scene();
  crowded.units[1].position = crowded.units[0].position;
  assert.ok(sceneFindings(crowded).some((finding) => finding.includes('overlapping')));
});

test('a known outcome carrying field steps validates, and one with a malformed step does not', () => {
  const validate = sceneValidator();
  const walls = JSON.parse(
    readFileSync(resolve(sceneFixtureDirectory, 'walls-known-outcome.json'), 'utf8'),
  );
  assert.ok(
    walls.branchA.some((step) => step.kind === 'field.wall' && step.selection.length === 0),
  );
  assert.equal(validate(walls), true);
  const worded = structuredClone(walls);
  worded.branchA[0].params.thickness = 'thin';
  assert.equal(validate(worded), false);
});

test('bundles pass the import reader with kept trials and fail with unsafe replay settings', async () => {
  const read = (name) => JSON.parse(readFileSync(resolve(sceneFixtureDirectory, name), 'utf8'));
  const value = read('scene-numbers.composition.json');
  const pin = read('trial-known-outcome.json');
  value.composition.steps[1].applyGroup = { schema: 'scene-apply-group-v1', size: 2 };
  value.composition.trials.push({
    id: 'kept',
    sceneId: 'numbers',
    seed: value.composition.seed,
    from: 0,
    frames: pin.frames,
    sampleEvery: pin.sampleEvery,
    focus: pin.focus,
    metrics: pin.metrics,
    branchA: { label: 'before', steps: [] },
    branchB: { label: 'after', steps: value.composition.steps },
    firstDivergenceFrame: pin.firstDivergenceFrame,
  });
  const check = () => checkBundledSceneExports([{ name: 'numbers', sceneId: 'numbers', value }]);
  assert.equal(sceneValidator('scene-v1')(value), true);
  await check();
  const fire = value.composition.steps[0];
  const chance = fire.params['crit-chance'];
  fire.params['crit-chance'] = 101;
  await assert.rejects(check, /scene export reader refused/);
  fire.params['crit-chance'] = chance;
  fire.at = Number.MAX_SAFE_INTEGER;
  await assert.rejects(check, /scene export reader refused/);
});

const loadFixture = (name) =>
  JSON.parse(readFileSync(resolve(sceneFixtureDirectory, name), 'utf8'));

test('a file declaring an unknown schema is refused', () => {
  assert.throws(
    () => checkSceneFixtures((name) => ({ ...loadFixture(name), schema: 'future' })),
    /unknown scene fixture schema/,
  );
});

for (const [id, other] of [
  ['numbers', 'gauntlet'],
  ['gauntlet', 'numbers'],
  ['camp', 'numbers'],
]) {
  test('a different valid outcome cannot stand in for ' + id, () => {
    const substitute = loadFixture(other + '-known-outcome.json');
    assert.throws(
      () =>
        checkSceneFixtures((name) =>
          name === id + '-known-outcome.json' ? substitute : loadFixture(name),
        ),
      /bundled scene id or schema differs from the definition/,
    );
  });
}

test('a seventh course passes without a second registry', () => {
  const copy = loadFixture('scene-courses.json');
  const { from, id: base } = loadFixture('../seventh-course.json');
  let id = base;
  while ([...copy.courses, copy.roll].some((c) => c.id === id)) id += '-extra';
  const source = copy.courses[from];
  copy.courses.push({ ...source, id, scene: { ...source.scene, id } });
  assert.equal(copy.courses.at(-1).id, id);
  assert.doesNotThrow(() => checkCourses(copy));
});

test('the ladder and roll enforce the roster, hand, marks and complete catalog cards', () => {
  const reject = (change, pattern) => {
    const doc = loadFixture('scene-courses.json');
    change(doc.courses[0], doc.roll, doc.courses[1]);
    assert.throws(() => checkCourses(doc), pattern);
  };
  reject((c, _, other) => {
    c.id = other.id;
  }, /duplicate course/);
  reject((c) => {
    c.seeds[1] = c.seeds[0] + 2 ** 32;
  }, /repeated start state/);
  reject((c) => c.runners.push('absent'), /unknown runner/);
  reject((_, roll) => roll.hand.push('not-a-tool'), /unknown rail tool/);
  reject((c) => c.marks.pop(), /marks/);
  reject((c, roll) => roll.marks.push(c.marks[0]), /marks/);
  reject(
    (c, _, door) => c.marks[0].proof.cards.push({ ...door.house.cards[0], toolId: 'aifg-a:127' }),
    /aifg-a:127 outside the hand/,
  );
  reject((_, roll) => {
    roll.house.cards[0].kind = 'wrong';
  }, /wrong kind/);
  reject((c) => {
    c.house.cards[0].at = c.limit + 1;
  }, /past the limit/);
  reject((c) => {
    delete c.marks[1].proof.cards[0].params.heuristic;
  }, /parameter/);
  reject((c) => {
    c.house.cards[0].params.extra = 0;
  }, /parameter/);
  reject((c) => {
    c.house.cards[0].params.heuristic = 4;
  }, /heuristic/);
});
