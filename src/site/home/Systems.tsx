import { Link } from 'react-router-dom';
import { systems as copy } from './content';
import Chapter from './Chapter';

/* Chapter two: the five systems, with the house stripped to a white model on a bare floor so the systems are the
   only colour. The list and the numbered labels on the house are the same five; the house shows one system at a
   time, in turn, and the one you point at (data-k, the scene's device key). Each row leads to /solutions. */
export const SYSTEM_KEYS: Record<string, string> = { lighting: 'lights', shades: 'shades', climate: 'climate', access: 'door', cameras: 'cams' };

export default function Systems() {
  return (
    <Chapter shot="systems" id="hm-systems">
      <h2 className="hm-ch__h" id="hm-systems">{copy.h2}</h2>
      <p className="g-lead">{copy.lead} <span>{copy.leadQuiet}</span></p>
      <ol className="hm-sys">
        {copy.cards.map((c) => (
          <li key={c.id} data-k={SYSTEM_KEYS[c.id]}>
            <Link to={`/solutions#${c.id}`}>
              <b className="g-num">{Number(c.n)}</b>
              <span className="heading">{c.title}</span>
              <span className="hm-sys__codes">{c.codes}</span>
            </Link>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
