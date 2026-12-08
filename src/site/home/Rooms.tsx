import { rooms as copy } from './content';
import Chapter from './Chapter';

/* Chapters three to six: a day in the house, one room each, as the light goes. Late sun at the front door, dusk
   in the living room (the camera walks in through the front door), night at the bedroom, then the garden after
   dark. In each, the camera moves in close on every device in turn while the words stay put; the rows name each
   device by type and say what it does, and the row of the one in view lights up (a row also takes you to it). */
export default function Rooms() {
  return (
    <>
      {copy.items.map((r, i) => (
        /* the entrance tour ends on the door opening, one close-up more than it has devices */
        <Chapter shot={r.shot} id={`hm-room-${r.n}`} key={r.n} beats={r.devices.length + (r.shot === 'entrance' ? 1 : 0)}>
          {i === 0 && <h2 className="hm-ch__part">{copy.h2}</h2>}
          <p className="hm-ch__kicker"><span>{r.n}</span>{r.when}</p>
          <h3 className="hm-ch__h" id={`hm-room-${r.n}`}>{r.name}</h3>
          <p className="g-lead">{r.story}</p>
          <ol className="hm-dev">
            {r.devices.map((d, j) => (
              <li key={d.k}>
                <button type="button" data-beat={d.k}>
                  <b className="g-num">{j + 1}</b>
                  <span className="hm-dev__type">{d.type}</span>
                  <span className="hm-dev__does">{d.does}</span>
                </button>
              </li>
            ))}
          </ol>
        </Chapter>
      ))}
    </>
  );
}
