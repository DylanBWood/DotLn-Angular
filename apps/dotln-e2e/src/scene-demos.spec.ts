import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

import { importScene, standingVolley, stepFrames } from './scene-range';

async function chooseScene(page: Page, name: string) {
  const shelf = page.locator('scene-demo-shelf');
  await shelf.locator('summary').click();
  await shelf.getByRole('button', { name, exact: true }).click();
  await expect(shelf.locator('summary')).toContainText(name);
}

test('Numbers shows critical contacts, health and three distinct placements over a held volley', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/scene?scene=the-twenty');
  await chooseScene(page, 'Numbers');
  await stepFrames(page, 83);
  const recipient = page.locator('[data-unit-id="unit-05"]');
  await expect(recipient.locator('[data-critical="true"]').first()).toContainText(
    'Critical hit · 16 damage',
  );
  await expect(recipient.locator('[data-unit-health]')).toHaveText('Health 328 of 360');
  const layers = page.locator('scene-layer-switches');
  await layers.locator('summary').click();
  // A long stay and larger boxes keep ordinary hits crowded enough to distinguish Mixed from Push.
  for (const name of [/Number size/, /Stay/]) {
    const slider = layers.getByRole('slider', { name });
    await slider.focus();
    await page.keyboard.press('End');
  }
  const pictures = new Set<string>();
  for (const name of ['Mixed', 'Push', 'Overlap']) {
    const radio = layers.getByRole('radio', { name, exact: true });
    await radio.check();
    await expect(radio).toBeChecked();
    pictures.add(
      await page.locator('canvas').evaluate(async (node: HTMLCanvasElement) => {
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
        return node.toDataURL();
      }),
    );
  }
  expect(pictures.size).toBe(3);
  await stepFrames(page, 125);
  await expect(page.locator('[data-unit-id="unit-04"] [data-unit-health]')).toHaveText(
    'Health 0 of 70',
  );
});

