import { Link } from 'react-router-dom';
import Head from './Head';
import { journal as copy } from './content';

/* Home step 8 (design-system/01-layout.md): the latest posts as text links, on rules instead of boxes. */
export default function Journal() {
  return (
    <section className="g-section g-section--cream" aria-labelledby="hm-journal">
      <Head id="hm-journal" h2={copy.h2} lead={copy.lead} />
      <ol className="hm-journal">
        {copy.posts.map((p) => (
          <li key={p.slug}>
            <Link to={`/blog/${p.slug}`} className="g-grid">
              <span className="hm-journal__tag">{p.tag}</span>
              <h3 className="heading">{p.title}</h3>
              <p>{p.description}</p>
            </Link>
          </li>
        ))}
      </ol>
      <p className="hm-journal__all"><Link className="g-link" to="/blog">{copy.all}</Link></p>
    </section>
  );
}
