import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import type { Block, Inline } from './markdown';
import { SITE_URL } from './seo';

const OWN_SITE = new RegExp(`^${SITE_URL.replace(/[.]/g, '\\.')}(?=/|$)`, 'i');
const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//');
const isExternal = (href: string) => /^https?:\/\//i.test(href);
/* Posts sometimes link to the site by its full address: route those in the app like any other page link. */
const localPath = (href: string) => (OWN_SITE.test(href) ? href.replace(OWN_SITE, '') || '/' : href);

export function Inlines({ nodes }: { nodes: Inline[] }) {
  return (
    <>
      {nodes.map((n, i) => {
        const node = n.t === 'link' ? { ...n, href: localPath(n.href) } : n;
        switch (node.t) {
          case 'text':
            return <Fragment key={i}>{node.v}</Fragment>;
          case 'strong':
            return (
              <strong key={i}>
                <Inlines nodes={node.c} />
              </strong>
            );
          case 'em':
            return (
              <em key={i}>
                <Inlines nodes={node.c} />
              </em>
            );
          case 'code':
            return <code key={i}>{node.v}</code>;
          case 'link':
            if (isInternal(node.href)) {
              return (
                <Link key={i} to={node.href}>
                  <Inlines nodes={node.c} />
                </Link>
              );
            }
            return (
              <a key={i} href={node.href} {...(isExternal(node.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <Inlines nodes={node.c} />
              </a>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

/** Post body: headings, paragraphs and lists inside the Article column. */
export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.t) {
          case 'h': {
            const Tag = block.level <= 2 ? 'h2' : block.level === 3 ? 'h3' : 'h4';
            return (
              <Tag key={i} id={block.id}>
                <Inlines nodes={block.c} />
              </Tag>
            );
          }
          case 'p':
            return (
              <p key={i}>
                <Inlines nodes={block.c} />
              </p>
            );
          case 'ul':
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Inlines nodes={item} />
                  </li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={i} start={block.start} style={{ counterReset: `bp-ol ${block.start - 1}` }}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Inlines nodes={item} />
                  </li>
                ))}
              </ol>
            );
          case 'quote':
            return (
              <blockquote key={i}>
                <p>
                  <Inlines nodes={block.c} />
                </p>
              </blockquote>
            );
          case 'hr':
            return <hr key={i} />;
          default:
            return null;
        }
      })}
    </>
  );
}
