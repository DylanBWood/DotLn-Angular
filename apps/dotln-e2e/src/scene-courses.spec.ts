import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, type Locator, type Page, test } from '@playwright/test';

const documentOfCourses: { courses: { id: string; marks: unknown[] }[] } = JSON.parse(
  readFileSync(
    resolve(__dirname, '../../../libs/features/scene/src/testing/fixtures/scene-courses.json'),
    'utf8',
  ),
);

const pageTitle = (page: Page) => page.locator('scene-course-page h2');
const figure = (page: Page) => page.locator('[data-figure]');
const knob = (page: Page, name: string) => page.locator('[data-knob="' + name + '"] input').first();
const playhead = (page: Page) => page.getByRole('slider', { name: 'Playhead' });
const ladder = (page: Page, id: string) => page.locator('[data-course="' + id + '"]');
const board = (page: Page) => page.locator('scene-figure-board');
const card = (page: Page, index: number) => page.locator('[data-card="' + index + '"]');
const add = (page: Page) => page.getByText('Add a card', { exact: true });
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const score = (page: Page) => page.locator('[data-coverage]');
const paths = (page: Page) =>
  page.locator('canvas').evaluate((el) => (el as HTMLCanvasElement).toDataURL());
const pending = (page: Page) => page.locator('.studio');
async function settled(page: Page) {
  await expect(score(page)).toHaveText('5 / 5 starts', { timeout: 15000 });
  await expect(pending(page)).toHaveAttribute('data-pending', '0', { timeout: 20000 });
}
async function open(page: Page, url = '/scene') {
  await page.goto(url);
  await settled(page);
}
async function tabTo(control: Locator) {
  await expect(control).toBeVisible();
  for (let step = 0; step < 100; step++) {
    if (await control.evaluate((el) => el === document.activeElement)) return;
    await control.page().keyboard.press('Tab');
  }
  await expect(control).toBeFocused();
}
async function press(control: Locator, key = 'Enter') {
  await tabTo(control);
  await control.page().keyboard.press(key);
}
async function inspectCurve(page: Page, name: string) {
  await knob(page, name).focus();
  await expect(page.locator('[data-samples]')).toHaveAttribute('data-samples', '17', {
    timeout: 20000,
  });
}

interface DragRequest {
  key: string;
  want: string;
  seed: number;
  cards: { params: Record<string, number> }[];
}
interface Wire {
  key: string;
  drawing?: unknown;
  result?: { parts: { key: string; amount: number }[] };
}
interface Held {
  postMessage: (reply: Wire) => void;
  holdsDrawing: (weight: number) => boolean;
  release: () => number;
}

async function location(control: Locator) {
  const rect = await control.boundingBox();
  if (!rect) throw new Error('Missing control');
  return rect;
}

test('the seconds shown during a pointer drag come from the workers', async ({ page }) => {
  await page.setViewportSize({ width: 2080, height: 1460 });
  await open(page);
  const workers = page.workers();
  expect(workers.length).toBeGreaterThan(0);
  const before = await figure(page).innerText();
  const oldPaths = await paths(page);
  for (const worker of workers)
    await worker.evaluate(() => {
      const host = self as unknown as Held;
      const send = host.postMessage.bind(host);
      const held: Wire[] = [];
      host.postMessage = (reply) => {
        held.push(reply);
      };
      const weights = new Map<string, number>();
      self.addEventListener('message', ({ data }: MessageEvent<DragRequest>) => {
        if (data.want === 'drawing' && data.seed === 1)
          weights.set(data.key, data.cards[2].params['separation-weight']);
      });
      host.holdsDrawing = (weight) =>
        held.some((reply) => Boolean(reply.drawing) && weights.get(reply.key) === weight);
      host.release = () => {
        host.postMessage = (reply) => {
          const seconds = reply.result?.parts.find((p) => p.key === 'seconds');
          if (seconds) seconds.amount += 1000;
          send(reply);
        };
        for (const reply of held) host.postMessage(reply);
        return held.length;
      };
    });
  const range = knob(page, 'separation-weight');
  const box = await location(range);
  await page.mouse.move(box.x + box.width * 0.63, box.y + box.height / 2);
  await page.mouse.down();
  await expect(range).not.toHaveValue('1');
  const weight = Number(await range.inputValue());
  await expect
    .poll(async () => {
      const matches = await Promise.all(
        workers.map((worker) =>
          worker.evaluate((value) => (self as unknown as Held).holdsDrawing(value), weight),
        ),
      );
      return matches.some(Boolean);
    })
    .toBe(true);
  await expect(figure(page)).toHaveText(before);
  await expect(page.locator('.detail')).toContainText('Showing Separation weight at 1');
  expect((await paths(page)) === oldPaths).toBe(true);
  const released = await Promise.all(
    workers.map((w) => w.evaluate(() => (self as unknown as Held).release())),
  );
  expect(released.reduce((n, v) => n + v, 0)).toBeGreaterThan(0);
  await expect
    .poll(async () =>
      Number((await page.locator('[data-part="seconds"]').innerText()).replaceAll(',', '')),
    )
    .toBeGreaterThan(1000);
  expect((await paths(page)) === oldPaths).toBe(false);
  await page.mouse.up();
});

