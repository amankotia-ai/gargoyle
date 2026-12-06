/**
 * Front matter for the posts in content/blog/*.md.
 *
 * The posts use a small YAML subset: `key: value`, quoted or bare strings,
 * inline arrays (`[a, "b c"]`) and `#` comment lines (the editorial NOTE lines,
 * which must never reach the page). This parser handles exactly that subset,
 * so the blog needs no YAML dependency in the browser bundle.
 */

export type FrontMatterValue = string | string[];
export type FrontMatter = Record<string, FrontMatterValue>;

const FENCE = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

export function splitFrontMatter(raw: string): { data: FrontMatter; body: string } {
  const match = raw.match(FENCE);
  if (!match) return { data: {}, body: raw };
  return { data: parseFrontMatter(match[1]), body: raw.slice(match[0].length) };
}

function parseFrontMatter(source: string): FrontMatter {
  const data: FrontMatter = {};
  for (const line of source.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const pair = trimmed.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!pair) continue;
    const [, key, value] = pair;
    data[key] = parseValue(value);
  }
  return data;
}

function parseValue(value: string): FrontMatterValue {
  const v = value.trim();
  if (v.startsWith('[')) {
    const end = v.lastIndexOf(']');
    return splitArray(v.slice(1, end === -1 ? undefined : end));
  }
  if (v.startsWith('"') || v.startsWith("'")) return unquote(v);
  // Bare value: drop a trailing YAML comment.
  return v.replace(/\s+#.*$/, '');
}

function unquote(v: string): string {
  const q = v[0];
  const end = v.lastIndexOf(q);
  const inner = end > 0 ? v.slice(1, end) : v.slice(1);
  return q === '"' ? inner.replace(/\\"/g, '"').replace(/\\\\/g, '\\') : inner.replace(/''/g, "'");
}

function splitArray(inner: string): string[] {
  const items: string[] = [];
  let current = '';
  let quote: string | null = null;
  for (const ch of inner) {
    if (quote) {
      current += ch;
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === ',') {
      items.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  items.push(current);
  return items
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => (item.startsWith('"') || item.startsWith("'") ? unquote(item) : item));
}

export function fmString(data: FrontMatter, key: string): string | undefined {
  const v = data[key];
  if (Array.isArray(v)) return v.join(', ');
  return v || undefined;
}

export function fmList(data: FrontMatter, key: string): string[] {
  const v = data[key];
  if (!v) return [];
  return Array.isArray(v) ? v : [v];
}
