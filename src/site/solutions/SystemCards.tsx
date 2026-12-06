import { Link } from 'react-router-dom';
import { systems } from './content';
import { SystemDrawing } from '../design/SystemDrawing';

/* SystemCards (g-systems): the five systems in five columns, each with a line drawing that acts out the
   system on hover (pure CSS from bundle.css), a heading with a lamp dot and three spec rows.
   The drawings are the design system's own (design/SystemDrawing, shared with Home). Each card leads to the
   estimator, where the system is chosen room by room. */

export default function SystemCards() {
  return (
    <ol className="g-systems so-systems">
      {systems.map((s) => (
        // The footer links to /solutions#shades, #climate, #access and #cameras; #lighting is the lighting section below
        <li key={s.key} id={s.key === 'lighting' ? undefined : s.key}>
          <Link className="g-hoverable" to="/pricing">
            <div className="g-systems__top"><span>{s.n}</span><span>{s.codes}</span></div>
            <SystemDrawing id={s.key} />
            <h3 className="heading">{s.name}</h3>
            <dl className="g-spec">
              {s.specs.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </Link>
        </li>
      ))}
    </ol>
  );
}