test('a failed worker constructor still draws the house paths and score', async ({ page }) => {
  // Count distinct long strokes on the starting field. Equal images alone
  // would also accept two fields with all the paths missing.
  await page.addInitScript(() => {
    const context = CanvasRenderingContext2D.prototype;
    const { fillRect, moveTo, lineTo, stroke } = context;
    const starts = new Set<string>();
    let start = '',
      segments = 0;
    context.fillRect = function (x, y, width, height) {
      if (x === 0 && y === 0 && width > 100 && height > 100) {
        starts.clear();
        this.canvas.dataset['pathCount'] = '0';
      }
      fillRect.call(this, x, y, width, height);
    };
    context.moveTo = function (x, y) {
      start = x + ',' + y;
      segments = 0;
      moveTo.call(this, x, y);
    };
    context.lineTo = function (x, y) {
      segments++;
      lineTo.call(this, x, y);
    };
    context.stroke = function (path?: Path2D) {
      Reflect.apply(stroke, this, path ? [path] : []);
      if (segments >= 8) {
        starts.add(start);
        this.canvas.dataset['pathCount'] = String(starts.size);
      }
      segments = 0;
    };
  });
  await open(page);
  expect(page.workers().length).toBeGreaterThan(0);
  await expect(page.locator('canvas')).toHaveAttribute('data-path-count', '20');
  const normal = await paths(page);
  await page.addInitScript(() => {
    Object.defineProperty(window, 'Worker', {
      value: class {
        constructor() {
          throw new Error('No workers available');
        }
      },
    });
  });
  await open(page);
  await expect(figure(page)).toHaveText('12.89');
  expect(page.workers()).toHaveLength(0);
  await expect(page.locator('canvas')).toHaveAttribute('data-path-count', '20');
  expect((await paths(page)) === normal).toBe(true);
});

test('arrow keys change one card, keep a tick and race its saved best on another start', async ({
  page,
}) => {
  await open(page);
  await expect(playhead(page)).toHaveValue('0');
  await press(playhead(page), 'PageUp');
  const tick = await playhead(page).inputValue();
  expect(Number(tick)).toBeGreaterThan(0);
  const weight = knob(page, 'separation-weight');
  const oldPaths = await paths(page);
  await press(weight, 'ArrowRight');
  await expect(weight).toHaveValue('1.05');
  await settled(page);
  await expect(figure(page)).not.toHaveText('12.89');
  await expect(playhead(page)).toHaveValue(tick);
  expect((await paths(page)) === oldPaths).toBe(false);
  await press(button(page, 'Race best'));
  await expect(button(page, 'Race best')).toHaveAttribute('aria-pressed', 'false');
  await press(button(page, 'Race best'));
  const second = board(page).locator('[data-start="2"]');
  await press(second);
  await settled(page);
  await expect(second).toBeFocused();
  await expect(page.locator('canvas')).toHaveAttribute(
    'aria-label',
    'Runner paths for start 2, tick ' + tick,
  );
  await expect(playhead(page)).toHaveValue(tick);
  await press(button(page, 'Play'));
  await expect(playhead(page)).not.toHaveValue(tick);
  await press(button(page, 'Pause'));
  await press(page.getByText('Runners', { exact: true }));
  await expect(page.locator('scene-runner-list tbody tr')).toHaveCount(20);
});

