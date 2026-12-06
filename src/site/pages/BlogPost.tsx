import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import PostList from '../blog/PostList';
import JsonLd from '../blog/JsonLd';
import { Inlines, Prose } from '../blog/Prose';
import { formatDate, getPost, getRelated, type Post } from '../blog/posts';
import { BLOG_NAME, BLOG_PATH, LOCALE, SITE_NAME, TITLE_SUFFIX, absoluteUrl, postJsonLd, postTitle } from '../blog/seo';
import { blogCss } from '../blog/styles';

/* A journal post: design-system/components/Article. Display title, meta row under an ink rule, the first
   paragraph as the lead, then title-size subheads and 18px prose at 64ch in columns 1 to 7, with a sticky
   "In this post" list in 9 to 12. Ends with the estimator call to action, then two related posts. */
export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPost(slug);
  if (!post) return <Missing />;
  return <Article key={post.slug} post={post} />;
}

function Article({ post }: { post: Post }) {
  const related = getRelated(post);
  const url = absoluteUrl(post.path);
  const current = useCurrentSection(post);

  return (
    <>
      <Helmet>
        <title>{postTitle(post)}</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content={LOCALE} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content={url} />
        {post.datePublished && <meta property="article:published_time" content={post.datePublished} />}
        {post.dateModified && <meta property="article:modified_time" content={post.dateModified} />}
        <meta property="article:section" content={post.category} />
        {post.keywords.map((k) => (
          <meta key={k} property="article:tag" content={k} />
        ))}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: blogCss }} />

      <article className="bl-s bp-top" aria-labelledby="bp-title">
        <div className="g-grid bp-head">
          <nav className="bp-crumb" aria-label="Breadcrumb">
            <Link to={BLOG_PATH}>{BLOG_NAME}</Link>
          </nav>
          <h1 className="g-display" id="bp-title">
            {post.title}
          </h1>
        </div>

        <div className="g-grid bp-body">
          <div className="g-article bp-prose">
            <div className="g-article__meta">
              <span>{post.category}</span>
              <span>{post.readingMinutes} min read</span>
              {post.dateModified && (
                <time dateTime={post.dateModified}>Updated {formatDate(post.dateModified)}</time>
              )}
            </div>
            {post.lead && (
              <p className="g-lead bp-lead">
                <Inlines nodes={post.lead} />
              </p>
            )}
            <Prose blocks={post.blocks} />
            <div className="bp-end">
              <Link className="g-btn" to="/pricing">
                <i></i>Estimate your home
              </Link>
              <Link className="g-link" to="/contact">
                Book a consultation
              </Link>
            </div>
          </div>

          {post.sections.length > 1 && (
            <nav className="bp-toc" aria-labelledby="bp-toc-head">
              <p id="bp-toc-head">In this post</p>
              <ol>
                {post.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} aria-current={current === s.id ? 'location' : undefined}>
                      {s.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="bl-s bl-s--last bp-related" aria-labelledby="bp-related-head">
          <div className="g-head">
            <h2 className="g-display" id="bp-related-head">
              Continue reading.
            </h2>
          </div>
          <PostList posts={related} headingLevel={3} ruled />
        </section>
      )}

      <JsonLd data={postJsonLd(post)} />
    </>
  );
}

/* Which subhead the reader is in: the last one whose top has passed the header. Client only. */
function useCurrentSection(post: Post): string | null {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const ids = post.sections.map((s) => s.id);
    if (ids.length < 2) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = 140;
      let active: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [post]);

  return current;
}

function Missing() {
  return (
    <>
      <Helmet>
        <title>{`Article not found | ${TITLE_SUFFIX}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: blogCss }} />
      <section className="bl-s bl-s--last bp-top bp-missing">
        <h1 className="g-display">Article not found.</h1>
        <Link className="g-link" to={BLOG_PATH}>
          Back to the journal
        </Link>
      </section>
    </>
  );
}
