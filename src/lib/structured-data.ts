// Structured data (JSON-LD) shared across pages. The default layout prints
// the site-level Person + WebSite on every page, plus any page-specific
// nodes passed through its `schema` prop, as one @graph.
//
// Only use facts already shown on the site: names, links and prices come
// from the same data the pages render, so the markup can't drift from them.
import { linkGroups } from '../components/nav-links';
import { HEADLINE, KNOWS_ABOUT, TITLE_LINE } from './positioning';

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

/**
 * BreadcrumbList from Home to the page. `trail` is the page's own crumb (and
 * any in between), with names that match the visible nav labels.
 */
export function breadcrumbList(
  pageUrl: string,
  trail: Array<{ name: string; url: string }>
): SchemaNode {
  const items = [{ name: 'Home', url: `${SITE_URL}/` }, ...trail];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// The footer's "Follow" links (the Connect nav group).
const socialLinks = linkGroups.find((group) => group.label === 'Connect')!.items;

export const person: SchemaNode = {
  '@type': 'Person',
  '@id': personId,
  name: 'Jade Allen Cook',
  url: `${SITE_URL}/`,
  // Title, one-liner and topics: src/lib/positioning.ts.
  jobTitle: TITLE_LINE,
  description: HEADLINE,
  knowsAbout: KNOWS_ABOUT,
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

/**
 * The /about page: a ProfilePage (also an AboutPage) whose main entity is the
 * site-level Person. `personDetails` adds facts the about page shows (they
 * merge into the same Person node by @id), so the site-wide Person stays
 * small.
 */
export function profilePage(options: {
  pageUrl: string;
  name: string;
  description: string;
  imageUrl: string;
  personDetails?: SchemaNode;
}): SchemaNode[] {
  const { pageUrl, name, description, imageUrl, personDetails } = options;
  return [
    {
      '@type': ['ProfilePage', 'AboutPage'],
      '@id': `${pageUrl}#page`,
      url: pageUrl,
      name,
      description,
      inLanguage: 'en-US',
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
      mainEntity: { '@id': personId },
      primaryImageOfPage: { '@type': 'ImageObject', url: imageUrl },
    },
    ...(personDetails ? [{ '@id': personId, ...personDetails }] : []),
  ];
}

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
