import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import { I18nProvider, RadioButton, RadioField, RadioGroup } from 'react-aria-components';

import { productHost, productPlatforms, type EcosystemProduct } from '../../data/ecosystem';
import { languageOf } from '../../lib/languages';
import ExternalLink from './ExternalLink';
import { DETAILS, detailsLabel, DEVELOPER, platformLabel, PRODUCTS_TITLE, visitLabel } from './labels';
import { useProductLines } from './useProductLines';
import styles from './ecosystem.module.css';

/**
 * `/ecosystem` as cards (the default, a bare address), a list or a table (`?view=list`, `?view=table`): the views and
 * the words trizlink.com's own `/ecosystem` uses, in the docs' look. Each product has both of its actions in every view:
 * Visit, followed, to its own site, and Details, to its page here.
 */

export type EcosystemView = 'grid' | 'list' | 'table';

const VIEWS: readonly EcosystemView[] = ['grid', 'list', 'table'];
const VIEW_LABEL: Readonly<Record<EcosystemView, string>> = {
  grid: translate({ id: 'ecosystem.view.cards', message: 'Cards', description: 'Products from Zaions: one of three ways to show the list' }),
  list: translate({ id: 'ecosystem.view.list', message: 'List', description: 'Products from Zaions: one of three ways to show the list' }),
  table: translate({ id: 'ecosystem.view.table', message: 'Table', description: 'Products from Zaions: one of three ways to show the list' }),
};

/** Whether a `?view=` value names one of the three views. */
export const isView = (value: string | null): value is EcosystemView => value !== null && (VIEWS as readonly string[]).includes(value);

/** A product's own mark on a white tile, so every mark reads on light and dark alike. */
function ProductMark({ product }: { readonly product: EcosystemProduct }): ReactNode {
  return (
    <span className={styles.mark}>
      <img src={`/img/ecosystem/${product.id}.svg`} alt="" width={32} height={32} loading="lazy" decoding="async" />
    </span>
  );
}

function VisitLink({ product }: { readonly product: EcosystemProduct }): ReactNode {
  return <ExternalLink href={product.url} className={`button button--outline button--primary ${styles.tap}`}>{visitLabel(product)}</ExternalLink>;
}

function DetailsLink({ product }: { readonly product: EcosystemProduct }): ReactNode {
  return (
    <Link to={`/ecosystem/${product.id}/`} className={`button button--link ${styles.tap}`} aria-label={detailsLabel(product)}>
      {DETAILS}
    </Link>
  );
}

function PlatformChips({ product }: { readonly product: EcosystemProduct }): ReactNode {
  return (
    <ul className={styles.platforms}>
      {productPlatforms(product).map(([key]) => <li key={key}>{platformLabel(key)}</li>)}
    </ul>
  );
}

/** The name, with "Developer" over it when the row is a person. */
function NameBlock({ product }: { readonly product: EcosystemProduct }): ReactNode {
  return (
    <>
      {product.kind === 'developer' && <p className={styles.kind}>{DEVELOPER}</p>}
      <Heading as="h2" className={styles.productName}>{product.name}</Heading>
    </>
  );
}

function AsCards({ products, lineOf }: Shown): ReactNode {
  return (
    <ul className={styles.grid}>
      {products.map((product) => (
        <li key={product.id} className={styles.card}>
          <div className={styles.name}>
            <ProductMark product={product} />
            <div><NameBlock product={product} /></div>
          </div>
          <p className={styles.cardLine}>{lineOf(product.id)}</p>
          <div className={styles.cardFoot}>
            <p className={styles.cardHost}>{productHost(product)}</p>
            <div className={styles.actions}>
              <VisitLink product={product} />
              <DetailsLink product={product} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function AsList({ products, lineOf }: Shown): ReactNode {
  return (
    <ul className={styles.list}>
      {products.map((product) => (
        <li key={product.id} className={styles.listRow}>
          <ProductMark product={product} />
          <div>
            <NameBlock product={product} />
            <p className={styles.cardLine}>{lineOf(product.id)}</p>
            <PlatformChips product={product} />
          </div>
          <div className={styles.actions}>
            <VisitLink product={product} />
            <DetailsLink product={product} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/* A table wider than a phone scrolls inside its own box; the box is a named region a keyboard can reach. */
function AsTable({ products, lineOf }: Shown): ReactNode {
  return (
    <div className={styles.tableWrap} role="region" aria-label={translate({ id: 'ecosystem.table', message: 'Products from Zaions, as a table', description: 'Read out for the box the table scrolls in' })} tabIndex={0}>
      <table className={styles.table}>
        <caption className="sr-only">{PRODUCTS_TITLE}</caption>
        <thead>
          <tr>
            <th scope="col">{translate({ id: 'ecosystem.column.product', message: 'Product', description: 'Products from Zaions, the table: a column’s heading' })}</th>
            <th scope="col">{translate({ id: 'ecosystem.column.line', message: 'What it does', description: 'Products from Zaions, the table: a column’s heading' })}</th>
            <th scope="col">{translate({ id: 'ecosystem.column.platforms', message: 'Platforms', description: 'Products from Zaions, the table: a column’s heading' })}</th>
            <th scope="col">{translate({ id: 'ecosystem.column.links', message: 'Links', description: 'Products from Zaions, the table: a column’s heading, over the two links of each product' })}</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <th scope="row">
                {product.name}
                {product.kind === 'developer' && <span className={styles.kind}>{DEVELOPER}</span>}
              </th>
              <td>{lineOf(product.id)}</td>
              <td><PlatformChips product={product} /></td>
              <td>
                <div className={styles.actions}>
                  <VisitLink product={product} />
                  <DetailsLink product={product} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface Shown {
  readonly products: readonly EcosystemProduct[];
  readonly lineOf: (id: string) => string;
}

/**
 * The view picker and the view. React Aria's radio group: one tab stop, arrows move and choose, and the choice lives
 * in the address (`?view=`), so a refresh or a shared link opens the same view. The arrows go the way the page is read;
 * without its language, React Aria would go by the browser's.
 *
 * @param props.products - the products to show, in page order
 * @param props.view - the view the address names
 * @param props.onView - called with the view a reader picks
 */
export default function EcosystemViews({
  products,
  view,
  onView,
}: {
  readonly products: readonly EcosystemProduct[];
  readonly view: EcosystemView;
  readonly onView: (next: EcosystemView) => void;
}): ReactNode {
  const lineOf = useProductLines();
  const { i18n: { currentLocale } } = useDocusaurusContext();
  return (
    <>
      <I18nProvider locale={languageOf(currentLocale).tag}>
        <RadioGroup
          aria-label={translate({ id: 'ecosystem.view', message: 'Show the products as', description: 'Read out for the choice between Cards, List and Table' })}
          value={view}
          orientation="horizontal"
          onChange={(next) => { if (isView(next)) onView(next); }}
          className={styles.views}
        >
          {VIEWS.map((option) => (
            <RadioField key={option} value={option} className={styles.viewField}>
              <RadioButton className={styles.view}>{VIEW_LABEL[option]}</RadioButton>
            </RadioField>
          ))}
        </RadioGroup>
      </I18nProvider>
      <div className={styles.shown}>
        {view === 'list'
          ? <AsList products={products} lineOf={lineOf} />
          : view === 'table'
            ? <AsTable products={products} lineOf={lineOf} />
            : <AsCards products={products} lineOf={lineOf} />}
      </div>
    </>
  );
}