test('a card can repeat, move, start later, leave and return from history by keyboard', async ({
  page,
}) => {
  await open(page);
  await press(ladder(page, 'the-door'));
  await expect(pageTitle(page)).toHaveText('The door');
  await press(add(page));
  await press(button(page, '+ Arrive'));
  const last = card(page, 4);
  await expect(last.locator('[data-knob="slow-radius"] output')).toHaveText('10');
  await press(last.locator('[data-knob="slow-radius"] input'), 'ArrowRight');
  await expect(last.locator('[data-knob="slow-radius"] output')).not.toHaveText('10');
  await press(button(page, 'Reset Slow radius to 10').last());
  await expect(last.locator('[data-knob="slow-radius"] output')).toHaveText('10');
  await press(last.locator('[data-knob="start"] input'), 'ArrowRight');
  await expect(last.locator('[data-knob="start"] output')).toHaveText('0.5');
  await press(last.getByRole('button', { name: 'Move Arrive earlier' }));
  await expect(card(page, 3).locator('strong')).toHaveText('Arrive');
  await press(card(page, 3).getByRole('button', { name: 'Move Arrive later' }));
  await press(last.getByRole('button', { name: 'Remove Arrive' }));
  await expect(last).toHaveCount(0);
  await press(button(page, 'Undo'));
  await expect(last.locator('strong')).toHaveText('Arrive');
  await press(button(page, 'Redo'));
  await expect(last).toHaveCount(0);
});

