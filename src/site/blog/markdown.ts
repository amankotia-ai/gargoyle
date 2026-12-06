/**
 * A small Markdown reader for the journal posts.
 *
 * It covers what content/blog/*.md uses: ATX headings, paragraphs, bullet and
 * numbered lists (items may be separated by blank lines), block quotes,
 * horizontal rules, **bold**, *italic*, `code` and [links](/path). It returns a
 * plain data tree that Prose.tsx turns into React elements, so no post text is
 * ever injected as raw HTML.
 */

export type Inline =
  | { t: 'text'; v: string }
  | { t: 'strong'; c: Inline[] }
  | { t: 'em'; c: Inline[] }
  | { t: 'code'; v: string }
  | { t: 'link'; href: string; c: Inline[] };

export type Block =
  | { t: 'h'; level: 1 | 2 | 3 | 4; id: string; text: string; c: Inline[] }
  | { t: 'p'; c: Inline[] }
  | { t: 'ul'; items: Inline[][] }
  | { t: 'ol'; start: number; items: Inline[][] }
  | { t: 'quote'; c: Inline[] }
  | { t: 'hr' };

const HEADING = /^(#{1,6})[ \t]+(.*?)[ \t]*#*[ \t]*$/;
const RULE = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const BULLET = /^ {0,3}[-*+][ \t]+(.*)$/;
const NUMBER = /^ {0,3}(\d{1,9})[.)][ \t]+(.*)$/;
const QUOTE = /^ {0,3}>[ \t]?(.*)$/;

function startsBlock(line: string): boolean {
  return HEADING.test(line) || RULE.test(line) || BULLET.test(line) || NUMBER.test(line) || QUOTE.test(line);
}

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks: Block[] = [];
  const ids = new Map<string, number>();
  let i = 0;

  const uniqueId = (text: string) => {
    const base = slugify(text) || 'section';
    const seen = ids.get(base) ?? 0;
    ids.set(base, seen + 1);
    return seen ? `${base}-${seen + 1}` : base;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    const heading = line.match(HEADING);
    if (heading) {
      const level = Math.min(heading[1].length, 4) as 1 | 2 | 3 | 4;
      const c = parseInline(heading[2]);
      const text = plainText(c);
      blocks.push({ t: 'h', level, id: uniqueId(text), text, c });
      i++;
      continue;
    }

    if (RULE.test(line)) {
      blocks.push({ t: 'hr' });
      i++;
      continue;
    }

    const bullet = BULLET.test(line);
    const number = line.match(NUMBER);
    if (bullet || number) {
      const pattern = bullet ? BULLET : NUMBER;
      const items: string[] = [];
      while (i < lines.length) {
        const current = lines[i];
        const item = current.match(pattern);
        if (item) {
          items.push(bullet ? item[1] : item[2]);
          i++;
          continue;
        }
        if (!current.trim()) {
          // A blank line ends the list unless the next text line is another
          // item of the same kind (loose list) or an indented continuation.
          let j = i + 1;
          while (j < lines.length && !lines[j].trim()) j++;
          if (j < lines.length && pattern.test(lines[j])) {
            i = j;
            continue;
          }
          if (j < lines.length && /^( {2,}|\t)/.test(lines[j]) && items.length) {
            items[items.length - 1] += ' ' + lines[j].trim();
            i = j + 1;
            continue;
          }
          break;
        }
        if (startsBlock(current)) break;
        items[items.length - 1] += ' ' + current.trim();
        i++;
      }
      const parsed = items.map((text) => parseInline(text));
      blocks.push(bullet ? { t: 'ul', items: parsed } : { t: 'ol', start: Number(number![1]), items: parsed });
      continue;
    }

    if (QUOTE.test(line)) {
      const parts: string[] = [];
      while (i < lines.length && lines[i].trim()) {
        const q = lines[i].match(QUOTE);
        parts.push(q ? q[1] : lines[i].trim());
        i++;
      }
      blocks.push({ t: 'quote', c: parseInline(parts.join(' ')) });
      continue;
    }

    const parts: string[] = [];
    while (i < lines.length && lines[i].trim() && !(parts.length && startsBlock(lines[i]))) {
      parts.push(lines[i].trim());
      i++;
    }
    blocks.push({ t: 'p', c: parseInline(parts.join(' ')) });
  }

  return blocks;
}

