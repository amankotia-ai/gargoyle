import { useEffect, useRef, useState } from 'react';
import { coverage } from './content';

/* CoverageDrawing (g-axon): an isometric line drawing of the sample house with what each device reaches,
   light in lamp and camera view in mist, beside a static device legend inside one data-g="devices" scope.
   The drawing is computed here at render time (pure maths, so it is in the prerendered HTML); the legend's
   behaviour comes from Gargoyle.mount via the page's useGargoyle, which fires g:devices on the scope. */

type Pt = [number, number, number];
type Shape = { cls: string; layer?: string; pts: string };
type Mark = { n: number; x: number; y: number; k: string };

const S = 15;
const project = (x: number, y: number, z: number): [number, number] => [(x - y) * 0.866 * S, (x + y) * 0.5 * S - z * S];

function build() {
  const shapes: Shape[] = [];
  const marks: Mark[] = [];
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const grow = (x: number, y: number, r = 0) => {
    x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r);
  };
  const poly = (a: Pt[], cls: string, layer?: string) => {
    const pts = a.map(([x, y, z]) => { const [px, py] = project(x, y, z); grow(px, py); return `${px.toFixed(1)},${py.toFixed(1)}`; });
    shapes.push({ cls, layer, pts: pts.join(' ') });
  };
  const box = (ax: number, bx: number, ay: number, by: number, az: number, bz: number) => {
    poly([[ax, by, az], [bx, by, az], [bx, by, bz], [ax, by, bz]], 'left e');
    poly([[bx, ay, az], [bx, by, az], [bx, by, bz], [bx, ay, bz]], 'right e');
    poly([[ax, ay, bz], [bx, ay, bz], [bx, by, bz], [ax, by, bz]], 'top e');
  };
  const ring = (cx: number, cy: number, z: number, r: number, cls: string, layer: string) => {
    const a: Pt[] = [];
    for (let i = 0; i < 28; i++) { const t = (i / 28) * Math.PI * 2; a.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]); }
    poly(a, cls, layer);
  };
  const wedge = (cx: number, cy: number, z: number, r: number, a0: number, a1: number, cls: string, layer: string) => {
    const a: Pt[] = [[cx, cy, z]];
    for (let i = 0; i <= 16; i++) { const t = ((a0 + ((a1 - a0) * i) / 16) * Math.PI) / 180; a.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]); }
    poly(a, cls, layer);
  };
  const mark = (n: number, x: number, y: number, z: number, k: string) => {
    const [px, py] = project(x, y, z); grow(px, py, 13); marks.push({ n, x: px, y: py, k });
  };

  // Ground, garden lights and the camera's view sit under the house
  poly([[-5, -4, -0.6], [22, -4, -0.6], [22, 17, -0.6], [-5, 17, -0.6]], 'ground');
  ring(16.5, 3, -0.6, 1.4, 'pool', 'garden');
  ring(16.5, 7.5, -0.6, 1.4, 'pool', 'garden');
  ring(16.5, 12, -0.6, 1.4, 'pool', 'garden');
  box(-2, 14, -1, 11, -0.6, 0);
  wedge(12.3, 8.3, 0, 9, 18, 72, 'cone', 'cams');
  // Ground floor, its windows and the front door
  box(0, 12, 0, 8, 0, 3.2);
  poly([[1, 8, 0.5], [5.4, 8, 0.5], [5.4, 8, 2.7], [1, 8, 2.7]], 'gl e');
  poly([[1, 8, 0.5], [5.4, 8, 0.5], [5.4, 8, 2.7], [1, 8, 2.7]], 'lit e', 'lights');
  poly([[6.4, 8, 0.5], [10.6, 8, 0.5], [10.6, 8, 2.7], [6.4, 8, 2.7]], 'gl e');
  poly([[12, 2.8, 0], [12, 4.3, 0], [12, 4.3, 2.4], [12, 2.8, 2.4]], 'top e');
  poly([[12, 2.8, 0], [12, 4.3, 0], [12, 4.3, 2.4], [12, 2.8, 2.4]], 'lit e', 'door');
  // Upper floor, stepped back to leave a terrace, with the bedroom shade
  box(0, 8, 0, 8, 3.2, 6.4);
  poly([[1, 8, 3.7], [5, 8, 3.7], [5, 8, 5.9], [1, 8, 5.9]], 'gl e');
  poly([[1, 8, 3.7], [5, 8, 3.7], [5, 8, 5.9], [1, 8, 5.9]], 'top e', 'shades');
  box(-0.3, 8.3, -0.3, 8.3, 6.4, 6.7);
  box(8, 12, 7.8, 8, 3.2, 4.2);
  // Numbered markers, in the legend's order
  mark(1, 3.2, 8, 1.6, 'lights');
  mark(2, 3, 8, 5.3, 'shades');
  mark(3, 12, 3.55, 1.2, 'door');
  mark(4, 12, 8, 3.2, 'cams');
  mark(5, 16.5, 7.5, -0.6, 'garden');

  const pad = 16;
  const viewBox = [x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad].map((v) => v.toFixed(0)).join(' ');
  return { shapes, marks, viewBox };
}

const drawing = build();
const initial = Object.fromEntries(coverage.devices.map((d) => [d.k, d.on])) as Record<string, boolean>;

export default function CoverageFigure() {
  const scope = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(initial);

  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    const sync = (e: Event) => setOn({ ...(e as CustomEvent<Record<string, boolean>>).detail });
    el.addEventListener('g:devices', sync);
    return () => el.removeEventListener('g:devices', sync);
  }, []);

  return (
    <div className="sv-cover g-grid" data-g="devices" ref={scope}>
      <figure>
        <svg className="g-axon" viewBox={drawing.viewBox} role="img" aria-label={coverage.label}>
          {drawing.shapes.map((s, i) => (
            <polygon
              key={i}
              className={s.layer && !on[s.layer] ? `${s.cls} off` : s.cls}
              data-layer={s.layer}
              points={s.pts}
            />
          ))}
          {drawing.marks.map((m) => (
            <g key={m.k} className={on[m.k] ? 'mk on' : 'mk'} data-mk={m.k}>
              <circle cx={m.x.toFixed(1)} cy={m.y.toFixed(1)} r="13" />
              <text x={m.x.toFixed(1)} y={m.y.toFixed(1)}>{m.n}</text>
            </g>
          ))}
        </svg>
        <figcaption className="g-figcap">
          <span><span className="id">Fig. 1</span>{coverage.caption}</span>
          <span>
            <span className="g-key"><i className="k-lamp" />Light</span>{' '}
            <span className="g-key"><i className="k-mist" />Camera view</span>
          </span>
        </figcaption>
      </figure>
      <div className="g-legend g-legend--static">
        <div className="g-legend__h">
          <span>Devices in the drawing</span>
          <button type="button" data-g-all="">All on</button>
        </div>
        <ol>
          {coverage.devices.map((d) => (
            <li key={d.k}>
              <button type="button" className={d.on ? 'on' : undefined} data-k={d.k} aria-pressed={d.on}>
                <span className="n">{d.n}</span>
                <span>{d.name}</span>
                <span className="cd">{d.code}</span>
                <i className="g-toggle" />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