test('the blocked house names its runners and a figure can earn the first mark', async ({
  page,
}) => {
  await open(page, '/scene?course=two-needles');
  await expect(figure(page)).toHaveText('No figure');
  await expect(board(page)).toContainText('20 blocked');
  await press(button(page, 'Remove A*'));
  await settled(page);
  await expect(figure(page)).toHaveText('41.01');
  await expect(ladder(page, 'two-needles').locator('.earned')).toHaveCount(1);
  await press(button(page, 'House deck'));
  await expect(figure(page)).toHaveText('No figure');
  await press(add(page));
  await press(button(page, '+ Two-level formation steering'));
  const formation = card(page, 4).getByRole('radiogroup', { name: 'Pattern' });
  await press(formation.getByRole('radio', { name: 'Wedge' }), 'ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(formation.getByRole('radio', { name: 'Column' })).toBeChecked();
  await settled(page);
  await expect(figure(page)).toHaveText('40.03');
  await press(add(page));
  await press(button(page, '+ Seek'));
  await settled(page);
  const start = card(page, 5).locator('[data-knob="start"] input');
  await expect(figure(page)).toHaveText('109.62');
  await press(start, 'PageUp');
  for (let i = 0; i < 6; i++) await start.press('ArrowRight');
  await expect(start).toHaveValue('8');
  await settled(page);
  await expect(figure(page)).toHaveText('37.80');
  await expect(page.locator('[data-samples]')).toHaveAttribute('data-samples', '17', {
    timeout: 20000,
  });
});

test('the last course, deck, marks and best survive reload and a trip through Board', async ({
  page,
}) => {
  await open(page, '/scene?course=two-doors');
  await page.reload();
  await settled(page);
  await expect(pageTitle(page)).toHaveText('Two doors');
  for (const path of ['/', '/scene']) {
    await open(page, path);
    await expect(pageTitle(page)).toHaveText('Two doors');
  }
  await ladder(page, 'open-ground').click();
  await expect(pageTitle(page)).toHaveText('Open ground');
  await knob(page, 'slow-radius').fill('20.6');
  await expect(page.locator('[data-best]')).toHaveText('7.40');
  await button(page, 'House deck').click();
  await expect(figure(page)).toHaveText('12.89');
  await page.reload();
  await settled(page);
  await expect(ladder(page, 'open-ground').locator('.earned')).toHaveCount(3);
  await button(page, 'Best deck').click();
  await page.getByRole('link', { name: 'Board', exact: true }).click();
  await page.getByRole('link', { name: 'Scene', exact: true }).click();
  await settled(page);
  await expect(figure(page)).toHaveText('7.40');
  await expect(ladder(page, 'open-ground').locator('.earned')).toHaveCount(3);
  await open(page, '/scene?course=missing');
  await expect(pageTitle(page)).toHaveText('Open ground');
  await expect(page.locator('.notice')).toContainText('unavailable');
});

test('Roll chooses reachable ground and the address reproduces its walls and house figure', async ({
  page,
}) => {
  await open(page);
  await press(button(page, 'Roll'));
  await expect(page).toHaveURL(/\/scene\?roll=\d+$/);
  await expect(pageTitle(page)).toHaveText('Roll ' + new URL(page.url()).searchParams.get('roll'));
  await settled(page);
  const url = page.url(),
    walls = await paths(page),
    house = await page.locator('[data-house]').innerText();
  await expect(figure(page)).toHaveText(house);
  await press(button(page, 'Roll again'));
  await expect(page).not.toHaveURL(url);
  await open(page, url);
  await expect(figure(page)).toHaveText(house);
  expect((await paths(page)) === walls).toBe(true);
});

test('layer choices cross between the course and free play in both directions', async ({
  page,
}) => {
  await open(page);
  const layers = page.locator('scene-layer-switches summary');
  await layers.click();
  await page.getByLabel('Damage numbers', { exact: true }).uncheck();
  await page.getByText('Free play', { exact: true }).click();
  await page.getByRole('link', { name: 'The Twenty' }).click();
  await expect(page).toHaveURL(/scene\?scene=the-twenty$/);
  await layers.click();
  await expect(page.getByLabel('Damage numbers', { exact: true })).not.toBeChecked();
  await page.getByLabel('Health bars', { exact: true }).uncheck();
  await page.getByRole('link', { name: 'Scene', exact: true }).click();
  await layers.click();
  await expect(page.getByLabel('Health bars', { exact: true })).not.toBeChecked();
});

const sizes = [
  [360, 900],
  [768, 900],
  [1440, 900],
  [2080, 1460],
  [3840, 1620],
];
for (const [width, height] of sizes) {
  test('all courses fit at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page);
    for (const { id } of documentOfCourses.courses) {
      await ladder(page, id).click();
      await expect(ladder(page, id)).toHaveAttribute('aria-current', 'page');
      await settled(page);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        id,
      ).toBeLessThanOrEqual(width);
    }
    await button(page, 'Roll').click();
    await expect(pageTitle(page)).toHaveText(/^Roll /);
    await settled(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
  });
}
for (const [width, height] of sizes.slice(2)) {
  test('focused card, figure and field stay in view at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page);
    await inspectCurve(page, 'slow-radius');
    for (const part of [figure(page), page.locator('canvas'), card(page, 1)]) {
      await expect(part).toBeInViewport({ ratio: 0.999 });
    }
  });
}
for (const [width, height] of sizes) {
  test('the playhead focus ring frames its end label at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page);
    await press(playhead(page), 'ArrowRight');
    const found = await playhead(page).evaluate((input) => {
      const rail = input.parentElement;
      const label = rail?.querySelector('small');
      const ringed = [input, rail].find(
        (el) => el !== null && getComputedStyle(el).outlineStyle !== 'none',
      );
      if (!rail || !label || !ringed) throw new Error('Missing ring or label');
      const style = getComputedStyle(ringed);
      const reach = parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth);
      const box = ringed.getBoundingClientRect();
      const ring = {
        left: box.left - reach,
        top: box.top - reach,
        right: box.right + reach,
        bottom: box.bottom + reach,
      };
      const text = label.getBoundingClientRect();
      const touched = [...(rail.parentElement?.children ?? [])].filter((el) => {
        const other = el.getBoundingClientRect();
        return (
          el !== rail &&
          other.left < ring.right &&
          other.right > ring.left &&
          other.top < ring.bottom &&
          other.bottom > ring.top
        );
      });
      return {
        ring: ring.bottom,
        top: text.top,
        bottom: text.bottom,
        touched: touched.map((el) => el.className),
      };
    });
    // The ring ends above the label or below it. A ring between the two crosses its text.
    const clear = found.ring <= found.top || found.ring >= found.bottom;
    expect(clear, JSON.stringify(found)).toBe(true);
    expect(found.touched).toEqual([]);
  });
}

test('a curve exposes its samples and has no serious accessibility violations', async ({
  page,
}) => {
  await open(page);
  await inspectCurve(page, 'separation-weight');
  const table = page.getByRole('table', { name: 'Separation weight samples' });
  await expect(table.getByRole('row')).toHaveCount(18);
  await expect(page.getByRole('img', { name: /^Mark / })).toHaveCount(
    documentOfCourses.courses.reduce((count, c) => count + 1 + c.marks.length, 0),
  );
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(
    result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical'),
  ).toEqual([]);
});

test('the runner text exposes current health and recent contacts at the held tick', async ({
  page,
}) => {
  await open(page, '/scene?course=under-fire');
  const list = page.locator('scene-runner-list');
  await list.locator('summary').click();
  await expect(list.locator('[data-hit]')).toHaveCount(0);
  await playhead(page).fill('120');
  await expect(list.locator('[data-hit]').first()).toContainText(/Frame \d+ .* (24|48) damage/);
  await expect(list.locator('[data-unit-health]').first()).toContainText(/Health \d+ of \d+/);
  await playhead(page).fill('0');
  await expect(list.locator('[data-hit]')).toHaveCount(0);
  await expect(list.locator('[data-unit-health]')).toHaveCount(0);
});
