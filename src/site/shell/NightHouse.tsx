import { useRef } from 'react';
import { useScene } from '../scene/useScene';

/* Section breaker 4 from design-system/08-section-blends.md: the hero house again, from the opposite side, at
   dusk with every system on. Its fog is the footer's own colour and its bottom is masked, so the lit house
   dissolves into the Night footer. */
export default function NightHouse() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useScene(canvas, (c, kit, signal) => kit.band(c, {
    signal, model: 'villa', night: true, scroll: 0.02,
    on: { lights: 1, shades: 1, door: 1, cams: 1, garden: 1 },
    view: { az: 206, r: 42, h: 4.2, tgt: [-1.2, 3.4, 0], fov: Math.PI / 6, sy: -0.2, k: 1 },
  }));
  return <div className="g-nighthouse g-fade-b"><canvas ref={canvas} aria-hidden="true"></canvas></div>;
}
