import Head from './Head';
import { rooms as copy } from './content';

/* What the house does: four rooms, one moment each, as ruled rows (number, room, the moment, the devices that
   make it happen). Words only, on purpose: the hero holds the one picture of the house on this page. */
export default function Rooms() {
  return (
    <section className="g-section hm-rooms" aria-labelledby="hm-rooms">
      <Head id="hm-rooms" h2={copy.h2} solo />
      <ol className="hm-rooms__list">
        {copy.items.map((r) => (
          <li className="g-grid" key={r.n}>
            <span className="hm-rooms__n">{r.n}</span>
            <h3 className="title">{r.name}</h3>
            <p className="g-lead">{r.story}</p>
            <dl className="g-spec">
              {r.spec.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
            </dl>
          </li>
        ))}
      </ol>
    </section>
  );
}
