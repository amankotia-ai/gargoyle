import { Link } from 'react-router-dom';
import { formatDate, type Post } from './posts';

/**
 * Posts as numbered rows under a rule: number, category, title and summary,
 * then reading time and date. Used by the journal index and "Continue reading".
 */
export default function PostList({
  posts,
  headingLevel = 2,
  ruled = false,
}: {
  posts: Post[];
  headingLevel?: 2 | 3;
  /** Draw the ink rule above the first row (when no tabs sit on top). */
  ruled?: boolean;
}) {
  const Title = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <ol className={`bl-list${ruled ? ' bl-list--ruled' : ''}`}>
      {posts.map((post, i) => (
        <li key={post.slug}>
          <Link to={post.path} className="bl-row">
            <span className="bl-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="bl-cat">{post.category}</span>
            <div className="bl-main">
              <Title className="bl-title">{post.title}</Title>
              {post.description && <p className="bl-desc">{post.description}</p>}
            </div>
            <div className="bl-meta">
              <span>{post.readingMinutes} min read</span>
              {post.dateModified && (
                <time dateTime={post.dateModified}>Updated {formatDate(post.dateModified)}</time>
              )}
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
