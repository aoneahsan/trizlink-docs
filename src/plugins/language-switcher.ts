import { join } from 'node:path';

import type { LoadContext, Plugin } from '@docusaurus/types';

import { CHOICE_KEY, ONLINE, prefixOf, SOURCE } from '../lib/languages.ts';

/**
 * In the head of the English pages, before anything is painted.
 *
 * An English address says nothing about its reader, so somebody who chose another language in the list gets the page in
 * it. Only that choice counts, never the languages a browser asks for: whoever was sent an English page reads that page.
 *
 * GitHub Pages has one answer for an address without a page, the `404.html` at the root, which is English. Where the
 * address lies in another language's folder, it hands over to that language's own.
 */
const onEnglishPages = (others: readonly string[]): string => `(function(){try{
var o=${JSON.stringify(others)},p=location.pathname,l=p.split('/')[1],c;
if(o.indexOf(l)>=0){if(p!=='/'+l+'/404.html')location.replace('/'+l+'/404.html');return}
c=localStorage.getItem('${CHOICE_KEY}');
if(o.indexOf(c)>=0)location.replace('/'+c+p+location.search+location.hash)
}catch(e){}})()`;

/** The other half, in that language's pages: its `404.html` gets the address back that somebody asked for. */
const onPagesOf = (code: string): string => `(function(){
var f=document.referrer,o=location.origin;
if(location.pathname==='${prefixOf(code)}/404.html'&&f.indexOf(o+'${prefixOf(code)}/')===0)history.replaceState(null,'',f.slice(o.length))
})()`;

/**
 * What the site has with a second language online: the language button in the bar and the footer, a page's day and the names
 * of its other languages as this site's own table has them (`src/components/LanguageSwitcher`), and what a page does about
 * a reader's language before it is painted. While English is alone there is nothing to choose, and no part of this is in
 * the site.
 */
export default function languageSwitcher({ siteDir, i18n: { currentLocale } }: LoadContext): Plugin {
  const others = ONLINE.map(({ code }) => code).filter((code) => code !== SOURCE);
  return {
    name: 'language-switcher',
    getThemePath: () => join(siteDir, 'src/components/LanguageSwitcher/theme'),
    injectHtmlTags: () => ({ headTags: [{ tagName: 'script', innerHTML: currentLocale === SOURCE ? onEnglishPages(others) : onPagesOf(currentLocale) }] }),
  };
}
