/* Gargoyle house scene kit: the texture painters.
   Every texture the scene uses is painted here in code: lawn, oak, the misty foothills backdrop and the
   tree, grass and bush sprites. No photographs. The kit runs this module inside a Worker (paint-worker.js)
   so painting never blocks the page; without Worker or OffscreenCanvas support it runs on the main thread. */
const PI = Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ss = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const rng = seed => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
function cnv(w, h) { if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h); const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
/* Batched drawing: thousands of strokes and leaves grouped by colour, so each group is one path.
   Flush between depth bands to keep back-to-front order. */
function Batch(x) {
  const lines = new Map(), dots = new Map(), q = v => (v / 3 | 0) * 3;
  const key = (r, g, b, a) => q(r) + ',' + q(g) + ',' + q(b) + ',' + a;
  return {
    line(x0, y0, x1, y1, w, r, g, b, a = 1) { const k = key(r, g, b, a) + '|' + Math.round(w * 2) / 2; let L = lines.get(k); if (!L) lines.set(k, L = []); L.push(x0, y0, x1, y1); },
    dot(cx, cy, rx, ry, rot, r, g, b, a = 1) { const k = key(r, g, b, a); let L = dots.get(k); if (!L) dots.set(k, L = []); L.push(cx, cy, rx, ry, rot); },
    flush() {
      x.lineCap = 'round';
      for (const [k, L] of lines) { const i = k.indexOf('|'); x.strokeStyle = 'rgba(' + k.slice(0, i) + ')'; x.lineWidth = +k.slice(i + 1); x.beginPath();
        for (let j = 0; j < L.length; j += 4) { x.moveTo(L[j], L[j + 1]); x.lineTo(L[j + 2], L[j + 3]); } x.stroke(); }
      for (const [k, L] of dots) { x.fillStyle = 'rgba(' + k + ')'; x.beginPath();
        for (let j = 0; j < L.length; j += 5) { const c = Math.cos(L[j + 4]), s = Math.sin(L[j + 4]); x.moveTo(L[j] + L[j + 2] * c, L[j + 1] + L[j + 2] * s); x.ellipse(L[j], L[j + 1], L[j + 2], L[j + 3], L[j + 4], 0, 6.2832); } x.fill(); }
      lines.clear(); dots.clear();
    }
  };
}
const LIGHT = norm([-.55, -.62, .56]);
/* A leafy mass: leaves shaded as if on a sphere lit from the upper left, darker low and inside. */
function crown(B, s, leaf, pal, R, dens) {
  const n = s.r * s.r * (dens || .09) | 0;
  for (let i = 0; i < n; i++) {
    const a = R() * 6.2832, d = Math.sqrt(R()), nx = Math.cos(a) * d, ny = Math.sin(a) * d, nz = Math.sqrt(Math.max(0, 1 - d * d));
    const lam = Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]);
    const lit = clamp((.26 + .82 * lam) * s.ao * (.84 + R() * .32), 0, 1.15);
    B.dot(s.x + nx * s.r, s.y + ny * s.r * (s.sq || 1), leaf[0] + R() * leaf[1], leaf[2] + R() * leaf[3], R() * 3.14, pal[0] + pal[3] * lit, pal[1] + pal[4] * lit, pal[2] + pal[5] * lit, 1);
  }
}
function paintGrass() {
  const S = 1024, N = 512, c = cnv(S, S), x = c.getContext('2d'), R = rng(11);
  const lat = (P, seed) => { const r = rng(seed), a = new Float32Array(P * P); for (let i = 0; i < a.length; i++) a[i] = r(); return a; };
  const L8 = lat(8, 3), L32 = lat(32, 5), L128 = lat(128, 9);
  const vn = (u, v, P, a) => { const X = u * P, Y = v * P, i = Math.floor(X), j = Math.floor(Y), fx = X - i, fy = Y - j, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const i0 = i % P, j0 = j % P, i1 = (i + 1) % P, j1 = (j + 1) % P;
    return (a[j0 * P + i0] * (1 - sx) + a[j0 * P + i1] * sx) * (1 - sy) + (a[j1 * P + i0] * (1 - sx) + a[j1 * P + i1] * sx) * sy; };
  const t = cnv(N, N), tx = t.getContext('2d'), d = tx.createImageData(N, N), D = d.data;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = i / N, v = j / N, n = vn(u, v, 8, L8) * .4 + vn(u, v, 32, L32) * .35 + vn(u, v, 128, L128) * .25;
    const dry = ss(.58, .82, vn((u + .37) % 1, (v + .11) % 1, 8, L8)), k = .6 + .8 * n, p = (j * N + i) * 4;
    D[p] = (92 + 46 * dry) * k; D[p + 1] = (124 + 16 * dry) * k; D[p + 2] = (44 + 20 * dry) * k; D[p + 3] = 255;
  }
  tx.putImageData(d, 0, 0); x.imageSmoothingEnabled = true; x.drawImage(t, 0, 0, S, S);
  const B = Batch(x), pal = [[58, 84, 28], [78, 106, 36], [100, 132, 48], [122, 150, 58], [146, 162, 72], [172, 170, 96], [64, 94, 30]];
  for (let i = 0; i < 80000; i++) {
    const px = R() * S, py = R() * S, a = R() * 6.2832, l = 1.6 + R() * 4.5, c3 = pal[(R() * pal.length) | 0], al = (3 + (R() * 5 | 0)) / 10, w = (1 + (R() * 3 | 0)) / 2;
    const dx = Math.cos(a) * l, dy = Math.sin(a) * l;
    for (const ox of (px < 8 ? [0, S] : px > S - 8 ? [0, -S] : [0])) for (const oy of (py < 8 ? [0, S] : py > S - 8 ? [0, -S] : [0])) B.line(px + ox, py + oy, px + ox + dx, py + oy + dy, w, c3[0], c3[1], c3[2], al);
  }
  B.flush();
  return c;
}
/* Oak, 1024 square. Across the grain (u) it spans 0.8 m and along it (v) 2.4 m, at the scale the shader lays it
   down. Growth rings run the length of the board and wander a little: pale earlywood ending in a thin, darker band
   of latewood. Over them, long fibres and the open pores oak is known for, clustered at the latewood, and a slow
   drift in tone from one part of the board to another. Every noise repeats on the edge of the square, so the
   board tiles without a seam. */
