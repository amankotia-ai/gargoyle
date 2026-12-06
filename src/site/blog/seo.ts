/**
 * Head tags and structured data for the journal.
 *
 * Titles and descriptions follow the old pages' pattern ("<title> | Gargoyle
 * HomeKit India"). Structured data is rendered into the page body by JsonLd so
 * it is part of the prerendered HTML; schema.org accepts JSON-LD anywhere in
 * the document.
 */
import type { Post } from './posts';

export const SITE_URL = 'https://gargoyle.in';
export const SITE_NAME = 'Gargoyle';
export const TITLE_SUFFIX = 'Gargoyle HomeKit India';
export const BLOG_PATH = '/blog';
export const BLOG_NAME = 'The Gargoyle Journal';
export const BLOG_TITLE = `Smart Home Journal | ${TITLE_SUFFIX}`;
export const BLOG_DESCRIPTION =
  'Honest guides on Apple HomeKit: pricing, privacy, installation, and what a smart home actually costs in India. Written by the Gargoyle team.';
export const LOCALE = 'en_IN';
export const LANGUAGE = 'en-IN';

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;
export const postTitle = (post: Post) => `${post.title} | ${TITLE_SUFFIX}`;

type Json = Record<string, unknown>;

const organization: Json = {
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: absoluteUrl('/logos/logo.svg') },
};

const blogRef: Json = {
  '@type': 'Blog',
  '@id': `${absoluteUrl(BLOG_PATH)}#blog`,
  name: BLOG_NAME,
  url: absoluteUrl(BLOG_PATH),
};

function author(post: Post): Json {
  return post.author === SITE_NAME
    ? { '@type': 'Organization', name: SITE_NAME, url: SITE_URL }
    : { '@type': 'Person', name: post.author };
}

function breadcrumbs(items: { name: string; path: string }[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function postSummary(post: Post): Json {
  return {
    '@type': 'BlogPosting',
    '@id': `${absoluteUrl(post.path)}#article`,
    headline: post.title,
    description: post.description,
    url: absoluteUrl(post.path),
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    articleSection: post.category,
  };
}

export function blogJsonLd(posts: Post[]): Json {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...blogRef,
        description: BLOG_DESCRIPTION,
        inLanguage: LANGUAGE,
        publisher: organization,
        blogPost: posts.map(postSummary),
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Journal', path: BLOG_PATH },
      ]),
    ],
  };
}

export function postJsonLd(post: Post): Json {
  const url = absoluteUrl(post.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...postSummary(post),
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        inLanguage: LANGUAGE,
        keywords: post.keywords.join(', ') || undefined,
        wordCount: post.wordCount,
        timeRequired: `PT${post.readingMinutes}M`,
        author: author(post),
        publisher: organization,
        isPartOf: blogRef,
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Journal', path: BLOG_PATH },
        { name: post.title, path: post.path },
      ]),
    ],
  };
}

/** JSON for a <script type="application/ld+json">, safe against "</script>" in text. */
export function serializeJsonLd(data: Json): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
