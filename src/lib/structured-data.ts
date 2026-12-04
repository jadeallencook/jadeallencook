// Structured data (JSON-LD) shared across pages. The default layout prints
// the site-level Person + WebSite on every page, plus any page-specific
// nodes passed through its `schema` prop, as one @graph.
//
// Only use facts already shown on the site: names, links and prices come
// from the same data the pages render, so the markup can't drift from them.
import { navGroups } from '../components/nav-links';

export const SITE_URL = 'https://jadeallencook.com';

// Stable ids so page nodes can point at the person and site without
// repeating them (e.g. a BlogPosting's author).
export const personId = `${SITE_URL}/#person`;
export const websiteId = `${SITE_URL}/#website`;

export type SchemaNode = Record<string, unknown>;

/** Canonical URL for a path: absolute, no trailing slash except the root. */
export function canonicalUrl(pathname: string): string {
  return new URL(pathname.replace(/(.)\/$/, '$1'), SITE_URL).href;
}

// The footer's "Follow" links (the Connect nav group).
const socialLinks = navGroups.find((group) => group.label === 'Connect')!.items;

export const person: SchemaNode = {
  '@type': 'Person',
  '@id': personId,
  name: 'Jade Allen Cook',
  url: `${SITE_URL}/`,
  email: 'mailto:jadeallencook@protonmail.com',
  telephone: '+1-510-255-5233',
  // "Based in Oakland" (the /time-back header).
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Oakland',
    addressRegion: 'CA',
    addressCountry: 'US',
  },
  sameAs: socialLinks.map((link) => link.href),
};

export const website: SchemaNode = {
  '@type': 'WebSite',
  '@id': websiteId,
  name: 'Jade Allen Cook',
  url: `${SITE_URL}/`,
  inLanguage: 'en-US',
  publisher: { '@id': personId },
};

/** "$1,950" → 1950 */
export function priceNumber(price: string): number {
  return Number(price.replace(/[^0-9.]/g, ''));
}

/**
 * FAQPage node for questions shown on the page. Pass the same array the
 * page renders so the markup always matches the visible text.
 */
export function faqPage(
  pathname: string,
  faqs: ReadonlyArray<{ question: string; answer: string }>,
): SchemaNode {
  const url = canonicalUrl(pathname);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    isPartOf: { '@id': websiteId },
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
