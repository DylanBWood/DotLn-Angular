import { eventWindow, type HitEvent } from '@dotln-angular/scene-engine';
import { createSimulation, frameOf, runBranch } from '@dotln-angular/scene-engine';
import { createTestScene, createTestUnit } from '@dotln-angular/scene-engine/testing';

import { sceneDemos } from '../../providers/provide-scene-feature';
import {
  boxesMeet,
  criticalSizeFactor,
  criticalStayFactor,
  defaultLabelOptions,
  floatingLabels,
  labelBounds,
  labelOptionsForScale,
  visibleHit,
} from './floating-labels';

const frame = frameOf(
  createSimulation(createTestScene(['a', 'b', 'c'].map((id) => createTestUnit(id)))),
);
const volley: HitEvent[] = frame.units.map(({ id }, i) => ({
  kind: 'hit',
  unitId: id,
  tick: 3,
  position: { x: 40 + i * 0.35, y: 30 },
  amount: 10,
  critical: i === 1,
}));
const labels = (placement: 'mixed' | 'push' | 'overlap', frameNo = 3) =>
  floatingLabels({ ...frame, frameNo, events: volley }, { ...defaultLabelOptions, placement });

it('keeps boxes across nearby targets apart under push on every frame of a volley', () => {
  expect(labels('push')).toHaveLength(3);
  for (let tick = 3; tick < 3 + eventWindow; tick++) {
    const shown = labels('push', tick);
    expect(
      shown.some((label, index) => shown.slice(index + 1).some((other) => boxesMeet(label, other))),
    ).toBe(false);
  }
});

it('overlaps ordinary labels and protects every critical box in mixed placement', () => {
  const a = labels('overlap');
  expect(boxesMeet(a[0], a[1])).toBe(true);
  const mixed = labels('mixed');
  expect(boxesMeet(mixed[0], mixed[2])).toBe(true);
  expect([mixed[0], mixed[2]].every((label) => !boxesMeet(label, mixed[1]))).toBe(true);
  expect(labels('mixed')).toEqual(mixed);
  expect(mixed[1].height / mixed[0].height).toBeCloseTo(criticalSizeFactor);
});

it('keeps crowded contacts readable at the top corners of the field', () => {
  for (const x of [0, frame.field.width]) {
    const hits = volley.map((event) => ({ ...event, position: { x, y: 1 } }));
    const labels = floatingLabels(
      { ...frame, frameNo: 3, events: hits },
      { ...defaultLabelOptions, placement: 'push' },
    );
    expect(
      labels.every(
        (label) => label.y >= 0 && label.x >= 0 && label.x + label.width <= frame.field.width,
      ),
    ).toBe(true);
    expect(
      labels.every((label, index) =>
        labels.slice(0, index).every((other) => !boxesMeet(label, other)),
      ),
    ).toBe(true);
  }
});

it('fits readable boxes to a phone and keeps the size control proportional', () => {
  const atScale = (scale: number, size: number) =>
    labelOptionsForScale({ ...defaultLabelOptions, size }, scale).size * scale;
  expect(atScale(2, defaultLabelOptions.size)).toBe(12);
  expect(atScale(2, 4)).toBeCloseTo((12 * 4) / defaultLabelOptions.size);
  expect(labelOptionsForScale(defaultLabelOptions, 9)).toBe(defaultLabelOptions);
});

it('places a critical label through the last tick of the longest stay', () => {
  const options = { ...defaultLabelOptions, stay: labelBounds.maxStay };
  const duration = Math.ceil(options.stay * criticalStayFactor);
  expect(duration).toBeLessThanOrEqual(eventWindow);
  for (let age = 0; age <= duration; age++) {
    const shown = floatingLabels({ ...frame, frameNo: 3 + age, events: volley }, options);
    expect(shown.filter(({ critical }) => critical)).toHaveLength(age < duration ? 1 : 0);
    expect(shown.filter(({ critical }) => !critical)).toHaveLength(age < options.stay ? 2 : 0);
  }
});

it.each(sceneDemos)(
  'keeps crowded phone labels in the field for the entire $shelf demo',
  (demo) => {
    const states = runBranch(
      { ...demo.definition, seed: demo.composition.seed },
      demo.composition.steps,
      300,
    );
    for (const placement of ['mixed', 'push'] as const) {
      const opts = labelOptionsForScale(
        { placement, stay: labelBounds.maxStay, size: labelBounds.maxSize },
        360 / demo.definition.field.width,
      );
      for (const state of states) {
        const frame = frameOf(state);
        const shown = floatingLabels(frame, opts);
        expect(shown).toHaveLength(
          frame.events.filter((event) => visibleHit(event, frame.frameNo, opts)).length,
        );
        expect(
          shown.every(
            (box) =>
              box.x >= 0 &&
              box.y >= 0 &&
              box.x + box.width <= frame.field.width + 1e-8 &&
              box.y + box.height <= frame.field.height + 1e-8,
          ),
        ).toBe(true);
        expect(
          shown.every((box, i) =>
            shown
              .slice(0, i)
              .every(
                (earlier) =>
                  (placement === 'mixed' && !box.critical && !earlier.critical) ||
                  !boxesMeet(box, earlier),
              ),
          ),
        ).toBe(true);
      }
    }
  },
);

it('fits an exhausted field at one scale while keeping the first amount at its contact', () => {
  const events = Array.from({ length: 30 }, (_, index) => ({
    ...volley[0],
    position: { x: 8, y: 5 },
    amount: 10,
    critical: index % 2 === 0,
  }));
  const shown = floatingLabels(
    { ...frame, field: { width: 12, height: 8 }, frameNo: 3, events },
    { ...defaultLabelOptions, placement: 'push' },
  );
  expect(shown).toHaveLength(events.length);
  expect(shown[0].x + shown[0].width / 2).toBeCloseTo(8);
  expect(shown[0].height / shown[1].height).toBeCloseTo(criticalSizeFactor);
  expect(
    shown.every(
      (box, i) =>
        box.x >= 0 &&
        box.y >= 0 &&
        box.x + box.width <= 12 &&
        box.y + box.height <= 8 &&
        shown.slice(0, i).every((other) => !boxesMeet(box, other)),
    ),
  ).toBe(true);
});

it('keeps the oldest amount over the struck piece in a sustained Numbers volley on a phone', () => {
  const demo = sceneDemos.find((entry) => entry.shelf === 'numbers');
  assert.isDefined(demo);
  const steps = demo.composition.steps.map((step) => ({
    ...step,
    params: { ...step.params, rate: 12, damage: 1, 'crit-chance': 100 },
  }));
  const state = runBranch({ ...demo.definition, seed: demo.composition.seed }, steps, 232).at(-1);
  assert.isDefined(state);
  const frame = frameOf(state);
  const options = labelOptionsForScale({ size: 4, stay: 120, placement: 'push' }, 3);
  const earliest = frame.events
    .filter((event) => visibleHit(event, frame.frameNo, options))
    .sort((a, b) => a.tick - b.tick || a.unitId.localeCompare(b.unitId))[0];
  const shown = floatingLabels(frame, options);
  expect(shown.length).toBeGreaterThan(80);
  expect(shown[0].x + shown[0].width / 2).toBeCloseTo(earliest.position.x);
  expect(shown.every((box, i) => shown.slice(0, i).every((other) => !boxesMeet(box, other)))).toBe(
    true,
  );
});
