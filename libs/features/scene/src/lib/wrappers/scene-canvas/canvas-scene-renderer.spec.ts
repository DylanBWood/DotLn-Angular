import { createSimulation, frameOf } from '@dotln-angular/scene-engine';
import { createTestScene, createTestUnit } from '@dotln-angular/scene-engine/testing';

import type { SceneLayerId } from '../../models/scene-view-model';
import { CanvasSceneRenderer } from './canvas-scene-renderer';
import { paintErrands } from './errand-painter';
import { paintLabels } from './label-painter';
import { paintNeeds } from './needs-painter';
import { paintProps } from './prop-painter';
import { paintVitals } from './vitals-painter';

vi.mock('./errand-painter', () => ({ paintErrands: vi.fn() }));
vi.mock('./prop-painter', () => ({ paintProps: vi.fn() }));
vi.mock('./needs-painter', () => ({ paintNeeds: vi.fn() }));
vi.mock('./label-painter', () => ({ paintLabels: vi.fn() }));
vi.mock('./vitals-painter', () => ({ paintVitals: vi.fn() }));

it('calls only the enabled painter when numbers and health are switched independently', () => {
  const context = {
    setTransform: vi.fn(),
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    setLineDash: vi.fn(),
  } as unknown as CanvasRenderingContext2D;
  const enabled = new Set<SceneLayerId>(['health']);
  const renderer = new CanvasSceneRenderer(document.createElement('canvas'), context, {
    styles: () => [],
    motion: () => false,
    layers: () => enabled,
  });
  const frame = frameOf(createSimulation(createTestScene([])));
  renderer.draw(frame, []);
  expect(paintLabels).not.toHaveBeenCalled();
  expect(paintVitals).toHaveBeenCalledTimes(1);
  enabled.clear();
  enabled.add('numbers');
  renderer.draw(frame, []);
  expect(paintLabels).toHaveBeenCalledTimes(1);
  expect(paintVitals).toHaveBeenCalledTimes(1);
});

it('paints props with needs and errands switched independently', () => {
  vi.clearAllMocks();
  const context = new Proxy({} as CanvasRenderingContext2D, { get: () => vi.fn() });
  const enabled = new Set<SceneLayerId>(['errands']);
  const renderer = new CanvasSceneRenderer(document.createElement('canvas'), context, {
    styles: () => [],
    motion: () => false,
    layers: () => enabled,
  });
  const frame = frameOf(createSimulation(createTestScene([])));
  renderer.draw(frame, []);
  expect(paintNeeds).not.toHaveBeenCalled();
  expect(paintErrands).toHaveBeenCalledTimes(1);
  enabled.clear();
  enabled.add('needs');
  renderer.draw(frame, []);
  expect(paintNeeds).toHaveBeenCalledTimes(1);
  expect(paintErrands).toHaveBeenCalledTimes(1);
  expect(paintProps).toHaveBeenCalledTimes(2);
});

it('paints a different field at the same tick exactly as a fresh renderer would', () => {
  const paintLog: unknown[][] = [];
  const context = new Proxy({} as CanvasRenderingContext2D, {
    get:
      (_target, name) =>
      (...args: unknown[]) => {
        paintLog.push([name, ...args]);
      },
  });
  const make = () => {
    const renderer = new CanvasSceneRenderer(document.createElement('canvas'), context, {
      styles: () => [],
      motion: () => true,
    });
    renderer.resize(360, 240, 1);
    return renderer;
  };
  const frameAt = (x: number) =>
    frameOf(createSimulation(createTestScene([createTestUnit('one', { position: { x, y: 20 } })])));
  const older = frameAt(10);
  const next = { ...frameAt(70), frameNo: 2, objective: { x: 20, y: 20 } };
  const reused = make();
  reused.draw({ ...older, frameNo: 1, objective: next.objective }, []);
  reused.draw({ ...frameAt(12), field: older.field, frameNo: 2, objective: next.objective }, []);
  paintLog.length = 0;
  reused.draw(next, []);
  const switched = [...paintLog];
  paintLog.length = 0;
  make().draw(next, []);
  expect(switched).toEqual(paintLog);
});

it('draws the paths of a whole attempt with the frame at tick 0, marking contacts and falls', () => {
  const line = vi.fn(),
    arc = vi.fn();
  const context = new Proxy({} as CanvasRenderingContext2D, {
    get: (_, key) => (key === 'lineTo' ? line : key === 'arc' ? arc : vi.fn()),
  });
  const frame = frameOf(createSimulation(createTestScene([])));
  const paths = {
    lines: [{ id: 'runner', points: new Float32Array([4, 7, 10, 5, 39, 18]) }],
    contacts: [{ x: 10, y: 5 }],
    downs: [{ x: 39, y: 18 }],
  };
  const renderer = new CanvasSceneRenderer(document.createElement('canvas'), context, {
    styles: () => [],
    motion: () => false,
    paths: () => paths,
  });
  renderer.resize(frame.field.width, frame.field.height, 1);
  expect(frame.frameNo).toBe(0);
  renderer.draw(frame, []);
  expect(line).toHaveBeenCalledWith(10, 5);
  expect(line).toHaveBeenCalledWith(39, 18);
  expect(arc).toHaveBeenCalledWith(10, 5, 2, 0, 2 * Math.PI);
  expect(line).toHaveBeenCalledWith(43, 22);
  expect(line).toHaveBeenCalledWith(43, 14);
});
