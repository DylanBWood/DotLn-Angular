import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import { createServer } from 'vite';
import { sceneTransformKinds } from './catalog/check-catalog.mjs';
import { isMain, workspaceRoot } from './source-files.mjs';

export const sceneFixtureDirectory = resolve(
  workspaceRoot,
  'libs/features/scene/src/testing/fixtures',
);

// File identity and choice of validator are independent checks. Each demo contributes a triplet.
const demos = {
  numbers: 'scene-demo-outcome-v1',
  gauntlet: 'scene-demo-outcome-v1',
  camp: 'scene-demo-outcome-v2',
};
const bundles = new Map(
  Object.entries(demos).flatMap(([id, outcome]) => [
    [`scene-${id}.json`, { id, schema: 'scene-v1' }],
    [`scene-${id}.composition.json`, { id, schema: 'scene-composition-v0' }],
    [`${id}-known-outcome.json`, { id, schema: outcome }],
  ]),
);
const fixtureNames = [
  'range-known-outcome.json',
  ...bundles.keys(),
  'scene-twenty.json',
  'cost-table.json',
  'trial-known-outcome.json',
  'walls-known-outcome.json',
];

// The order's fixture default: labels are only labels, but the counts are the contract.
const lifecycleCounts = {
  executor: 8,
  verifier: 4,
  reviewer: 3,
  repairer: 2,
  planner: 1,
  refuter: 1,
  'release-close': 1,
};

const readFixture = (name) =>
  JSON.parse(readFileSync(resolve(sceneFixtureDirectory, name), 'utf8'));

export function sceneValidator(version = 'scene-v0') {
  const ajv = new Ajv2020({ allErrors: true, allowUnionTypes: true });
  const original = readFixture('scene-v0.schema.json');
  if (version === 'scene-v0') return ajv.compile(original);
  if (version !== 'scene-v1') throw new Error('Unknown scene schema');
  ajv.addSchema(original, 'urn:dotln:scene-v0');
  return ajv.compile(readFixture('scene-v1.schema.json'));
}

/** The rules a schema cannot state: unique ids, the role counts and a clear starting field. */
export function sceneFindings(scene) {
  const findings = [];
  const ids = scene.units.map((unit) => unit.id);
  if (new Set(ids).size !== ids.length) findings.push('unit ids repeat');

  const counts = {};
  for (const { labels } of scene.units)
    counts[labels.lifecycle] = (counts[labels.lifecycle] ?? 0) + 1;
  for (const [role, count] of Object.entries(scene.id === 'the-twenty' ? lifecycleCounts : {})) {
    if (counts[role] !== count) findings.push(`expected ${count} ${role} units`);
  }

  scene.units.forEach((unit, index) => {
    const { x, y } = unit.position;
    if (x < 0 || y < 0 || x > scene.field.width || y > scene.field.height)
      findings.push(`${unit.id} starts off the field`);
    for (const other of scene.units.slice(index + 1)) {
      const gap = Math.hypot(x - other.position.x, y - other.position.y);
      if (gap < unit.radius + other.radius)
        findings.push(`${unit.id} starts overlapping ${other.id}`);
    }
  });
  return findings;
}

function railTools() {
  const directory = resolve(workspaceRoot, 'libs/shared/catalog/src/data');
  const tools = ['a', 'b'].flatMap(
    (batch) =>
      JSON.parse(readFileSync(resolve(directory, 'tools-aifg-' + batch + '.json'), 'utf8')).tools,
  );
  return new Map(
    tools
      .filter(
        (tool) =>
          tool.status === 'typed' && sceneTransformKinds.includes(tool.faces.transform.kind),
      )
      .map((tool) => [tool.id, tool.faces.transform]),
  );
}

function checkCard(course, card, tools) {
  const { toolId, kind, params, at } = card;
  const fail = (reason) => {
    throw new Error(course.id + ' card ' + toolId + ' ' + reason);
  };
  if (!course.hand.includes(toolId)) fail('outside the hand');
  const transform = tools.get(toolId);
  if (transform.kind !== kind) fail('wrong kind');
  if (at > course.limit) fail('start past the limit');
  if (Object.keys(params).length !== transform.params.length) fail('wrong parameter count');
  for (const { name, min, max } of transform.params)
    if (!Object.hasOwn(params, name) || params[name] < min || params[name] > max)
      fail('invalid parameter ' + name);
}

