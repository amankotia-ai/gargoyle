/**
 * Static pre-render script.
 *
 * Run after:
 *   1. vite build          (produces dist/ with browser bundle + index.html)
 *   2. vite build --ssr    (produces dist/.server/entry-server.js)
 *
 * This script imports the SSR bundle, renders each public route to an HTML
 * string, injects it into the index.html template, and writes
 * dist/{route}/index.html so each URL is served as a static page with full
 * content visible to crawlers that don't execute JavaScript.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverBundlePath = path.join(distDir, '.server', 'entry-server.js');
// The same base the bundles were built with (vite.config.ts): "/" normally, "/gargoyle/" for the Pages review build.
const BASE = process.env.BASE_PATH || '/';

// Public routes to pre-render (excludes /account and /design-system which are
// gated or dev-only and gain nothing from static crawling). Blog posts are read from content/blog: every
// markdown file with a `slug:` in its front matter (README.md has none), so a new post is pre-rendered without
// editing this list.
const blogDir = path.join(rootDir, 'content', 'blog');
const blogSlugs = fs
  .readdirSync(blogDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => fs.readFileSync(path.join(blogDir, f), 'utf-8').match(/^---[\s\S]*?^slug:\s*["']?([^"'\s]+)["']?\s*$/m)?.[1])
  .filter(Boolean)
  .sort();

const routes = [
  '/',
  '/services',
  '/solutions',
  '/pricing',
  '/about',
  '/contact',
  '/blog',
  ...blogSlugs.map((slug) => `/blog/${slug}`),
];

// Read the Vite-built index.html as the base template
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

// Import the SSR bundle built by `vite build --ssr`
const { render, pageSource } = await import(serverBundlePath);

// Vite's client manifest (build.manifest in vite.config.ts). Pages are lazy chunks on the client, so without this
// a page's own CSS would only arrive after its JS, and the static HTML would shift once it did. For each route we
// link the page chunk's CSS and modulepreload its JS (and the chunks it imports), skipping the main entry, which
// index.html already loads.
const manifestPath = path.join(distDir, '.vite', 'manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) : null;
function pageAssets(src) {
  const css = new Set();
  const js = new Set();
  const seen = new Set();
  const walk = (key) => {
    const chunk = manifest?.[key];
    if (!chunk || seen.has(key) || chunk.isEntry) return;
    seen.add(key);
    js.add(chunk.file);
    (chunk.css || []).forEach((f) => css.add(f));
    (chunk.imports || []).forEach(walk);
  };
  if (src) walk(src);
  return [
    ...[...css].map((f) => `<link rel="stylesheet" crossorigin href="${BASE}${f}">`),
    ...[...js].map((f) => `<link rel="modulepreload" crossorigin href="${BASE}${f}">`),
  ];
}

// Static copies of the tags Helmet owns, taken out of the template so none is ever doubled.
function stripHeadTags(html) {
  return html
    .replace(/\s*<meta\s+name="description"[^>]*>/g, '')
    .replace(/\s*<meta\s+(?:property="og:[^"]*"|name="twitter:[^"]*")[^>]*>/g, '')
    .replace(/\s*<link\s+rel="canonical"[^>]*>/g, '');
}

// Fill the shell's default og:/twitter: title and description (data-mirror="title" or "description") with the
// page's own <title> and meta description, then drop the marker. Helmet has already HTML-escaped both values.
function mirrorPageTitle(metaTags, titleTag) {
  if (!metaTags) return metaTags;
  const title = titleTag.match(/<title[^>]*>([^<]*)<\/title>/)?.[1];
  const description = metaTags.match(/<meta\b[^>]*\bname="description"[^>]*>/)?.[0].match(/\bcontent="([^"]*)"/)?.[1];
  return metaTags.replace(/<meta\b[^>]*\bdata-mirror="(title|description)"[^>]*>/g, (tag, what) => {
    const value = what === 'title' ? title : description;
    const filled = value == null ? tag : tag.replace(/\bcontent="[^"]*"/, `content="${value}"`);
    return filled.replace(/\s*data-mirror="[^"]*"/, '');
  });
}

let successCount = 0;
let errorCount = 0;

for (const route of routes) {
  try {
    const { html, helmet } = render(route);

    // The template's head with any static description, canonical, Open Graph or Twitter tag taken out: Helmet
    // owns all of them (src/site/shell/Meta.tsx sets the defaults, pages override), so each appears exactly once.
    let pageHtml = stripHeadTags(template);

    // Inject page-specific <title> from react-helmet-async (overrides the
    // generic default in index.html so each page has the right title in the
    // static HTML that crawlers see)
    const titleTag = helmet?.title?.toString?.()?.trim();
    if (titleTag && titleTag !== '<title></title>') {
      pageHtml = pageHtml.replace(/<title>[^<]*<\/title>/, titleTag);
    }

    // Inject the page chunk's CSS and JS preloads, then the page's own <link> and <script> tags from Helmet
    // (canonical links, JSON-LD structured data) before </head>, so crawlers that do not run JavaScript see them.
    const headExtras = [
      ...pageAssets(pageSource?.(route)),
      helmet?.link?.toString?.()?.trim(),
      helmet?.script?.toString?.()?.trim(),
    ]
      .filter(Boolean)
      .join('\n    ');
    if (headExtras) {
      pageHtml = pageHtml.replace('</head>', `    ${headExtras}\n  </head>`);
    }

    // Inject Helmet's <meta> tags (description, Open Graph, Twitter) right after <meta charset>. The default
    // og:/twitter: title and description (marked data-mirror) take the page's own title and description.
    const metaTags = mirrorPageTitle(helmet?.meta?.toString?.()?.trim() ?? '', titleTag ?? '');
    if (metaTags) {
      pageHtml = pageHtml.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${metaTags}`);
    }

    // Inject pre-rendered HTML into the root div (last, so nothing above can match inside the page body)
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    // Determine output path: "/" -> dist/index.html, "/foo" -> dist/foo/index.html
    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');

    console.log(`  [ok] ${route}`);
    successCount++;
  } catch (err) {
    console.error(`  [error] ${route}:`, err.message);
    errorCount++;
  }
}

// Clean up the server bundle and the manifest: neither is needed at runtime
fs.rmSync(path.join(distDir, '.server'), { recursive: true, force: true });
fs.rmSync(path.join(distDir, '.vite'), { recursive: true, force: true });

console.log(`\nPre-render complete: ${successCount} pages, ${errorCount} errors.`);
if (errorCount > 0) process.exit(1);