function paintWood() {
  const S = 1024, c = cnv(S, S), x = c.getContext('2d'), d = x.createImageData(S, S), D = d.data;
  const lat = (P, Q, seed) => { const r = rng(seed), a = new Float32Array(P * Q); for (let i = 0; i < a.length; i++) a[i] = r(); return { P, Q, a }; };
  const vn = (L, u, v) => { const X = u * L.P, Y = v * L.Q, i = Math.floor(X), j = Math.floor(Y), fx = X - i, fy = Y - j, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const P = L.P, i0 = i % P, i1 = (i0 + 1) % P, j0 = j % L.Q, j1 = (j0 + 1) % L.Q, a = L.a;
    return (a[j0 * P + i0] * (1 - sx) + a[j0 * P + i1] * sx) * (1 - sy) + (a[j1 * P + i0] * (1 - sx) + a[j1 * P + i1] * sx) * sy; };
  /* rings about 7 mm apart, drifting gently (rift-sawn oak, the straight grain of good joinery), long streaks of
     tone between them */
  const W1 = lat(3, 4, 5), W2 = lat(9, 10, 7), W3 = lat(26, 22, 23), FB = lat(480, 18, 9), PO = lat(400, 90, 13), ST = lat(64, 3, 29), TN = lat(5, 6, 17), TK = lat(2, 3, 19);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const u = i / S, v = j / S;
    const rp = u * 110 + (vn(W1, u, v) - .5) * 6 + (vn(W2, u, v) - .5) * 1.6 + (vn(W3, u, v) - .5) * .5, f = rp - Math.floor(rp);
    const late = ss(.55, .86, f) * (1 - ss(.9, 1, f));
    const pore = ss(.7, .88, vn(PO, u, v)) * (.35 + .65 * late);
    const k = (.92 + .14 * (vn(TN, u, v) - .5) + .1 * (vn(TK, u, v) - .5)) * (1 - .12 * late - .06 * (vn(FB, u, v) - .5) - .1 * (vn(ST, u, v) - .5) - .18 * pore);
    const p = (j * S + i) * 4;
    D[p] = (214 - 12 * late) * k; D[p + 1] = (170 - 18 * late) * k; D[p + 2] = (126 - 20 * late) * k; D[p + 3] = 255;
  }
  x.putImageData(d, 0, 0); return c;
}
function paintSpruce() {
  const W = 512, H = 1024, c = cnv(W, H), x = c.getContext('2d'), R = rng(53), tx = W / 2, top = H * .02, base = H * .94, B = Batch(x);
  x.fillStyle = 'rgb(62,52,44)'; x.beginPath(); x.moveTo(tx - 2, top + 30); x.lineTo(tx + 2, top + 30); x.lineTo(tx + 10, H); x.lineTo(tx - 10, H); x.fill();
  x.fillStyle = 'rgba(24,36,27,.95)'; x.beginPath(); x.moveTo(tx, top + 10);
  for (let j = 1; j <= 48; j++) { const t = j / 48; x.lineTo(tx + W * .29 * Math.pow(t, .9) * (.78 + R() * .22), top + t * (base - top) * .96); }
  for (let j = 48; j >= 1; j--) { const t = j / 48; x.lineTo(tx - W * .29 * Math.pow(t, .9) * (.78 + R() * .22), top + t * (base - top) * .96); }
  x.closePath(); x.fill();
  const br = [];
  for (let i = 0; i < 170; i++) {
    const t = Math.pow((i + R()) / 170, .92), phi = R() * 6.2832, cp = Math.cos(phi), len = W * .47 * (.08 + .92 * Math.pow(t, .8)) * (.8 + R() * .28);
    br.push({ t, yb: top + 6 + t * (base - top - 6), dir: cp >= 0 ? 1 : -1, L: len * (.28 + .72 * Math.abs(cp)), z: Math.sin(phi) });
  }
  br.sort((a, b) => a.z - b.z);
  br.forEach((b, bi) => {
    const drop = b.L * (.14 + .3 * b.t), front = b.z * .5 + .5, steps = Math.max(5, b.L / 2.2 | 0);
    B.line(tx, b.yb, tx + b.dir * b.L * .9, b.yb + drop * .8, 1.6, 50, 46, 38, 1);
    for (let k = 0; k <= steps; k++) {
      const s = k / steps, px = tx + b.dir * b.L * s, py = b.yb + drop * s * s, nl = (5 + 13 * (1 - .55 * s)) * (.55 + .55 * b.t);
      for (let q = 0; q < 4; q++) {
        const up = q === 0, ang = up ? -PI / 2 + b.dir * (.3 + R() * .9) : PI / 2 - b.dir * (.15 + R() * 1.05), l = nl * (up ? .55 : 1) * (.6 + R() * .5);
        const lum = (up ? 1.14 : .76) * (.6 + .48 * front) * (1.04 - .24 * b.t) * (b.dir < 0 ? 1.07 : .93) * (.9 + R() * .2) + (s > .78 ? .14 : 0);
        B.line(px, py, px + Math.cos(ang) * l, py + Math.sin(ang) * l, 1.2 + R() * .9, 28 + 54 * lum, 46 + 68 * lum, 32 + 40 * lum, 1);
      }
    }
    if (bi % 20 === 19) B.flush();
  });
  B.flush();
  return c;
}
function paintBirch() {
  const W = 512, H = 1024, c = cnv(W, H), x = c.getContext('2d'), R = rng(31), tx = W * .5, B = Batch(x);
  const pts = []; for (let i = 0; i <= 28; i++) { const t = i / 28; pts.push([tx + Math.sin(t * 2.4 + .3) * 12, H - 2 - t * H * .9, 18 - t * 15]); }
  const ends = []; x.lineCap = 'round'; x.strokeStyle = 'rgb(86,80,72)';
  for (let i = 0; i < 24; i++) {
    const t = .2 + R() * .72, p = pts[Math.round(t * 28)], side = i % 2 ? 1 : -1, l = (60 + R() * 140) * (1 - t * .45), a = -PI / 2 + side * (.45 + R() * .75);
    const ex = p[0] + Math.cos(a) * l, ey = p[1] + Math.sin(a) * l * .7 + l * .12;
    x.lineWidth = 1 + (1 - t) * 3; x.beginPath(); x.moveTo(p[0], p[1]); x.quadraticCurveTo(p[0] + Math.cos(a) * l * .55, p[1] + Math.sin(a) * l * .45, ex, ey); x.stroke();
    for (let k = 0; k < 4; k++) { const u = .4 + R() * .6, sx = p[0] + (ex - p[0]) * u, sy = p[1] + (ey - p[1]) * u, tl = 24 + R() * 56;
      x.lineWidth = .8; x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo(sx + side * tl * .4, sy - 4, sx + side * tl * .55, sy + tl * .8); x.stroke(); ends.push([sx + side * tl * .35, sy + tl * .4, tl]); }
    ends.push([ex, ey, l * .45]);
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], g = x.createLinearGradient(a[0] - a[2] / 2, 0, a[0] + a[2] / 2, 0);
    g.addColorStop(0, 'rgb(244,242,234)'); g.addColorStop(.55, 'rgb(226,224,216)'); g.addColorStop(1, 'rgb(164,162,154)');
    x.fillStyle = g; x.beginPath(); x.moveTo(a[0] - a[2] / 2, a[1]); x.lineTo(b[0] - b[2] / 2, b[1]); x.lineTo(b[0] + b[2] / 2, b[1] - .5); x.lineTo(a[0] + a[2] / 2, a[1]); x.fill();
    x.fillStyle = 'rgba(40,38,36,.85)';
    for (let k = 0; k < 4; k++) if (R() < .5) { const y = a[1] + (b[1] - a[1]) * R(), w = a[2] * (.25 + R() * .55); x.fillRect(a[0] - a[2] / 2 + R() * (a[2] - w), y, w, 1 + R() * 2.2); }
  }
  const cl = ends.map(e => ({ x: e[0], y: e[1], r: 16 + e[2] * .32, sq: .85, z: R() }));
  for (let i = 0; i < 24; i++) { const p = pts[9 + ((R() * 18) | 0)]; cl.push({ x: p[0] + (R() - .5) * 160, y: p[1] + (R() - .5) * 40, r: 22 + R() * 24, sq: .8, z: R() }); }
  cl.sort((a, b) => a.z - b.z);
  cl.forEach((s, i) => { s.ao = clamp(.7 + s.z * .35 - (s.y / H - .4) * .5, .45, 1.1); crown(B, s, [2, 2.2, 1.2, 1.2], [70, 92, 42, 100, 92, 52], R, .11); if (i % 10 === 9) B.flush(); });
  B.flush();
  return c;
}
function paintBroad() {
  const W = 768, H = 768, c = cnv(W, H), x = c.getContext('2d'), R = rng(41), B = Batch(x), cx = W * .5, cy = H * .4;
  x.fillStyle = 'rgb(68,58,48)'; x.beginPath(); x.moveTo(W * .465, H); x.quadraticCurveTo(W * .48, H * .72, W * .49, H * .5); x.lineTo(W * .515, H * .5); x.quadraticCurveTo(W * .52, H * .72, W * .54, H); x.fill();
  x.strokeStyle = 'rgb(68,58,48)'; x.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const a = (i - 2.5) * .42; x.lineWidth = 6 - Math.abs(i - 2.5); x.beginPath(); x.moveTo(W * .5, H * .66); x.quadraticCurveTo(W * .5 + a * 60, H * .52, W * .5 + a * 150, H * .36 - Math.abs(a) * 40); x.stroke(); }
  const subs = [];
  for (let i = 0; i < 48; i++) { const a = R() * 6.2832, d = Math.sqrt(R()); subs.push({ x: cx + Math.cos(a) * d * W * .33, y: cy + Math.sin(a) * d * H * .27, r: 46 + R() * 40 * (1 - d * .4), z: R() * .7 + (1 - d) * .6 }); }
  subs.sort((a, b) => a.z - b.z);
  subs.forEach((s, i) => { s.ao = clamp(.62 + (cy - s.y) / H * 1.2 + s.z * .3, .3, 1.1); crown(B, s, [3, 3.4, 2, 2], [38, 50, 26, 90, 100, 46], R); if (i % 8 === 7) B.flush(); });
  B.flush();
  return c;
}
function paintBush() {
  const W = 512, H = 288, c = cnv(W, H), x = c.getContext('2d'), R = rng(71), B = Batch(x), subs = [];
  for (let i = 0; i < 20; i++) { const u = R(); subs.push({ x: W * (.1 + .8 * u), y: H * (.66 - .26 * Math.sin(u * PI)) + (R() - .5) * 18, r: 42 + R() * 36, z: R() }); }
  subs.sort((a, b) => a.z - b.z);
  subs.forEach(s => { s.ao = clamp(.7 + (H * .5 - s.y) / H * 1.1 + s.z * .3, .35, 1.1); crown(B, s, [2.2, 2.4, 1.5, 1.4], [30, 50, 24, 70, 92, 38], R, .12); });
  B.flush();
  return c;
}
function qline(B, x0, y0, cx, cy, x1, y1, w, r, g, b, a) {
  let px = x0, py = y0;
  for (let k = 1; k <= 5; k++) { const t = k / 5, u = 1 - t, nx = u * u * x0 + 2 * u * t * cx + t * t * x1, ny = u * u * y0 + 2 * u * t * cy + t * t * y1; B.line(px, py, nx, ny, w, r, g, b, a); px = nx; py = ny; }
}
function paintClump() {
  const W = 512, H = 640, c = cnv(W, H), x = c.getContext('2d'), R = rng(61), B = Batch(x), cx = W / 2;
  for (let i = 0; i < 300; i++) {
    const bx = cx + (R() - .5) * 90, side = R() < .5 ? -1 : 1, spread = R(), l = H * (.16 + R() * .3), k = R();
    const ex = bx + side * (20 + spread * 150), ey = H - l * (.35 + .4 * (1 - spread));
    qline(B, bx, H, bx + side * spread * 40, H - l * 1.1, ex, ey, 1.4 + R() * 1.4, 58 + 60 * k, 82 + 62 * k, 40 + 34 * k, 1);
  }
  B.flush();
  const pl = [];
  for (let i = 0; i < 58; i++) {
    const bx = cx + (R() - .5) * 70, a = -PI / 2 + (R() - .5) * 1.05, l = H * (.6 + R() * .34), ex = bx + Math.cos(a) * l, ey = H + Math.sin(a) * l;
    qline(B, bx, H, bx + Math.cos(a) * l * .4, H + Math.sin(a) * l * .55, ex, ey, 1.3, 150, 148, 108, 1);
    pl.push({ x: ex, y: ey, a, len: H * (.15 + R() * .1), z: R() });
  }
  B.flush();
  pl.sort((a, b) => a.z - b.z);
  pl.forEach((p, i) => {
    const dx = -Math.cos(p.a), dy = -Math.sin(p.a), nx = -dy, ny = dx, tone = .86 + p.z * .24;
    for (let k = 0; k < 120; k++) {
      const s = Math.pow(R(), .8), wid = Math.sin(PI * Math.min(1, .15 + s * 1.05)) * p.len * .12, o = (R() * 2 - 1) * wid;
      const px = p.x + dx * p.len * s + nx * o, py = p.y + dy * p.len * s + ny * o, ang = p.a + (R() - .5) * .9, l = 5 + R() * 7;
      const lum = tone * (o * Math.sign(nx || 1) < 0 ? 1.08 : .86) * (.92 + R() * .16);
      B.line(px, py, px + Math.cos(ang) * l, py + Math.sin(ang) * l, 1.3 + R() * .8, 206 * lum, 190 * lum, 146 * lum, .9);
    }
    if (i % 12 === 11) B.flush();
  });
  B.flush();
  return c;
}
/* Small copies of the tree sprites, halved step by step so they stay crisp, for stamping into the backdrop. */
function mini(src, h) { let c = src; while (c.height / 2 >= h) { const t = cnv(Math.max(1, c.width >> 1), c.height >> 1); t.getContext('2d').drawImage(c, 0, 0, t.width, t.height); c = t; } return c; }
function noise1(R, n) { const a = []; for (let i = 0; i <= n; i++) a.push(R()); return u => { const X = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(X)), f = X - i, s = f * f * (3 - 2 * f); return a[i] * (1 - s) + a[i + 1] * s; }; }
/* The backdrop: misty foothills, far to near, each range a ridge line hazed toward the sky. The nearer ranges
   are planted with small copies of the same tree sprites the scene uses, so the far forest matches the near one. */
