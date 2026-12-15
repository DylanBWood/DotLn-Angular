import { TestBed } from '@angular/core/testing';

import { provideDotlnI18nTestKit } from '@dotln-angular/i18n/testing';

import en from '../../../testing/src/lib/scene-en.json';
import file from '../../testing/fixtures/scene-courses.json';
import { ladderOf } from '../courses/ladder';
import type { CourseView } from '../facades/course.facade';
import { knobLabels } from '../facades/scene-labels';
import { curveOf, type Knob, marksOf } from '../mappers/course-mapper';
import type {
  GeometryRowView,
  InstrumentView,
  LogView,
  TransportView,
  UnitRowView,
} from '../models/scene-view-model';
import { AttemptTransport } from './attempt-transport/attempt-transport';
import { CourseLadder } from './course-ladder/course-ladder';
import { FigureBoard } from './figure-board/figure-board';
import { GeometryList, type ShapeEdit } from './geometry-list/geometry-list';
import { InstrumentStrip } from './instrument-strip/instrument-strip';
import { KnobDeck } from './knob-deck/knob-deck';
import { RunnerList } from './runner-list/runner-list';
import { ToolLog } from './tool-log/tool-log';
import { ToolboxRail } from './toolbox-rail/toolbox-rail';
import { UnitInspector } from './unit-inspector/unit-inspector';
import { UnitList } from './unit-list/unit-list';

function render<T>(component: new () => T, inputs: Record<string, unknown>) {
  TestBed.configureTestingModule({
    imports: [component],
    providers: [...provideDotlnI18nTestKit({ langs: { en } }).providers],
  });
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  return {
    fixture,
    element: fixture.nativeElement as HTMLElement,
    instance: fixture.componentInstance,
  };
}

const row: UnitRowView = {
  id: 'unit-01',
  label: 'executor',
  colour: 'var(--dotln-role-executor)',
  position: 'north',
  speed: 'still',
  activity: 'idle',
  hits: 0,
  route: null,
  selected: false,
};

const transport: TransportView = {
  seed: 7,
  frameNo: 12,
  playing: false,
  feel: false,
  selected: 0,
  units: 20,
  labelSet: 'lifecycle',
  canSave: false,
  canCompare: false,
};

const reading: InstrumentView = {
  id: 'cohesionRadius',
  label: 'Cohesion radius',
  value: '12.0',
  unit: 'distance',
  known: true,
  points: '0,0 1,1',
};

const log: LogView = { steps: [], compositions: [], kept: 0, exported: null, canSave: false };

describe('the unit list', () => {
  it('reads two same-tick amounts, the critical word and remaining health', () => {
    const contacts = [
      { tick: 6, amount: 10, critical: false },
      { tick: 6, amount: 20, critical: true },
    ];
    const { element } = render(UnitList, {
      rows: [{ ...row, contacts, health: { current: 70, maximum: 100 } }],
    });
    expect([...element.querySelectorAll('[data-hit]')].map((el) => el.textContent.trim())).toEqual([
      'Frame 6 · 10 damage',
      'Frame 6 · Critical hit · 20 damage',
    ]);
    expect(element.querySelector('[data-unit-health]')?.textContent).toContain('Health 70 of 100');
  });
  it('names a critical contact with zero damage in the text row', () => {
    const { element } = render(UnitList, {
      rows: [{ ...row, contacts: [{ tick: 9, amount: 0, critical: true }] }],
    });
    expect(element.querySelector('[data-hit]')?.textContent).toContain('Critical hit · 0 damage');
  });

  it('reads a unit by role, state and id, and reports a toggle', () => {
    const { element, instance } = render(UnitList, { rows: [row] });
    const toggled: string[] = [];
    instance.toggled.subscribe((id) => toggled.push(id));
    expect(element.querySelector('li')?.textContent).toContain('executor');
    expect(element.querySelector('li')?.textContent).toContain('north · still · idle');
    element.querySelector('input')?.click();
    expect(toggled).toEqual(['unit-01']);
  });

  it('offers nine keyboard places for the objective and says where it stands', () => {
    const point = { x: 1, y: 2 };
    const { element, instance } = render(UnitList, {
      rows: [],
      objective: 'centre',
      regions: [{ id: 'centre', label: 'centre', point }],
    });
    const placed: unknown[] = [];
    instance.objectivePlaced.subscribe((value) => placed.push(value));
    expect(element.querySelector('legend')?.textContent).toContain('Objective: centre');
    element.querySelector<HTMLButtonElement>('fieldset button')?.click();
    expect(placed).toEqual([point]);
  });
});

