import { createCatalogLoader, sceneTools } from '@dotln-angular/catalog';

import { isRunnable } from '../../../src/lib/mappers/tool-mapper';

export async function loadRailTools() {
  return sceneTools('aifg')(await createCatalogLoader().load('aifg')).filter(isRunnable);
}