function paintBackdrop(sp) {
  const W = 2048, H = 512, c = cnv(W, H), x = c.getContext('2d'), R = rng(23);
  const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, 'rgb(204,208,214)'); sky.addColorStop(.5, 'rgb(210,213,215)'); sky.addColorStop(1, 'rgb(200,204,198)');
  x.fillStyle = sky; x.fillRect(0, 0, W, H);
  const minis = { spruce: [mini(sp.spruce, 96), mini(sp.spruce, 48)], broad: [mini(sp.broad, 96), mini(sp.broad, 48)], birch: [mini(sp.birch, 96), mini(sp.birch, 48)] };
  const LAY = [
    { v: .43, amp: 50, oct: [[3, 1], [9, .45], [27, .16]], col: [186, 193, 201], tint: 1, blur: 2.2 },
    { v: .49, amp: 44, oct: [[4, 1], [13, .42], [41, .14]], col: [170, 180, 187], tint: .94, blur: 1.4, bumps: 3 },
    { v: .555, amp: 34, oct: [[5, 1], [17, .45], [52, .18]], col: [150, 162, 160], tint: .8, blur: .7, bumps: 4, trees: [520, 9, 20] },
    { v: .63, amp: 22, oct: [[6, 1], [21, .45]], col: [128, 142, 132], tint: .6, blur: .3, trees: [300, 22, 46] },
    { v: .71, amp: 12, oct: [[8, 1], [30, .4]], col: [112, 126, 110], tint: .42, blur: 0, trees: [170, 44, 92] }
  ];
  for (const L of LAY) {
    const fs = L.oct.map(([n, a]) => [noise1(R, n), a]), ry = u => H * L.v - L.amp * fs.reduce((s, [f, a]) => s + (f(u) - .5) * a * 2, 0);
    const lc = cnv(W, H), lx = lc.getContext('2d');
    lx.fillStyle = 'rgb(' + L.col.join(',') + ')'; lx.beginPath(); lx.moveTo(0, H);
    for (let i = 0; i <= W; i += 4) lx.lineTo(i, ry(i / W)); lx.lineTo(W, H); lx.closePath(); lx.fill();
    if (L.bumps) { for (let i = 0; i < W; i += 2.2) { const y = ry(i / W); lx.beginPath(); lx.arc(i, y + 2, L.bumps * (.6 + R() * .8), 0, 6.2832); lx.fill(); } }
    if (L.trees) {
      const [n, h0, h1] = L.trees;
      for (let k = 0; k < n; k++) {
        const u = R(), kind = R() < .62 ? 'spruce' : R() < .7 ? 'broad' : 'birch', h = h0 + R() * (h1 - h0), m = minis[kind][h < 48 ? 1 : 0];
        const w = h * m.width / m.height * (kind === 'broad' ? 1 : .9), px = u * W, py = ry(u) + h * (kind === 'broad' ? .12 : .06) + R() * 4;
        lx.drawImage(m, px - w / 2, py - h, w, h);
      }
      lx.globalCompositeOperation = 'source-atop'; lx.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 900; i++) lx.fillRect(R() * W, H * (L.v - .1) + R() * H * .5, 2 + R() * 3, 2 + R() * 3); lx.globalCompositeOperation = 'source-over';
    }
    lx.globalCompositeOperation = 'source-atop'; lx.fillStyle = 'rgba(' + L.col.join(',') + ',' + L.tint + ')'; lx.fillRect(0, 0, W, H);
    if (L.tint < 1) { const g = lx.createLinearGradient(0, H * (L.v - .06), 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(' + L.col.join(',') + ',.5)'); lx.fillStyle = g; lx.fillRect(0, 0, W, H); }
    if (L.blur) x.filter = 'blur(' + L.blur + 'px)';
    x.drawImage(lc, 0, 0); x.filter = 'none';
  }
  const m = x.createLinearGradient(0, H * .76, 0, H); m.addColorStop(0, 'rgba(116,126,98,0)'); m.addColorStop(.12, 'rgb(118,128,100)'); m.addColorStop(1, 'rgb(150,154,128)');
  x.fillStyle = m; x.fillRect(0, H * .76, W, H * .24);
  return c;
}

