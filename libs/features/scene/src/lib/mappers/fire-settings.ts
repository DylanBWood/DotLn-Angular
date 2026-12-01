import {
  type CompositionStep,
  type SimulationState,
  type UnitId,
  unmarkedTarget,
} from '@dotln-angular/scene-engine';

import { defaultParams, mapToolToStep, type SceneTool } from './tool-mapper';

type Params = CompositionStep['params'];

function settingsOf(
  unit: SimulationState['units'][number],
  defaults: Params,
  preserveIdle: boolean,
): Params {
  const live = unit.launcher;
  // An idle piece gets the catalog's first damage setting. An armed legacy piece keeps zero.
  const damage =
    live.target === null && !preserveIdle
      ? defaults
      : {
          damage: live.damage,
          'crit-chance': live.critChance,
          'crit-multiplier': live.critMultiplier,
        };
  return {
    ...defaults,
    ...damage,
    target: live.target ?? (preserveIdle ? unmarkedTarget : 0),
    'bullet-speed': live.speed,
    range: live.range,
    rate: live.rate,
    'hit-radius': live.radius,
    'knockout-hits': live.knockoutHits,
  };
}

/** Read standing pieces in roster order. Combine only identical settings, after applying the edits. */
export function readFireSettings(
  tool: SceneTool,
  units: SimulationState['units'],
  selection: readonly UnitId[],
  edits: Params,
  tick: number,
) {
  const defaults = defaultParams(tool.faces.transform);
  const groups = new Map<string, { params: Params; selection: UnitId[] }>();
  const selected = new Set(selection);
  const preserveIdle = units.some(
    (unit) =>
      selected.has(unit.id) &&
      !unit.down &&
      (unit.launcher.target !== null || unit.launcher.fireConfigured === true),
  );
  for (const unit of units) {
    if (unit.down || !selected.has(unit.id)) continue;
    const params = { ...settingsOf(unit, defaults, preserveIdle), ...edits };
    const key = JSON.stringify(params);
    const group = groups.get(key);
    if (group) group.selection.push(unit.id);
    else groups.set(key, { params, selection: [unit.id] });
  }
  const steps = [...groups.values()].map((group) =>
    mapToolToStep(tool, group.params, group.selection, tick),
  );
  const params = steps[0]?.params ?? { ...defaults, target: 0, ...edits };
  const mixed = new Set(
    Object.keys(params).filter((name) => steps.some((step) => step.params[name] !== params[name])),
  );
  return { params, mixed, steps };
}
