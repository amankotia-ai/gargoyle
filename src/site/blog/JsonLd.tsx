import { serializeJsonLd } from './seo';

/**
 * Structured data rendered in the page body, so it is present in the
 * prerendered HTML without relying on the head injection in scripts/prerender.js.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
