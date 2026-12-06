import type { EstimatorState } from './estimate';
import { context, plan as copy } from './copy';

/* The Estimator's stage: a plan of the whole home in the line-drawing style (design-system/components/Estimator),
   redrawn from the same state that prices it. A schematic, not to scale: one cell per room (and the den), walls in
   ink, lamp pools for each bulb the estimate counts (eight a room), mist cones for motion sensors and cameras,
   a HomePod disc per room, dashed waves for curtains, numbered markers for the hub, the front door and cameras. */

const X0 = 40, X1 = 760, Y0 = 34, Y1 = 394;

const f = (n: number) => n.toFixed(1);
/* A wedge from (cx, cy), radius R, between two angles in degrees (0 = right, 90 = down). */
function wedge(cx: number, cy: number, R: number, a0: number, a1: number) {
  const p = (a: number) => [cx + R * Math.cos((a * Math.PI) / 180), cy + R * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${f(cx)} ${f(cy)} L${f(x0)} ${f(y0)} A${f(R)} ${f(R)} 0 0 1 ${f(x1)} ${f(y1)} Z`;
}

function Marker({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g className="mk">
      <circle cx={f(x)} cy={f(y)} r="13" />
      <text x={f(x)} y={f(y)}>{n}</text>
    </g>
  );
}

function Bulbs({ x, y, w, h, cols, rows }: { x: number; y: number; w: number; h: number; cols: number; rows: number }) {
  const pool = Math.min(28, Math.min(w / cols, h / rows) * 0.42);
  const out = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const cx = x + (cols > 1 ? (w * c) / (cols - 1) : w / 2), cy = y + (rows > 1 ? (h * r) / (rows - 1) : h / 2);
      out.push(<circle key={`p${r}${c}`} className="lit" cx={f(cx)} cy={f(cy)} r={f(pool)} />);
      out.push(<circle key={`b${r}${c}`} cx={f(cx)} cy={f(cy)} r="3.5" />);
    }
  return <>{out}</>;
}

export default function PlanDrawing({ state }: { state: EstimatorState }) {
  const { rooms, lightingType, security, video, voice, curtainsEnabled, curtains, denRoom, premiumHardware } = state;
  const cells = rooms + (denRoom ? 1 : 0);
  const rows = cells <= 3 ? 1 : cells <= 8 ? 2 : 3;
  const cols = Math.ceil(cells / rows);
  const cw = (X1 - X0) / cols, ch = (Y1 - Y0) / rows;
  const at = (i: number) => ({ x: X0 + (i % cols) * cw, y: Y0 + Math.floor(i / cols) * ch });
  const hub = lightingType !== 'none' || security || video;

  // Exterior walls, with the front door in the bottom wall of the bottom-left cell.
  const dx = X0 + cw / 2;
  const walls = `M${f(dx - 22)} ${Y1} H${X0} V${Y0} H${X1} V${Y1} H${f(dx + 22)}`;

  // Interior walls, each with a doorway in its middle.
  const inner: string[] = [];
  const gap = 26;
  for (let c = 1; c < cols; c++) {
    const x = X0 + c * cw;
    for (let r = 0; r < rows; r++) {
      const a = Y0 + r * ch, b = a + ch, m = (a + b) / 2;
      inner.push(`M${f(x)} ${f(a)} V${f(m - gap / 2)} M${f(x)} ${f(m + gap / 2)} V${f(b)}`);
    }
  }
  for (let r = 1; r < rows; r++) {
    const y = Y0 + r * ch;
    for (let c = 0; c < cols; c++) {
      const a = X0 + c * cw, b = a + cw, m = (a + b) / 2;
      inner.push(`M${f(a)} ${f(y)} H${f(m - gap / 2)} M${f(m + gap / 2)} ${f(y)} H${f(b)}`);
    }
  }

  // Curtains, dealt one by one across the rooms and the den.
  const perCell = new Array(cells).fill(0);
  if (curtainsEnabled) for (let j = 0; j < curtains; j++) perCell[j % cells]++;

  const body = [];
  for (let i = 0; i < cells; i++) {
    const { x, y } = at(i);
    const den = denRoom && i === rooms;
    const g = [];
    g.push(<text key="l" className="lab" x={f(x + 10)} y={f(y + 20)}>{den ? copy.den : `${copy.room} ${i + 1}`}</text>);

    if (den) {
      g.push(<path key="strip" className="strip" d={`M${f(x + 14)} ${f(y + ch - 10)} H${f(x + cw - 14)}`} />);
      g.push(<Bulbs key="rgb" x={x + cw * 0.25} y={y + ch * 0.4} w={cw * 0.5} h={ch * 0.3} cols={3} rows={2} />);
      g.push(<rect key="tv" className="fill" x={f(x + cw * 0.36)} y={f(y + 28)} width={f(cw * 0.28)} height="5" />);
    } else {
      if (lightingType === 'smart-lights') {
        g.push(<Bulbs key="cct" x={x + cw * 0.2} y={y + ch * 0.38} w={cw * 0.6} h={ch * 0.34} cols={4} rows={2} />);
        if (premiumHardware) g.push(<path key="trk" className="trk" d={`M${f(x + cw * 0.28)} ${f(y + ch * 0.24)} H${f(x + cw * 0.72)}`} />);
      } else if (lightingType === 'smart-switches' || lightingType === 'smart-relays') {
        for (let j = 0; j < 3; j++)
          g.push(<rect key={`s${j}`} className={lightingType === 'smart-switches' ? 'fill' : 'relay'} x={f(x + 5)} y={f(y + ch / 2 - 30 + j * 14)} width="6" height="10" />);
      }
      if (voice) {
        g.push(<circle key="pod" cx={f(x + cw - 22)} cy={f(y + ch - 22)} r="8" />);
        g.push(<circle key="podc" className="fill" cx={f(x + cw - 22)} cy={f(y + ch - 22)} r="3" />);
      }
    }
    if (security || den) g.push(<path key="cone" className="cone" d={wedge(x + cw - 6, y + 6, Math.min(cw, ch) * 0.42, 90, 180)} />);

    const k = perCell[i];
    if (k > 0) {
      const wv = Math.max(10, Math.min(46, (cw - 40) / k - 6));
      for (let j = 0; j < k; j++) {
        const sx = x + 16 + j * (wv + 6), sy = y + 7;
        g.push(<path key={`c${j}`} className="ds" d={`M${f(sx)} ${f(sy)} q${f(wv / 4)} 6 ${f(wv / 2)} 0 t${f(wv / 2)} 0`} />);
      }
    }
    body.push(<g key={i}>{g}</g>);
  }

  // Markers: 1 hub (and the den's own), 2 front door, 3 cameras.
  const marks = [];
  if (hub) { const { x, y } = at(0); marks.push(<Marker key="h" x={x + 24} y={y + ch - 24} n={1} />); }
  if (denRoom) { const { x, y } = at(rooms); marks.push(<Marker key="hd" x={x + 24} y={y + ch - 24} n={1} />); }
  const cams = [];
  if (video) {
    cams.push(<path key="c1" className="cone" d={wedge(X0 + 6, Y0 + 6, Math.min(cw, ch) * 0.62, 10, 80)} />);
    cams.push(<path key="c2" className="cone" d={wedge(X1 - 6, Y0 + 6, Math.min(cw, ch) * 0.62, 100, 170)} />);
    marks.push(<Marker key="v1" x={X0 + 18} y={Y0 + 40} n={3} />, <Marker key="v2" x={X1 - 18} y={Y0 + 40} n={3} />);
  }
  if (security) marks.push(<Marker key="d" x={dx} y={Y1} n={2} />);

  const parts = [
    context.rooms(rooms, denRoom),
    lightingType === 'smart-lights' ? `${rooms * 8} bulbs` : '',
    security ? 'motion sensors, a smart lock and doorbell' : '',
    video ? 'two cameras' : '',
    voice ? 'a HomePod in each room' : '',
    curtainsEnabled && curtains > 0 ? `${curtains} curtains` : '',
  ].filter(Boolean);

  return (
    <svg className="g-plan pr-plan" viewBox="0 0 800 460" role="img" aria-label={`Plan of the house: ${parts.join(', ')}.`}>
      {cams}
      {body}
      <path className="wall" d={walls} />
      {inner.length > 0 && <path className="iw" d={inner.join(' ')} />}
      {marks}
      <text className="lab" x={X0} y="440">{context.rooms(rooms, denRoom)}, {copy.scale.toLowerCase()}</text>
    </svg>
  );
}
