import type { RouteFrame, SceneFrame, UnitFrame, UnitId, Vec2 } from '@dotln-angular/scene-engine';
import { length, lineAt, stageOf, stillSpeed } from '@dotln-angular/scene-engine';

import type {
  PositionBucket,
  RouteState,
  SpeedBucket,
  UnitRow,
  UnitRowView,
} from '../models/scene-view-model';
import type { SceneUnitStyle } from '../renderers/scene-renderer';

const walkingSpeed = 5;

const columns = ['west', 'centre', 'east'] as const;
const rows = ['north', 'centre', 'south'] as const;

function third(value: number, extent: number) {
  return Math.min(2, Math.floor((value / extent) * 3));
}

export function positionBucket(position: Vec2, field: SceneFrame['field']): PositionBucket {
  const column = columns[third(position.x, field.width)];
  const row = rows[third(position.y, field.height)];
  if (row === 'centre') return column;
  if (column === 'centre') return row;
  return `${row}-${column}`;
}

/** The centre of each ninth of the field, in reading order, for choosing a place by name. */
export function fieldRegions(field: SceneFrame['field']) {
  return rows.flatMap((_, row) =>
    columns.map((_, column) => {
      const point = {
        x: ((column + 0.5) / columns.length) * field.width,
        y: ((row + 0.5) / rows.length) * field.height,
      };
      return { bucket: positionBucket(point, field), point };
    }),
  );
}

export function speedBucket(unit: UnitFrame): SpeedBucket {
  const speed = length(unit.velocity);
  if (speed < stillSpeed) return 'still';
  return speed < walkingSpeed ? 'walking' : 'running';
}

export function routeState(route: RouteFrame | undefined): RouteState | null {
  if (route === undefined) return null;
  if (route.reason !== null) return 'no-route';
  return route.replanning ? 'replanning' : 'on-path';
}

export function mapFrameToRows(
  frame: SceneFrame,
  selection: readonly UnitId[],
): readonly UnitRow[] {
  const selected = new Set(selection);
  const routes = new Map(frame.routes.map((route) => [route.id, route]));
  const contacts = new Map<UnitId, NonNullable<UnitRow['contacts']>[number][]>();
  for (const event of frame.events) {
    if (event.kind !== 'hit') continue;
    const contact = { tick: event.tick, amount: event.amount, critical: event.critical };
    const recent = contacts.get(event.unitId);
    if (recent) recent.push(contact);
    else contacts.set(event.unitId, [contact]);
  }
  const places = new Map<UnitId, number>();
  for (const prop of frame.props) {
    lineAt(frame.units, prop).waiting.forEach((unit, index) => places.set(unit.id, index + 1));
  }
  return frame.units.map((unit) => ({
    ...(unit.needs && {
      needs: {
        food: Math.round(unit.needs.food),
        rest: Math.round(unit.needs.rest),
        company: Math.round(unit.needs.company),
        fun: Math.round(unit.needs.fun),
      },
    }),
    ...(unit.errand && { trip: { errand: unit.errand, place: places.get(unit.id) ?? 0 } }),
    id: unit.id,
    hits: unit.hits,
    ...(unit.health < unit.maxHealth && {
      health: { current: unit.health, maximum: unit.maxHealth },
    }),
    ...(contacts.has(unit.id) && { contacts: contacts.get(unit.id) }),
    position: positionBucket(unit.position, frame.field),
    speed: speedBucket(unit),
    activity: unit.activity,
    route: routeState(routes.get(unit.id)),
    selected: selected.has(unit.id),
  }));
}

export interface RowWords {
  readonly trip: (errand: NonNullable<UnitRow['trip']>['errand']) => {
    prop: string;
    need: string;
    reason: string;
  };
  readonly position: (bucket: PositionBucket) => string;
  readonly speed: (bucket: SpeedBucket) => string;
  readonly activity: (activity: UnitRow['activity']) => string;
  readonly route: (state: RouteState) => string;
}

/** Each unit's label, colour and readings, as the text layer shows them. */
export function mapRowViews(
  rows: readonly UnitRow[],
  styles: readonly SceneUnitStyle[],
  words: RowWords,
): readonly UnitRowView[] {
  const byId = new Map(styles.map((style) => [style.id, style]));
  return rows.map((row) => ({
    id: row.id,
    needs: row.needs,
    trip: row.trip && {
      ...words.trip(row.trip.errand),
      stage: stageOf(row.trip.errand),
      shape: row.trip.errand.prop.shape,
      place: row.trip.place,
    },
    hits: row.hits,
    health: row.health,
    contacts: row.contacts,
    label: byId.get(row.id)?.label ?? row.id,
    colour: `var(--dotln-role-${byId.get(row.id)?.role ?? 'executor'})`,
    position: words.position(row.position),
    speed: words.speed(row.speed),
    activity: words.activity(row.activity),
    route: row.route === null ? null : words.route(row.route),
    selected: row.selected,
  }));
}
