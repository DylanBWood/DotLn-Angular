import { inject, Injectable, signal } from '@angular/core';

import { CatalogToken, sceneTools } from '@dotln-angular/catalog';

import { isRunnable, type SceneTool } from '../mappers/tool-mapper';

@Injectable()
export class SceneTools {
  readonly #catalog = inject(CatalogToken);
  readonly status = signal<'loading' | 'ready' | 'failed'>('loading');
  readonly tools = signal<readonly SceneTool[]>([]);

  constructor() {
    void this.load();
  }

  async load() {
    this.status.set('loading');
    try {
      const rows = await this.#catalog.load('aifg');
      this.tools.set(sceneTools('aifg')(rows).filter(isRunnable));
      this.status.set('ready');
    } catch {
      this.status.set('failed');
    }
  }
}
