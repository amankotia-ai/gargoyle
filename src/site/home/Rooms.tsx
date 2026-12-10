import { rooms as copy } from './content';
import Chapter from './Chapter';

/* Chapters three to six: a day in the house, one room each, as the light goes. Late sun at the front door, which
   turns to dusk as you come home through it; dusk in the living room (the camera walks in through the front door);
   the last light over the garden; night at the bedroom. The words are as few as the picture allows: the room, one
   line, and its devices by name. In each, the camera moves in close on every device in turn while the words stay
   put; the name of the one in view lights up and says, in a line, what it does (a name also takes you to it).
   A device that can be worked has a switch beside its name while it is in view (data-tap, the scene's device):
   the house on the page answers it, and touching the thing itself on the house does the same. */
export default function Rooms() {
  return (
    <>
      {copy.items.map((r, i) => (
        /* the entrance tour ends on coming home, one close-up more than it has devices */
        <Chapter shot={r.shot} id={`hm-room-${r.n}`} key={r.n} beats={r.devices.length + (r.shot === 'entrance' ? 1 : 0)}>
          {i === 0 && <h2 className="hm-ch__part">{copy.h2}</h2>}
          <h3 className="hm-ch__h" id={`hm-room-${r.n}`}>{r.name}</h3>
          <p className="g-lead">{r.story}</p>
          <ul className="hm-dev">
            {r.devices.map((d) => (
              <li key={d.k}>
                <button type="button" data-beat={d.k}>
                  <i></i>
                  <span className="hm-dev__type">{d.type}</span>
                  <span className="hm-dev__does"><span>{d.does}</span></span>
                </button>
                {d.tap && (
                  <button type="button" className="hm-tog" role="switch" aria-checked="false" aria-label={d.tap[1]} data-tap={d.tap[0]}>
                    <span className="g-toggle"></span>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </Chapter>
      ))}
    </>
  );
}
