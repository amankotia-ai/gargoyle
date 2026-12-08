import { Link } from 'react-router-dom';
import { journal as copy } from './content';
import Chapter from './Chapter';

/* Chapter nine: the camera rises and backs away until the lit house is small in its clearing, and the land around it
   fades to the night page the plan is drawn on next. The latest posts as text links on rules. */
export default function Journal() {
  return (
    <Chapter shot="journal" id="hm-journal">
      <h2 className="hm-ch__h" id="hm-journal">{copy.h2}</h2>
      <p className="g-lead">{copy.lead}</p>
      <ol className="hm-journal">
        {copy.posts.map((p) => (
          <li key={p.slug}>
            <Link to={`/blog/${p.slug}`}>
              <span className="hm-journal__tag">{p.tag}</span>
              <h3 className="heading">{p.title}</h3>
            </Link>
          </li>
        ))}
      </ol>
      <p className="hm-journal__all"><Link className="g-link" to="/blog">{copy.all}</Link></p>
    </Chapter>
  );
}
