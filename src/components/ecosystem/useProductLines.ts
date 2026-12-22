import { usePluginData } from '@docusaurus/useGlobalData';

import type { EcosystemPagesData } from '../../plugins/ecosystem-pages';

/**
 * Each product's card line, as these docs wrote it (`src/data/ecosystem-pages/en/<id>.json`, through the
 * `ecosystem-pages` plugin). The plugin stops the build when a product has no page, so a missing line here is a
 * wiring fault and throws rather than printing an empty card.
 *
 * @returns the line for a product id
 */
export function useProductLines(): (id: string) => string {
  const { pages } = usePluginData('ecosystem-pages') as EcosystemPagesData;
  return (id) => {
    const page = pages.find((candidate) => candidate.id === id);
    if (page === undefined) throw new Error(`ecosystem: no line written for ${id}`);
    return page.line;
  };
}
