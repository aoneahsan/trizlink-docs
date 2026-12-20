import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

import type { Product } from '../data/ecosystem';
import styles from './ecosystem.module.css';

/** One sister product: its mark, what it does, and a followed link to its own site. */
export default function ProductCard({ product }: { readonly product: Product }): ReactNode {
  return (
    <div className={styles.card}>
      <div className={styles.name}>
        <img src={`/img/ecosystem/${product.id}.svg`} alt="" width={36} height={36} loading="lazy" />
        <Heading as="h3">{product.name}</Heading>
      </div>
      <p>{product.line}</p>
      <Link href={product.url}>Visit {product.name}</Link>
    </div>
  );
}