/* Pixels out: straight RGBA for surfaces, premultiplied for sprites, plus each sprite's alpha bounding box
   (so its quad hugs the tree) and the backdrop's sky colour (the top quarter, averaged). */
function grab(c, pm) {
  const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, a = new Uint8Array(d.buffer);
  if (pm) for (let i = 0; i < a.length; i += 4) { const k = a[i + 3] / 255; a[i] = a[i] * k + .5; a[i + 1] = a[i + 1] * k + .5; a[i + 2] = a[i + 2] * k + .5; }
  return { w: c.width, h: c.height, data: a };
}
function bboxOf(g) {
  const { w, h, data } = g; let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) if (data[(j * w + i) * 4 + 3] > 50) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
  if (x1 <= x0 || y1 <= y0) return { uv: [0, 0, 1, 1], asp: w / h };
  const uv = [x0 / w, y0 / h, Math.min(1, (x1 + 2) / w), Math.min(1, (y1 + 2) / h)];
  return { uv, asp: (uv[2] - uv[0]) * w / ((uv[3] - uv[1]) * h) };
}
function skyOf(g) {
  const { w, h, data } = g; let r = 0, gg = 0, b = 0, n = 0;
  for (let j = 0; j < h / 4; j += 2) for (let i = 0; i < w; i += 4) { const p = (j * w + i) * 4; r += data[p]; gg += data[p + 1]; b += data[p + 2]; n++; }
  return [r / n / 255, gg / n / 255, b / n / 255];
}
/* One sheet for every sprite, so the scene can draw all its trees in a single call. Sprites stand in columns, a
   clear margin between them so small copies (mip levels) do not bleed into each other; each sprite's box is
   rewritten to its place on the sheet. */
