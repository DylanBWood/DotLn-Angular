import { type Card, type Course, judgeSetup, type Setup } from '@dotln-angular/scene-engine';

import { loadRailTools } from '../../../testing/src/lib/rail-tools';
import file from '../../testing/fixtures/scene-courses.json';
import { defaultParams, paramChoices, type SceneTool } from '../mappers/tool-mapper';
import { ladderOf, playable } from './ladder';

let tools: SceneTool[];
beforeAll(async () => {
  tools = await loadRailTools();
});

function rail(id: string) {
  const tool = tools.find((t) => t.id === id);
  if (!tool) throw new Error('No such rail tool ' + id);
  return tool;
}
function card(toolId: string, patch: Card['params'] = {}, at = 0): Card {
  const { transform } = rail(toolId).faces;
  return { toolId, kind: transform.kind, params: { ...defaultParams(transform), ...patch }, at };
}

// Priority needs a tie to break. The long whiskers put the screens within reach.
// On the needles, try a path after a column has carried the group through both gaps.
const settings: Record<string, Card['params']> = {
  'aifg-a:149': { 'avoidance-priority': 2 },
  'under-fire/aifg-a:137': { 'look-ahead': 20, 'whisker-angle': 60 },
  'two-needles/aifg-a:125': { 'wander-weight': 0.2 },
  'two-needles/aifg-a:177': { pattern: 2 },
};
const latePaths = ['aifg-a:222', 'aifg-a:127', 'aifg-a:129', 'aifg-a:254'];

function include(base: Setup, tool: Card): Setup {
  return base.some((c) => c.toolId === tool.toolId)
    ? base.map((c) => (c.toolId === tool.toolId ? tool : c))
    : [...base, tool];
}
function candidate(course: Course, id: string): Setup {
  const house = course.house.cards;
  const tool = card(id, settings[course.id + '/' + id] ?? settings[id]);
  if (course.id !== 'two-needles' || id === 'aifg-a:177') return include(house, tool);
  const free = house.slice(1);
  if (!latePaths.includes(id)) return include(free, tool);
  const column = [...free, card('aifg-a:177', { pattern: 2 })];
  return [
    ...column,
    ...(id === 'aifg-a:222' ? [] : [card('aifg-a:222', {}, 900)]),
    { ...tool, at: 900 },
  ];
}

for (const course of ladderOf(file).courses) {
  const memo = new Map<string, number | null>();
  function price(setup: Setup) {
    const key = JSON.stringify(setup);
    if (!memo.has(key)) {
      expect(playable(course, tools, setup), key).toBe(true);
      memo.set(key, judgeSetup(course, setup).figure);
    }
    return memo.get(key) ?? null;
  }

  for (const id of course.hand) {
    it(
      'live card and knobs ' + course.id + ' ' + id,
      () => {
        const specs = rail(id).faces.transform.params;
        const witnesses = new Map<string, string>();
        const describe = (deck: Setup) =>
          deck.map((c) => c.toolId + '@' + c.at + JSON.stringify(c.params)).join(' ');
        let live: string | undefined;
        const cases = [candidate(course, id), include(course.house.cards, card(id))];
        for (const setup of cases) {
          const other = price(setup.filter((c) => c.toolId !== id));
          const initial = price(setup);
          if (initial !== null && initial !== other) live ??= describe(setup);
          for (const spec of specs) {
            const values = new Set([
              spec.min,
              spec.max,
              spec.default,
              ...paramChoices(spec).map((c) => c.value),
            ]);
            for (const value of values) {
              if (live && witnesses.has(spec.name)) break;
              const next = setup.map((c) =>
                c.toolId !== id ? c : { ...c, params: { ...c.params, [spec.name]: value } },
              );
              const result = price(next);
              if (result !== null && result !== other) live ??= describe(next);
              if (result !== initial && !witnesses.has(spec.name)) {
                const start = setup.find((c) => c.toolId === id)?.params[spec.name];
                witnesses.set(
                  spec.name,
                  spec.name +
                    ' ' +
                    start +
                    ' → ' +
                    value +
                    ' on setup ' +
                    (cases.indexOf(setup) + 1),
                );
              }
            }
          }
          if (live && witnesses.size === specs.length) break;
        }
        expect(
          live,
          'Dead card ' + id + ' on ' + course.id + ' in ' + cases.map(describe),
        ).toBeDefined();
        for (const spec of specs) {
          expect
            .soft(
              witnesses.has(spec.name),
              'Dead knob ' +
                id +
                ' ' +
                spec.name +
                ' on ' +
                course.id +
                ' in ' +
                cases.map(describe),
            )
            .toBe(true);
        }
        console.info(course.id, id, 'live', live, 'setups', cases.map(describe), [
          ...witnesses.values(),
        ]);
      },
      30000,
    );
  }
}