describe('the instrument strip', () => {
  it('shows the transport and each figure', () => {
    const { element } = render(InstrumentStrip, { instruments: [reading], transport });
    expect(element.textContent).toContain('Frame 12');
    expect(element.textContent).toContain('Seed 7');
    expect(element.textContent).toContain('All 20 units');
    expect(element.querySelector('[data-metric="cohesionRadius"] .figure')?.textContent).toBe(
      '12.0',
    );
    expect(element.querySelector('polyline')?.getAttribute('points')).toBe('0,0 1,1');
  });

  it('offers Pause while playing and keeps Step out of the way', () => {
    const { element } = render(InstrumentStrip, {
      instruments: [],
      transport: { ...transport, playing: true },
    });
    expect(element.querySelector('[data-transport="pause"]')).not.toBeNull();
    expect(element.querySelector('[data-transport="play"]')).toBeNull();
    expect(
      element.querySelector<HTMLButtonElement>('[data-transport="step"] button')?.disabled,
    ).toBe(true);
  });
});

describe('the toolbox rail', () => {
  it('says when the catalog cannot be read, and offers another go', () => {
    const { element, instance } = render(ToolboxRail, { rail: { status: 'failed', groups: [] } });
    let retried = 0;
    instance.retried.subscribe(() => (retried += 1));
    expect(element.textContent).toContain('could not be read');
    element.querySelector<HTMLButtonElement>('button')?.click();
    expect(retried).toBe(1);
  });

  it('reports the tool and pattern pressed', () => {
    const tool = {
      id: 'aifg-a:177' as const,
      title: 'Two-level',
      colour: 'var(--dotln-work-aifg)',
      chosen: false,
      patterns: [{ value: 2, label: 'Column', chosen: false }],
    };
    const { element, instance } = render(ToolboxRail, {
      rail: { status: 'ready', groups: [{ id: 'form', label: 'Form', tools: [tool] }] },
    });
    const chosen: unknown[] = [];
    instance.chosen.subscribe((choice) => chosen.push(choice));
    element.querySelector<HTMLButtonElement>('[data-tool-id]')?.click();
    element.querySelector<HTMLButtonElement>('[data-pattern]')?.click();
    expect(chosen).toEqual([{ id: tool.id }, { id: tool.id, pattern: 2 }]);
  });
});

describe('the inspector', () => {
  it('prompts for the next move when no tool is chosen', () => {
    const empty = render(UnitInspector, { tool: null });
    expect(empty.element.textContent).toContain('Drag round some units');
  });

  it('names a refusal and its kind', () => {
    const { element } = render(UnitInspector, {
      tool: null,
      refusal: { code: 'uninterpreted', kind: 'ground.influence', reason: 'x' },
    });
    expect(element.querySelector('[role="alert"]')?.textContent).toContain('ground.influence');
  });
});

describe('the tool log', () => {
  it('invites a first step, and offers Clear once there is one', () => {
    const empty = render(ToolLog, { log });
    expect(empty.element.textContent).toContain('No steps yet');
    expect(empty.element.querySelector('.clear')).toBeNull();
    empty.fixture.componentRef.setInput('log', {
      ...log,
      canSave: true,
      steps: [{ at: 3, title: 'Flocking', units: 12, repeats: 1, afterFork: true }],
    });
    empty.fixture.detectChanges();
    expect(empty.element.querySelector('.clear')).not.toBeNull();
    expect(empty.element.textContent).toContain('forked here');
    expect(empty.element.textContent).toContain('frame 3 · 12 units');
  });

  it('opens a saved composition', () => {
    const { element, instance } = render(ToolLog, {
      log: {
        ...log,
        compositions: [{ id: 'c1', title: 'Flocking', steps: 1, trials: 0, note: 'kept' }],
      },
    });
    const opened: string[] = [];
    instance.opened.subscribe((id) => opened.push(id));
    element.querySelector<HTMLButtonElement>('[data-composition-id] button')?.click();
    expect(opened).toEqual(['c1']);
    expect(element.textContent).toContain('kept');
  });
});

