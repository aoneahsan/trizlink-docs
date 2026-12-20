import { useRef, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

import { MAIN_PRODUCTS } from '../data/ecosystem';
import ProductCard from './ProductCard';
import styles from './ecosystem.module.css';

/** The row above the footer. It moves only when the reader moves it: a guide is open above it. */
export default function MoreFromZaions(): ReactNode {
  const row = useRef<HTMLUListElement>(null);
  const turn = (direction: 1 | -1): void => {
    const list = row.current;
    if (!list) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollBy({ left: direction * list.clientWidth * 0.9, behavior: still ? 'auto' : 'smooth' });
  };
  return (
    <section className={styles.band} aria-labelledby="more-from-zaions">
      <div className="container">
        <div className={styles.top}>
          <div>
            <Heading as="h2" id="more-from-zaions">More from Zaions</Heading>
            <p>The people who make Trizlink make these too.</p>
          </div>
          <div className={styles.turn}>
            <button type="button" aria-label="Previous products" onClick={() => turn(-1)}>←</button>
            <button type="button" aria-label="Next products" onClick={() => turn(1)}>→</button>
          </div>
        </div>
        <ul className={styles.row} ref={row} tabIndex={0} aria-label="Products from Zaions">
          {MAIN_PRODUCTS.map((product) => (
            <li key={product.id}><ProductCard product={product} /></li>
          ))}
        </ul>
        <p className={styles.all}>
          <Link to="/ecosystem">See all products from Zaions</Link>
          <Link to="/about-developer">About the developer</Link>
        </p>
      </div>
    </section>
  );
}