export function parseInline(source: string): Inline[] {
  const out: Inline[] = [];
  let buffer = '';
  let i = 0;

  const flush = () => {
    if (buffer) out.push({ t: 'text', v: buffer });
    buffer = '';
  };

  while (i < source.length) {
    const ch = source[i];

    if (ch === '\\' && i + 1 < source.length && /[\\`*_{}[\]()#+\-.!>]/.test(source[i + 1])) {
      buffer += source[i + 1];
      i += 2;
      continue;
    }

    if (ch === '`') {
      const end = source.indexOf('`', i + 1);
      if (end > i + 1) {
        flush();
        out.push({ t: 'code', v: source.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    if ((ch === '*' || ch === '_') && source[i + 1] === ch) {
      const marker = ch + ch;
      const end = source.indexOf(marker, i + 2);
      if (end > i + 2 && source[i + 2] !== ' ' && source[end - 1] !== ' ') {
        flush();
        out.push({ t: 'strong', c: parseInline(source.slice(i + 2, end)) });
        i = end + 2;
        continue;
      }
    }

    if (ch === '*' || ch === '_') {
      const before = i > 0 ? source[i - 1] : ' ';
      const opens = source[i + 1] && source[i + 1] !== ' ' && (ch === '*' || !/[A-Za-z0-9]/.test(before));
      if (opens) {
        const end = findEmphasisEnd(source, i + 1, ch);
        if (end > i + 1) {
          flush();
          out.push({ t: 'em', c: parseInline(source.slice(i + 1, end)) });
          i = end + 1;
          continue;
        }
      }
    }

    if (ch === '[') {
      const close = findBracketEnd(source, i);
      if (close > i && source[close + 1] === '(') {
        const end = source.indexOf(')', close + 2);
        if (end > close + 1) {
          const href = source.slice(close + 2, end).trim().split(/\s+/)[0] ?? '';
          flush();
          out.push({ t: 'link', href, c: parseInline(source.slice(i + 1, close)) });
          i = end + 1;
          continue;
        }
      }
    }

    buffer += ch;
    i++;
  }

  flush();
  return out;
}

function findEmphasisEnd(source: string, from: number, marker: string): number {
  for (let j = from; j < source.length; j++) {
    if (source[j] === '\\') {
      j++;
      continue;
    }
    if (source[j] !== marker) continue;
    if (source[j + 1] === marker) {
      // Skip a nested strong marker as a pair.
      j++;
      continue;
    }
    if (source[j - 1] === ' ') continue;
    if (marker === '_' && /[A-Za-z0-9]/.test(source[j + 1] ?? '')) continue;
    return j;
  }
  return -1;
}

function findBracketEnd(source: string, open: number): number {
  let depth = 0;
  for (let j = open; j < source.length; j++) {
    if (source[j] === '\\') {
      j++;
      continue;
    }
    if (source[j] === '[') depth++;
    if (source[j] === ']') {
      depth--;
      if (depth === 0) return j;
    }
  }
  return -1;
}

export function plainText(nodes: Inline[]): string {
  return nodes.map((n) => (n.t === 'text' || n.t === 'code' ? n.v : plainText(n.c))).join('');
}

export function blockText(block: Block): string {
  switch (block.t) {
    case 'h':
      return block.text;
    case 'p':
    case 'quote':
      return plainText(block.c);
    case 'ul':
    case 'ol':
      return block.items.map(plainText).join(' ');
    default:
      return '';
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