function sheetOf(sprites, pad = 32) {
  const ks = Object.keys(sprites).sort((a, b) => sprites[b].h - sprites[a].h), H = sprites[ks[0]].h, cols = [], at = {};
  for (const k of ks) {
    const g = sprites[k]; let c = cols.find(q => q.w >= g.w && H - q.y >= g.h);
    if (!c) { const l = cols[cols.length - 1]; c = { x: l ? l.x + l.w + pad : 0, w: g.w, y: 0 }; cols.push(c); }
    at[k] = [c.x, c.y]; c.y += g.h + pad;
  }
  const l = cols[cols.length - 1], W = l.x + l.w, data = new Uint8Array(W * H * 4), boxes = {};
  for (const k of ks) {
    const g = sprites[k], [ax, ay] = at[k], b = g.box.uv;
    for (let j = 0; j < g.h; j++) data.set(g.data.subarray(j * g.w * 4, (j + 1) * g.w * 4), ((ay + j) * W + ax) * 4);
    boxes[k] = { asp: g.box.asp, uv: [(ax + b[0] * g.w) / W, (ay + b[1] * g.h) / H, (ax + b[2] * g.w) / W, (ay + b[3] * g.h) / H] };
  }
  return { w: W, h: H, data, boxes };
}
export function paintAll() {
  const sp = { birch: paintBirch(), broad: paintBroad(), spruce: paintSpruce(), clump: paintClump(), bush: paintBush() };
  const out = { grass: grab(paintGrass()), wood: grab(paintWood()), pano: grab(paintBackdrop(sp)), sprites: {} };
  out.skyRef = skyOf(out.pano);
  const cut = {}; for (const k in sp) { const g = grab(sp[k], true); g.box = bboxOf(g); cut[k] = g; }
  out.sheet = sheetOf(cut); for (const k in cut) out.sprites[k] = { box: out.sheet.boxes[k] };
  return out;
}
export function transferables(out) { return [out.grass.data.buffer, out.wood.data.buffer, out.pano.data.buffer, out.sheet.data.buffer]; }
