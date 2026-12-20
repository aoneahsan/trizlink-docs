import type { ReactNode } from 'react';
import { PageMetadata } from '@docusaurus/theme-common';
import { useDoc } from '@docusaurus/plugin-content-docs/client';

/** The theme's doc metadata, with `title_meta` for a search title longer than the page's own short heading. */
export default function DocItemMetadata(): ReactNode {
  const { metadata, frontMatter, assets } = useDoc();
  const own = (frontMatter as { title_meta?: string }).title_meta;
  return (
    <PageMetadata
      title={own ?? metadata.title}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
  );
}