describe('the list of walls and obstacles', () => {
  const obstacle: GeometryRowView = {
    shape: 2,
    kind: 'obstacle',
    values: [
      { name: 'x', value: 30, label: 'x', min: null },
      { name: 'y', value: 60, label: 'y', min: null },
      { name: 'radius', value: 3, label: 'radius', min: 0 },
    ],
  };

  it('sends a changed number on, and puts back one the engine cannot take', () => {
    const { element, instance } = render(GeometryList, { shapes: [obstacle] });
    const edits: ShapeEdit[] = [];
    instance.edited.subscribe((edit) => edits.push(edit));
    const radius = element.querySelector<HTMLInputElement>('[data-value="radius"]');
    if (!radius) throw new Error('The radius field is missing.');
    expect(radius.min).toBe('0');
    expect(element.querySelector<HTMLInputElement>('[data-value="x"]')?.hasAttribute('min')).toBe(
      false,
    );
    radius.value = '-0.5';
    radius.dispatchEvent(new Event('change'));
    expect(edits).toEqual([]);
    expect(radius.value).toBe('3');
    radius.value = '2';
    radius.dispatchEvent(new Event('change'));
    expect(edits).toEqual([{ shape: 2, change: { name: 'radius', value: 2 } }]);
  });
});

const course = ladderOf(file).courses[0];
const knob: Knob = {
  index: 0,
  name: 'slow-radius',
  numeric: false,
  min: 1,
  max: 50,
  step: 0.49,
  default: 10,
  value: 10,
  choices: [],
};
const model = {
  course,
  roll: null,
  tick: 180,
  seed: 2,
  deck: [{ id: 'test', title: 'Arrive', knobs: [knob] }],
  hand: [],
  entries: [],
  spark: '',
  entry: { confirmed: 9, house: 12, marks: marksOf(course, 9, 12) },
  field: {
    length: 180,
    result: {
      tick: 60,
      runners: [
        { id: 'first', touches: 2, activity: 'arrived' },
        { id: 'second', touches: 1, activity: 'down' },
      ],
    },
    judgment: {
      figure: 8.5,
      covered: 2,
      parts: [
        { key: 'seconds', amount: 5, cost: 1 },
        { key: 'touches', amount: 1, cost: 1 },
        { key: 'down', amount: 0.5, cost: 5 },
      ],
    },
    chips: course.seeds.map((seed) => ({ seed, figure: [8, 9][seed - 1] })),
    failed: [],
  },
} as unknown as CourseView;

function showSamples(values: (number | null)[]) {
  const curve = curveOf(
    knob,
    values.map((figure, i) => ({ figure, value: 1 + i * 0.49 })),
  );
  return render(KnobDeck, { model: { ...model, curve } });
}