test('both switches are reached by keyboard and each choice survives a reload', async ({
  page,
}) => {
  await page.goto('/scene?scene=numbers');
  const layers = page.locator('scene-layer-switches');
  const summary = layers.locator('summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  const numbers = layers.getByRole('checkbox', { name: 'Damage numbers' });
  await expect(numbers).toBeFocused();
  await page.keyboard.press('Space');
  await expect(numbers).not.toBeChecked();
  await page.keyboard.press('Tab');
  const health = layers.getByRole('checkbox', { name: 'Health bars' });
  await expect(health).toBeFocused();
  await page.keyboard.press('Space');
  await expect(health).not.toBeChecked();
  await page.reload();
  await layers.locator('summary').click();
  await expect(numbers).not.toBeChecked();
  await expect(health).not.toBeChecked();
});

test('the fire inspector opens on an active mark, keeps it on a rate edit and reads prior hits', async ({
  page,
}) => {
  await page.goto('/scene?scene=numbers&tool=aifg-a:161');
  await stepFrames(page, 60);
  await page.locator('[data-unit-id="unit-01"] input').click();
  const inspector = page.locator('scene-unit-inspector');
  await expect(inspector.locator('.target select')).toHaveValue('4');
  const slider = inspector.getByRole('slider', { name: /Shots per second/ });
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  const knockout = inspector.getByRole('slider', { name: /Hits to knock out/ });
  await knockout.focus();
  await page.keyboard.press('ArrowRight');
  await expect(inspector.locator('[data-knockout-count]')).toContainText(/\b3\b/);
  await inspector.getByRole('button', { name: /Apply/ }).click();
  await expect(inspector.locator('.target select')).toHaveValue('4');
  await expect(slider).toHaveValue('3');
});

test('a bystander edited with a marked piece still reads Unmarked when selected alone', async ({
  page,
}) => {
  await page.goto('/scene?scene=numbers&tool=aifg-a:161');
  const shooter = page.locator('[data-unit-id="unit-01"] input');
  const bystander = page.locator('[data-unit-id="unit-07"] input');
  await shooter.click();
  await expect(shooter).toBeChecked();
  await bystander.click();
  await expect(bystander).toBeChecked();
  const inspector = page.locator('scene-unit-inspector');
  const rate = inspector.getByRole('slider', { name: /Shots per second/ });
  await rate.focus();
  await page.keyboard.press('ArrowRight');
  await inspector.getByRole('button', { name: /Apply/ }).click();
  await shooter.click();
  await expect(shooter).not.toBeChecked();
  const target = inspector.locator('.target select');
  await expect(target).toHaveValue('-1');
  await expect(target.locator('option:checked')).toHaveText('Unmarked');
  await expect(rate).toHaveValue('3');
});

test('the shelf and URL open both demos and saved compositions stay with their scene', async ({
  page,
}) => {
  await page.goto('/scene?scene=the-twenty');
  await importScene(page, [standingVolley]);
  await page.locator('[data-transport="save"] button').click();
  const saved = page.locator('scene-tool-log .saved li');
  await expect(saved).toHaveCount(1);
  await chooseScene(page, 'Numbers');
  await expect(saved).toHaveCount(0);
  await page.locator('[data-transport="save"] button').click();
  await expect(saved).toHaveCount(1);
  await page.reload();
  await expect(page.locator('scene-demo-shelf summary')).toContainText('Numbers');
  await expect(saved).toHaveCount(1);
  await chooseScene(page, 'Gauntlet');
  await expect(saved).toHaveCount(0);
  await stepFrames(page, 116);
  await expect(page.locator('[data-shot-counts]')).toBeVisible();
  await page.reload();
  await expect(page.locator('scene-demo-shelf summary')).toContainText('Gauntlet');
  await chooseScene(page, 'The Twenty');
  await expect(saved).toHaveCount(1);
});

for (const [width, height, minimumFieldHeight] of [
  [360, 900, 180],
  [768, 900, 240],
  [1440, 900, 300],
  [2080, 1460, 300],
  [3840, 1620, 300],
]) {
  test(`the field and open shelf fit all four scenes at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const checkFit = async () => {
      const field = await page.locator('scene-canvas canvas').boundingBox();
      expect(field?.height).toBeGreaterThan(minimumFieldHeight);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      );
    };
    const open = async (id: string, count: number) => {
      await page.goto(`/scene?scene=${id}`);
      await expect(page.locator('[data-unit-id]')).toHaveCount(count);
      await page.locator('scene-demo-shelf summary').click();
      await page.locator('scene-layer-switches summary').click();
      await checkFit();
    };
    await open('the-twenty', 20);
    await open('numbers', 8);
    await open('gauntlet', 20);
    await open('camp', 12);
    await stepFrames(page, 215);
    await expect(page.locator('[data-needs]')).toHaveCount(12);
    await expect(page.locator('[data-stage="waiting"]').first()).toBeVisible();
    await page.locator('[data-unit-id="unit-01"] input').click();
    await expect(page.locator('[data-selected-needs] .level')).toHaveCount(4);
    await checkFit();
  });
}

test('the open demo controls and damage text meet the board accessibility threshold', async ({
  page,
}) => {
  await page.goto('/scene?scene=numbers');
  await stepFrames(page, 83);
  await page.locator('scene-layer-switches summary').click();
  await page.locator('scene-demo-shelf summary').click();
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(
    result.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical'),
  ).toEqual([]);
});

test('Camp opens from the shelf and URL with a queue, a text reading and independent layers', async ({
  page,
}) => {
  await page.goto('/scene?scene=the-twenty');
  await chooseScene(page, 'Camp');
  await stepFrames(page, 215);
  await expect(page.locator('[data-needs]')).toHaveCount(12);
  const first = page.locator('[data-unit-id="unit-01"]');
  for (const level of ['Food 63', 'Rest 16', 'Company 39', 'Fun 22'])
    await expect(first.locator('[data-needs]')).toContainText(level);
  const trip = first.locator('[data-errand]');
  await expect(trip).toHaveAttribute('data-stage', 'waiting');
  for (const fact of [
    'Place 1',
    'Cookfire 2',
    'food',
    'Simple selection',
    'most pressing',
    'reach',
  ])
    await expect(trip).toContainText(fact);
  const occupancy = page.locator('[data-shape="2"] legend');
  await expect(occupancy).toContainText('3 of 3');
  await expect(occupancy).toContainText('2 waiting');
  await first.locator('input').click();
  const readings = page.locator('[data-selected-needs]');
  await expect(readings).toContainText('unit-01');
  await expect(readings.locator('.level')).toHaveCount(4);
  await expect(readings.locator('.reading').first()).toContainText('63');
  await first.locator('input').click();
  await expect(readings).toHaveCount(0);
  const layers = page.locator('scene-layer-switches');
  const draw = async () =>
    page.locator('canvas').evaluate((node: HTMLCanvasElement) => node.toDataURL());
  await layers.locator('summary').focus();
  await page.keyboard.press('Enter');
  const nextSwitch = async (name: string) => {
    const box = layers.getByRole('checkbox', { name });
    await page.keyboard.press('Tab');
    await expect(box).toBeFocused();
    await expect(box).toBeChecked();
    return box;
  };
  await nextSwitch('Damage numbers');
  await nextSwitch('Health bars');
  const campLayers = ['Need marks', 'Errand lines', 'Characters instead of arrows'];
  for (const name of campLayers) {
    const box = await nextSwitch(name);
    const before = await draw();
    await page.keyboard.press('Space');
    await expect(box).not.toBeChecked();
    await expect.poll(async () => (await draw()) !== before).toBe(true);
  }
  await page.goto('/scene?scene=camp');
  await expect(page.locator('scene-demo-shelf summary')).toContainText('Camp');
  await layers.locator('summary').click();
  for (const name of campLayers)
    await expect(layers.getByRole('checkbox', { name })).not.toBeChecked();
  await stepFrames(page, 215);
  await expect(first.locator('[data-errand]')).toBeVisible();
  const audit = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(audit.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual(
    [],
  );
});
