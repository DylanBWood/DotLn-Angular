import { expect, type Page, test } from '@playwright/test';

import { importScene, standingVolley, stepFrames } from './scene-range';

const flock = 'aifg-a:145';

// Under the suite's reduced motion nothing moves by itself, so each frame is the same every run.
for (const width of [360, 768, 1440]) {
  test(`the scene at ${width}px, idle and with a tool chosen`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/scene?scene=the-twenty');
    await expect(page.locator(`[data-tool-id="${flock}"]`)).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`scene-${width}.png`);

    await page.locator(`[data-tool-id="${flock}"]`).click();
    await expect(page.locator('scene-unit-inspector h2')).toHaveText('Flocking');
    await expect(page).toHaveScreenshot(`scene-flocking-${width}.png`);
  });
}

for (const width of [360, 1440]) {
  test(`a volley crosses the field at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/scene?scene=the-twenty');
    await importScene(page, [standingVolley]);
    await stepFrames(page, 55);
    await expect(page.locator('scene-instrument-strip .frame')).toHaveText('Frame 55');
    await page.locator('scene-canvas').scrollIntoViewIfNeeded();
    await page.evaluate(async () => {
      window.scrollTo(0, 0);
      await document.fonts.ready;
    });
    await expect(page).toHaveScreenshot(`scene-volley-${width}.png`);
  });
}

for (const [demo, tick] of [
  ['numbers', 83],
  ['gauntlet', 116],
  ['camp', 215],
] as const) {
  test(`the ${demo} demo at 1440px`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/scene?scene=${demo}`);
    await expect(page.locator('[data-transport="step"] button')).toBeEnabled();
    await stepFrames(page, tick);
    await expect(page.locator('scene-instrument-strip .frame')).toHaveText(`Frame ${tick}`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`scene-${demo}-1440.png`);
  });
}

test('the retired unit’s activity and hit count are legible together at 360px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto('/scene?scene=the-twenty');
  await importScene(page, [
    {
      ...standingVolley,
      selection: ['unit-08'],
      params: { ...standingVolley.params, 'bullet-speed': 72, rate: 2, 'knockout-hits': 3 },
    },
  ]);
  await stepFrames(page, 107);
  const row = page.locator('scene-unit-list [data-unit-id="unit-09"]');
  await expect(row).toContainText('Hits taken 3');
  await page.evaluate(() => document.fonts.ready);
  await expect(row).toHaveScreenshot('scene-knockout-row-360.png');
});

async function visitCourse(page: Page, id: string, width = 1440) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/scene?course=' + id);
  await expect(page.locator('[data-pending]')).toHaveAttribute('data-pending', '0', {
    timeout: 15000,
  });
  await page.evaluate(() => document.fonts.ready);
}
for (const width of [360, 768, 1440]) {
  test(`course open-ground at ${width}px`, async ({ page }) => {
    await visitCourse(page, 'open-ground', width);
    await expect(page).toHaveScreenshot(`scene-course-open-ground-${width}.png`);
  });
}

test('course the-door at 1440px with the avoidance curve', async ({ page }) => {
  await visitCourse(page, 'the-door');
  await page.locator('[data-knob="avoidance-weight"] input').focus();
  await expect(page.locator('[data-samples]')).toHaveAttribute('data-samples', '17', {
    timeout: 20000,
  });
  await page.locator('.curve').evaluate((el) => {
    el.closest('section')?.scrollIntoView({ block: 'end' });
    window.scrollTo(0, 0);
  });
  await expect(page).toHaveScreenshot('scene-course-the-door-1440.png');
});

test('course under-fire at 1440px with the launchers firing', async ({ page }) => {
  await visitCourse(page, 'under-fire');
  await page.getByRole('slider', { name: 'Playhead' }).fill('120');
  await expect(page.locator('canvas')).toHaveAccessibleName(/tick 120/);
  await expect(page).toHaveScreenshot('scene-course-under-fire-1440.png');
});
