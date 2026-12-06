import { useRef } from 'react';
import { rooms } from './content';
import { useScene } from '../scene/useScene';

/* RoomAccordion (g-rooms) beside the live room scene from the house kit. The open row and the 7 s
   auto-advance come from Gargoyle.mount (data-g="rooms", attached by the page's useGargoyle); rooms() watches
   the open row and walks its camera to that room, switching its systems. The rows are static markup, so
   React never fights the behaviour over the `on` class. The canvas fades in once its first frame is drawn. */
export default function RoomScenes() {
  const list = useRef<HTMLOListElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useScene(canvas, (cv, kit, signal) => list.current && kit.rooms(cv, list.current, signal));

  return (
    <div className="g-grid so-rooms">
      <ol className="g-rooms" data-g="rooms" data-shots="#so-shots" ref={list}>
        {rooms.list.map((r, i) => (
          <li key={r.n} className={i === 0 ? 'on' : undefined}>
            <button type="button" aria-expanded={i === 0}>
              <span>{r.n}</span>
              <span>{r.name}</span>
              <i />
            </button>
            <div className="g-more">
              <div>
                <p>{r.text}</p>
                <dl className="g-spec">
                  {r.specs.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="g-shots" id="so-shots">
        <canvas ref={canvas} role="img" aria-label={rooms.sceneLabel} />
      </div>
    </div>
  );
}
