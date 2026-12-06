/**
 * The journal's single source of posts: every content/blog/*.md file with a
 * front matter `slug` (README.md has none and is skipped).
 *
 * Front matter wins over the fallbacks below. The fallbacks exist because the
 * posts do not yet carry every field the pages need; add `category`, `date`,
 * `updated` or `related` to a post's front matter and its entry here stops
 * mattering.
 */
import { fmList, fmString, splitFrontMatter } from './frontmatter';
import { blockText, parseMarkdown, type Block, type Inline } from './markdown';

export interface Post {
  slug: string;
  path: string;
  title: string;
  description: string;
  keywords: string[];
  author: string;
  status: string;
  category: string;
  /** ISO date (YYYY-MM-DD). */
  datePublished: string;
  /** ISO date (YYYY-MM-DD). */
  dateModified: string;
  wordCount: number;
  readingMinutes: number;
  /** The first paragraph, shown as the article lead. */
  lead: Inline[] | null;
  /** Everything after the lead. */
  blocks: Block[];
  /** Second-level headings, for the "In this post" list. */
  sections: { id: string; text: string }[];
  related: string[];
}

const files = import.meta.glob('/content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** Categories the old journal pages gave each post. */
const CATEGORY: Record<string, string> = {
  'what-a-smart-home-costs-in-india': 'Pricing',
  'apple-homekit-vs-alexa-google-home-privacy': 'Privacy',
  'smart-home-new-build-vs-retrofit': 'Planning',
  'smart-home-power-cuts-weak-wifi-india': 'Reliability',
  'homekit-smart-home-installation-india': 'Installation',
  // New for this post (it had no category before): a draft for the founder.
  'best-smart-locks-apple-home-india': 'Security',
};

/**
 * Dates for posts whose front matter has no `date` / `updated`. Published is
 * the day the file was first committed (or created, if not yet committed);
 * modified is its latest edit. Replace with the real publication dates.
 */
const DATES: Record<string, { published: string; modified: string }> = {
  'what-a-smart-home-costs-in-india': { published: '2026-06-22', modified: '2026-06-22' },
  'apple-homekit-vs-alexa-google-home-privacy': { published: '2026-06-22', modified: '2026-06-22' },
  'smart-home-new-build-vs-retrofit': { published: '2026-06-22', modified: '2026-06-22' },
  'smart-home-power-cuts-weak-wifi-india': { published: '2026-06-22', modified: '2026-06-24' },
  'homekit-smart-home-installation-india': { published: '2026-06-22', modified: '2026-06-22' },
  'best-smart-locks-apple-home-india': { published: '2026-07-01', modified: '2026-07-01' },
};

/** Related reading, carried over from the old post page. */
const RELATED: Record<string, string[]> = {
  'what-a-smart-home-costs-in-india': ['homekit-smart-home-installation-india', 'smart-home-new-build-vs-retrofit'],
  'apple-homekit-vs-alexa-google-home-privacy': ['what-a-smart-home-costs-in-india', 'homekit-smart-home-installation-india'],
  'smart-home-new-build-vs-retrofit': ['what-a-smart-home-costs-in-india', 'smart-home-power-cuts-weak-wifi-india'],
  'smart-home-power-cuts-weak-wifi-india': ['smart-home-new-build-vs-retrofit', 'homekit-smart-home-installation-india'],
  'homekit-smart-home-installation-india': ['what-a-smart-home-costs-in-india', 'smart-home-new-build-vs-retrofit'],
  'best-smart-locks-apple-home-india': ['apple-homekit-vs-alexa-google-home-privacy', 'smart-home-power-cuts-weak-wifi-india'],
};

/** The old journal's running order, used to break ties between equal dates. */
const ORDER = [
  'what-a-smart-home-costs-in-india',
  'apple-homekit-vs-alexa-google-home-privacy',
  'smart-home-new-build-vs-retrofit',
  'smart-home-power-cuts-weak-wifi-india',
  'homekit-smart-home-installation-india',
  'best-smart-locks-apple-home-india',
];

const WORDS_PER_MINUTE = 200;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}/;

function isoDate(value: string | undefined): string | undefined {
  const match = value?.match(ISO_DATE);
  return match ? match[0] : undefined;
}

function toPost(raw: string): Post | null {
  const { data, body } = splitFrontMatter(raw);
  const slug = fmString(data, 'slug');
  const title = fmString(data, 'title');
  if (!slug || !title) return null;

  let blocks = parseMarkdown(body);
  // The page prints the title as its h1, so a leading `# Title` in the body is
  // a repeat; any other first-level heading becomes a second-level one.
  if (blocks[0]?.t === 'h' && blocks[0].level === 1) blocks = blocks.slice(1);
  blocks = blocks.map((b) => (b.t === 'h' && b.level === 1 ? { ...b, level: 2 } : b));

  const wordCount = blocks
    .map(blockText)
    .join(' ')
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9₹]/.test(w)).length;

  const lead = blocks[0]?.t === 'p' ? blocks[0].c : null;
  const rest = lead ? blocks.slice(1) : blocks;

  const fallback = DATES[slug];
  const datePublished = isoDate(fmString(data, 'date')) ?? fallback?.published ?? '';
  const dateModified = isoDate(fmString(data, 'updated')) ?? fallback?.modified ?? datePublished;

  return {
    slug,
    path: `/blog/${slug}`,
    title,
    description: fmString(data, 'description') ?? '',
    keywords: fmList(data, 'keywords').length ? fmList(data, 'keywords') : fmList(data, 'tags'),
    author: fmString(data, 'author') ?? 'Gargoyle',
    status: fmString(data, 'status') ?? '',
    category: fmString(data, 'category') ?? CATEGORY[slug] ?? 'Journal',
    datePublished,
    dateModified: dateModified < datePublished ? datePublished : dateModified,
    wordCount,
    readingMinutes: Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE)),
    lead,
    blocks: rest,
    sections: rest.flatMap((b) => (b.t === 'h' && b.level === 2 ? [{ id: b.id, text: b.text }] : [])),
    related: fmList(data, 'related').length ? fmList(data, 'related') : RELATED[slug] ?? [],
  };
}

const rank = (slug: string) => {
  const i = ORDER.indexOf(slug);
  return i === -1 ? ORDER.length : i;
};

/** Every post, newest first. */
export const posts: Post[] = Object.keys(files)
  .sort()
  .map((file) => toPost(files[file]))
  .filter((p): p is Post => p !== null)
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished) || rank(a.slug) - rank(b.slug));

/** Categories in the old journal's running order (Pricing, Privacy, Planning, ...), new ones last. */
export const categories: string[] = Array.from(
  new Set([...posts].sort((a, b) => rank(a.slug) - rank(b.slug)).map((p) => p.category)),
);

/** Every post's route, for the prerender's route list. */
export const postPaths: string[] = posts.map((p) => p.path);

export function getPost(slug: string | undefined): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Related posts for the end of an article: the chosen ones first, then the newest others. */
export function getRelated(post: Post, count = 2): Post[] {
  const chosen = post.related.map(getPost).filter((p): p is Post => !!p && p.slug !== post.slug);
  const others = posts.filter((p) => p.slug !== post.slug && !chosen.includes(p));
  return [...chosen, ...others].slice(0, count);
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** "2026-06-22" to "22 June 2026", the same on server and client. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return '';
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
