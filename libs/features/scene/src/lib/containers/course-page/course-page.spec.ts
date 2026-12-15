import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { createCatalogLoader } from '@dotln-angular/catalog';
import { provideDotlnI18nTestKit } from '@dotln-angular/i18n/testing';
import { provideSceneStoreTestKit } from '@dotln-angular/scene-data-access/testing';

import { provideCourseFacadeTestKit } from '../../../../testing/src';
import messages from '../../../../testing/src/lib/scene-en.json';
import file from '../../../testing/fixtures/scene-courses.json';
import seventh from '../../../testing/seventh-course.json';
import { sceneRoutes } from '../../scene.routes';
import { ScenePage } from '../scene-page/scene-page';
import { CoursePage } from './course-page';

vi.mock('../../../testing/fixtures/scene-courses.json', async (importOriginal) => {
  const { default: document } = await importOriginal<{
    default: typeof import('../../../testing/fixtures/scene-courses.json');
  }>();
  const {
    default: { from, id: base },
  } = await import('../../../testing/seventh-course.json');
  let id = base;
  while ([...document.courses, document.roll].some((c) => c.id === id)) id += '-extra';
  const source = document.courses[from];
  const copy = { ...source, id, scene: { ...source.scene, id } };
  return { default: { ...document, courses: [...document.courses, copy] } };
});

const en = structuredClone(messages);
const added = file.courses[file.courses.length - 1];
Object.assign(en.scene.courses.names, { [added.id]: seventh.messages });
async function route() {
  TestBed.configureTestingModule({
    providers: [
      ...provideSceneStoreTestKit().providers,
      ...provideDotlnI18nTestKit({ langs: { en } }).providers,
      provideRouter([{ path: 'scene', children: sceneRoutes }]),
    ],
  });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  return RouterTestingHarness.create();
}

afterEach(() => vi.restoreAllMocks());

it('routes /scene to the course page and the explicit Twenty or tool to free play', async () => {
  const harness = await route();
  await harness.navigateByUrl('/scene', CoursePage);
  expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('The soldier scene');
  await harness.navigateByUrl('/scene?scene=the-twenty', ScenePage);
  await harness.navigateByUrl('/scene?course=the-door', CoursePage);
  await harness.navigateByUrl('/scene?tool=aifg-a:145', ScenePage);
});

it('lists and plays a seventh course added only to the file and messages', async () => {
  const harness = await route();
  await harness.navigateByUrl('/scene?course=' + encodeURIComponent(added.id), CoursePage);
  await vi.waitFor(
    () => {
      harness.detectChanges();
      const root = harness.routeNativeElement;
      expect(root?.querySelectorAll('[data-course]')).toHaveLength(file.courses.length);
      expect(root?.querySelector('[data-course]:last-child')?.textContent).toContain('Last lap');
      expect(root?.textContent).toContain('Watch the corners.');
      expect(root?.textContent).toContain('Close up the last turn.');
      expect(root?.querySelector('h2')?.textContent).toBe('Last lap');
      expect(root?.querySelector('[data-figure]')?.textContent).toContain(
        added.house.figure?.toFixed(2),
      );
      expect(root?.querySelector('scene-canvas')).not.toBeNull();
    },
    { timeout: 4000 },
  );
});

it('shows loading, failure and a working deck retry', async () => {
  const tools = await createCatalogLoader().load('aifg');
  const kit = provideCourseFacadeTestKit({ tools });
  const { load } = kit.catalog.loader;
  kit.catalog.loader.load = () => Promise.reject(new Error('offline'));
  TestBed.configureTestingModule({
    imports: [CoursePage],
    providers: [...kit.providers, ...provideDotlnI18nTestKit({ langs: { en } }).providers],
  });
  const fixture = TestBed.createComponent(CoursePage);
  const el: HTMLElement = fixture.nativeElement;
  fixture.detectChanges();
  expect(el.textContent).toContain('Loading the deck');
  await vi.waitFor(() => {
    fixture.detectChanges();
    expect(el.textContent).toContain('could not load');
  });
  kit.catalog.loader.load = load;
  el.querySelector('button')?.click();
  await vi.waitFor(() => {
    fixture.detectChanges();
    kit.clock.tick();
    fixture.detectChanges();
    expect(el.querySelector('scene-knob-deck')?.textContent).toContain('Separation');
  });
});
