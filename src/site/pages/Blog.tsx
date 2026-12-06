import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Helmet } from 'react-helmet-async';
import PostList from '../blog/PostList';
import JsonLd from '../blog/JsonLd';
import { categories, posts } from '../blog/posts';
import {
  BLOG_DESCRIPTION,
  BLOG_NAME,
  BLOG_PATH,
  BLOG_TITLE,
  LOCALE,
  SITE_NAME,
  absoluteUrl,
  blogJsonLd,
} from '../blog/seo';
import { blogCss } from '../blog/styles';
import { slugify } from '../blog/markdown';

const ALL = 'All';

/* The journal index: SectionHead with the page's h1, underline tabs to filter by topic, then every post as a
   numbered row on rules. Posts come from content/blog/*.md (see ../blog/posts.ts). */
export default function Blog() {
  const [topic, setTopic] = useState(ALL);
  const tabs = useMemo(() => [ALL, ...categories], []);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = topic === ALL ? posts : posts.filter((p) => p.category === topic);
  const tabId = (t: string) => `bl-tab-${slugify(t)}`;
  const canonical = absoluteUrl(BLOG_PATH);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.indexOf(topic);
    const next =
      e.key === 'ArrowRight' ? (i + 1) % tabs.length
      : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length
      : e.key === 'Home' ? 0
      : e.key === 'End' ? tabs.length - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    setTopic(tabs[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <Helmet>
        <title>{BLOG_TITLE}</title>
        <meta name="description" content={BLOG_DESCRIPTION} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content={LOCALE} />
        <meta property="og:title" content={BLOG_NAME} />
        <meta property="og:description" content={BLOG_DESCRIPTION} />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={BLOG_NAME} />
        <meta name="twitter:description" content={BLOG_DESCRIPTION} />
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: blogCss }} />

      <section className="bl-s bl-top bl-s--last">
        <div className="g-head g-grid">
          <h1 className="g-display">Honest answers.</h1>
          <p className="g-lead">
            The questions we hear most often from homeowners considering smart automation.{' '}
            <span>We answer them plainly.</span>
          </p>
        </div>

        {tabs.length > 2 && (
          <div className="g-stabs bl-tabs" role="tablist" aria-label="Topic" onKeyDown={onKey}>
            {tabs.map((t, i) => {
              const on = t === topic;
              return (
                <button
                  key={t}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(t)}
                  aria-selected={on}
                  aria-controls="bl-posts"
                  tabIndex={on ? 0 : -1}
                  className={on ? 'on' : undefined}
                  onClick={() => setTopic(t)}
                >
                  {t}
                </button>
              );
            })}
          </div>
        )}

        <div id="bl-posts" {...(tabs.length > 2 ? { role: 'tabpanel', 'aria-labelledby': tabId(topic) } : {})}>
          <PostList posts={shown} ruled={tabs.length <= 2} />
        </div>
      </section>

      <JsonLd data={blogJsonLd(posts)} />
    </>
  );
}