describe('course controls', () => {
  it('shows a curve with two gaps, marks the lowest and counts gaps in the text', () => {
    const { element } = showSamples([8, null, 7, 9, null, 10]);
    expect(element.querySelectorAll('.curve circle.low')).toHaveLength(1);
    expect(element.querySelectorAll('.curve line:not(.dot)')).toHaveLength(1);
    expect(element.textContent).toContain('Lowest 7.00 at 1.98');
    expect(element.textContent).toContain('Gaps 2');
    expect(element.querySelectorAll('.curve tbody tr')).toHaveLength(6);
  });

  it('explains a curve with no figure at any sample', () => {
    const { element } = showSamples([null, null, null]);
    expect(element.querySelector('.reading')?.textContent).toContain(
      'None of the sampled values gives a figure',
    );
    expect(element.querySelector('.low')).toBeNull();
  });

  it('names a level curve without implying anything beyond its samples', () => {
    const { element } = showSamples([2, 2, 2]);
    expect(element.querySelector('.reading')?.textContent).toContain(
      'All sampled values give 2.00',
    );
  });

  it('sends input before change and restores an off-step default by number', () => {
    const { element, instance, fixture } = render(KnobDeck, { model });
    const input = vi.fn(),
      change = vi.fn();
    instance.preview.subscribe(input);
    instance.committed.subscribe(change);
    const slider = element.querySelector('input');
    if (!slider) throw new Error('Slider missing');
    expect(element.querySelector('output')?.textContent).toBe('10');
    slider.value = '1.49';
    slider.dispatchEvent(new Event('input'));
    expect(input).toHaveBeenCalledWith({ index: 0, name: knob.name, value: 1.49 });
    expect(change).not.toHaveBeenCalled();
    slider.dispatchEvent(new Event('change'));
    expect(change).toHaveBeenCalledWith({ index: 0, name: knob.name, value: 1.49 });
    fixture.componentRef.setInput('model', {
      ...model,
      deck: [{ ...model.deck[0], knobs: [{ ...knob, value: 1.49 }] }],
    });
    fixture.detectChanges();
    expect(element.querySelector('output')?.textContent).toBe('1.49');
    element.querySelector<HTMLButtonElement>('.reset')?.click();
    expect(change).toHaveBeenLastCalledWith({ index: 0, name: knob.name, value: 10 });
  });

  it('keeps an unfamiliar knob visible while its previous score is on screen', () => {
    const { element } = render(FigureBoard, {
      model: {
        ...model,
        field: {
          ...model.field,
          behind: true,
          edit: { index: 1, name: 'terrain-cost-multiplier', value: 2 },
        },
      },
    });
    expect(element.querySelector('.detail')?.textContent).toContain(
      'Showing terrain-cost-multiplier at 2',
    );
  });

  it('connects every supplied knob translation to a display label', () => {
    render(KnobDeck, { model });
    const labels = TestBed.runInInjectionContext(knobLabels);
    expect(Object.fromEntries(Object.entries(labels).map(([key, read]) => [key, read()]))).toEqual(
      en.scene.courses.knobs,
    );
  });

  it('offers the inspector number control for a cost and rejects an invalid step', () => {
    const cost = { ...knob, numeric: true, name: 'cost.assignment', min: 0, max: 10, step: 1 };
    const { element, instance } = render(KnobDeck, {
      model: { ...model, deck: [{ ...model.deck[0], knobs: [cost] }] },
    });
    const input = element.querySelector<HTMLInputElement>('input[type="number"]');
    if (!input) throw new Error('Cost missing');
    const preview = vi.fn(),
      commit = vi.fn();
    instance.preview.subscribe(preview);
    instance.committed.subscribe(commit);
    const cancel = vi.fn();
    instance.cancelled.subscribe(cancel);
    input.value = '3.5';
    input.dispatchEvent(new Event('input'));
    expect(preview).not.toHaveBeenCalled();
    input.value = '4';
    input.dispatchEvent(new Event('input'));
    input.value = '4.5';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('change'));
    expect(cancel).toHaveBeenCalledOnce();
    expect(commit).not.toHaveBeenCalled();
    input.value = '4';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('change'));
    for (const changed of [preview, commit])
      expect(changed).toHaveBeenCalledWith({ index: 0, name: cost.name, value: 4 });
  });

  it('treats named choices as one group with one selected default', () => {
    const value = {
      ...knob,
      name: 'falloff',
      value: 2,
      choices: [
        { name: 'linear', value: 1 },
        { name: 'inverse square', value: 2 },
      ],
    };
    const { element, instance } = render(KnobDeck, {
      model: { ...model, deck: [{ ...model.deck[0], knobs: [value] }] },
    });
    const inputs = [
      ...element.querySelectorAll<HTMLInputElement>('[role="radiogroup"] input[type="radio"]'),
    ];
    expect(inputs.map((i) => i.checked)).toEqual([false, true]);
    expect(inputs[0].name).toBe(inputs[1].name);
    const committed = vi.fn();
    instance.committed.subscribe(committed);
    inputs[0].click();
    expect(committed).toHaveBeenCalledWith({ index: 0, name: 'falloff', value: 1 });
  });

  it('reads the figure, three parts, sample size and each seed figure', () => {
    const { element, instance } = render(FigureBoard, { model });
    expect(element.querySelector('[data-figure]')?.textContent).toContain('8.50');
    expect(element.textContent).toContain('-0.50 vs best');
    expect(element.textContent).toContain('2 / 5 starts');
    expect([...element.querySelectorAll('[data-part]')].map((el) => el.textContent)).toEqual([
      '5',
      '1',
      '0.5',
    ]);
    expect(
      [...element.querySelectorAll('[data-start]')].map((el) => [
        el.getAttribute('data-start'),
        el.querySelector('.seed')?.textContent,
        el.textContent?.slice(el.querySelector('.seed')?.textContent?.length).trim(),
      ]),
    ).toEqual([
      ['1', 'Start 1', '8.00'],
      ['2', 'Start 2', '9.00'],
      ['3', 'Start 3', '…'],
      ['4', 'Start 4', '…'],
      ['5', 'Start 5', '…'],
    ]);
    const chosen = vi.fn();
    instance.chosen.subscribe(chosen);
    element.querySelector<HTMLButtonElement>('[data-start="2"]')?.click();
    expect(chosen).toHaveBeenCalledWith(2);
  });

  it('already names a failed third seed and the blocked runners while two are waiting', () => {
    const { element } = render(FigureBoard, {
      model: {
        ...model,
        field: {
          ...model.field,
          judgment: { ...model.field?.judgment, figure: null, covered: 3 },
          failed: [{ seed: 3, counts: { blocked: 20 } }],
        },
      },
    });
    expect(element.textContent).toContain('No figure');
    expect(element.textContent).toContain('3 / 5 starts');
    expect(element.textContent).toContain('Start 3');
    expect(element.textContent).toContain('20 blocked');
  });

  it('spans held time and marks the shorter end', () => {
    const { element, instance } = render(AttemptTransport, { model });
    expect(element.textContent).toContain('End 1.00 s · tick 60');
    const scrub = vi.fn();
    instance.scrubbed.subscribe(scrub);
    const range = element.querySelector('input');
    if (!range) throw new Error('No playhead');
    expect(range.max).toBe('180');
    range.value = '80';
    range.dispatchEvent(new Event('input'));
    expect(scrub).toHaveBeenCalledWith(80);
  });

  it('lists touches and final activity for each runner', () => {
    const { element } = render(RunnerList, { result: model.field?.result });
    expect(
      [...element.querySelectorAll('tbody tr')].map((row) =>
        [...row.children].map((cell) => cell.textContent?.trim()),
      ),
    ).toEqual([
      ['first', '2', 'arrived'],
      ['second', '1', 'down'],
    ]);
  });

  it('uses a distinct selection for a roll with the same id as a listed course', () => {
    const entry = { ...model.entry, id: 'roll-17', name: 'scene.courses.names.roll' };
    const { element } = render(CourseLadder, {
      model: { ...model, roll: 17, course: { ...course, id: entry.id }, entries: [entry] },
    });
    expect(element.querySelector('[aria-current="page"]')).toBeNull();
  });

  it('shows all three marks, a saved claim and the confirmed best', () => {
    const entries = ladderOf(file)
      .courses.slice(0, 2)
      .map((c, i) => ({
        ...model.entry,
        id: c.id,
        name: 'scene.courses.names.' + c.id,
        confirming: i === 0,
        best: { figure: 6 },
      }));
    const { element } = render(CourseLadder, { model: { ...model, entries } });
    expect(element.querySelectorAll('.marks [role="img"]')).toHaveLength(6);
    expect(element.textContent).toContain('Confirming 6.00');
    expect(element.textContent).toContain('9.00');
  });
});
