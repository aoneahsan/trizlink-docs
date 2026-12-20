import roster from './ecosystem.json';

/** The other Zaions products, copied from the one roster the web app reads (`sourceCommit` names its version). */
export type Product = (typeof roster.products)[number];
export const PRODUCTS: readonly Product[] = roster.products;
export const MAIN_PRODUCTS: readonly Product[] = PRODUCTS.filter((product) => product.main);
export const GROUPS = [
  { id: 'web', label: 'On the web' },
  { id: 'phone', label: 'On an Android phone' },
  { id: 'desktop', label: 'In the browser bar or on a computer' },
  { id: 'code', label: 'For people who write apps' },
] as const;