export function checkCourses(document) {
  const ajv = new Ajv2020({ allErrors: true, allowUnionTypes: true });
  ajv.addSchema(readFixture('scene-v0.schema.json'), 'urn:dotln:scene-v0');
  ajv.addSchema(readFixture('scene-v1.schema.json'), 'urn:dotln:scene-v1');
  const validate = ajv.compile(readFixture('scene-courses-v1.schema.json'));
  if (!validate(document)) throw new Error('scene-courses.json ' + ajv.errorsText(validate.errors));
  const ids = new Set();
  const tools = railTools();
  for (const course of [...document.courses, document.roll]) {
    if (ids.has(course.id)) throw new Error('duplicate course ' + course.id);
    ids.add(course.id);
    const findings = sceneFindings(course.scene);
    if (findings.length) throw new Error(course.id + ' ' + findings.join(', '));
    // The random stream advances a 32-bit state. Distinct JSON numbers can
    // otherwise produce the same offsets for every runner.
    if (new Set(course.seeds.map((seed) => seed >>> 0)).size !== course.seeds.length)
      throw new Error(course.id + ' repeated start state');
    const roster = new Set(course.scene.units.map((unit) => unit.id));
    for (const id of course.runners)
      if (!roster.has(id)) throw new Error(course.id + ' unknown runner ' + id);
    for (const id of course.hand)
      if (!tools.has(id)) throw new Error(course.id + ' unknown rail tool ' + id);
    for (const setup of [course.house, ...course.marks.map((mark) => mark.proof)])
      for (const card of setup.cards) checkCard(course, card, tools);
  }
}

export function checkSceneFixtures(read = readFixture) {
  const legacy = sceneValidator();
  const demo = sceneValidator('scene-v1');
  const validators = new Map([
    ['scene-v0', legacy],
    ['scene-cost-table-v0', legacy],
    ['scene-known-outcome-v0', legacy],
    ['scene-v1', demo],
    ['scene-composition-v0', demo],
    ['scene-demo-outcome-v1', demo],
    ['scene-demo-outcome-v2', demo],
  ]);
  for (const name of fixtureNames) {
    const fixture = read(name);
    const validate = validators.get(fixture.schema);
    if (!validate) throw new Error(name + ': unknown scene fixture schema');
    if (
      name === 'scene-twenty.json' &&
      (fixture.id !== 'the-twenty' || fixture.schema !== 'scene-v0')
    )
      throw new Error('The Twenty must declare its original roster and schema.');
    const expected = bundles.get(name);
    if (expected) {
      const id = fixture.id ?? fixture.sceneId ?? fixture.composition?.sceneId;
      if (expected.schema !== fixture.schema || expected.id !== id)
        throw new Error(name + ': bundled scene id or schema differs from the definition');
    } else if (validate !== legacy) throw new Error(name + ': expected original fixture schema');
    if (!validate(fixture)) {
      const locations = validate.errors.map(
        ({ instancePath, keyword }) => `${instancePath}: ${keyword}`,
      );
      throw new Error(`${name}: schema validation failed: ${locations.join('; ')}`);
    }
    const findings = ['scene-v0', 'scene-v1'].includes(fixture.schema)
      ? sceneFindings(fixture)
      : [];
    if (findings.length) throw new Error(`${name}: ${findings.join('; ')}`);
    console.log(`PASS ${name}: ${fixture.schema}`);
  }
  checkCourses(read('scene-courses.json'));
  console.log('PASS scene-courses.json: scene-courses-v1');
}

/** Load the same TypeScript reader the shelf and the import control use, with workspace aliases. */
export async function checkBundledSceneExports(
  bundles = fixtureNames
    .filter((name) => name.endsWith('.composition.json'))
    .map((name) => {
      const definition = readFixture(name.replace('.composition.json', '.json'));
      return { name, sceneId: definition.id, value: readFixture(name) };
    }),
) {
  const server = await createServer({
    root: workspaceRoot,
    configFile: false,
    logLevel: 'silent',
    resolve: { tsconfigPaths: true },
    server: { middlewareMode: true, watch: null, hmr: false },
  });
  try {
    const { readSceneExport } = await server.ssrLoadModule(
      '/libs/features/scene-data-access/src/lib/stored-scene.ts',
    );
    for (const { name, sceneId, value } of bundles) {
      if (readSceneExport(value, sceneId) === null)
        throw new Error(name + ': scene export reader refused the bundled composition');
    }
  } finally {
    await server.close();
  }
}

if (isMain(import.meta.url)) {
  try {
    checkSceneFixtures();
    await checkBundledSceneExports();
  } catch (error) {
    console.error(`FAIL scene fixture validation: ${error.message}`);
    process.exitCode = 1;
  }
}
