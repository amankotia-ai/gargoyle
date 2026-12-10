/* Gargoyle house scene kit, 1.0.
   A Three.js port of the reference engine taken apart in section 07 of the brand book, kept one to one:
   the same box-and-quad geometry builder, the same shader programs (as RawShaderMaterial), the same four
   passes (sky visibility, sun shadow, pool reflection, main) and the same camera maths. Gargoyle adds five
   smart-home devices, graded fog for section breakers (section 08) and a night light rig.
   Every texture is painted in code at load. No photographs.

   Site copy (src/site/scene): the same file as design-system/scene/house-scene.js with two changes.
   1. three comes from the npm package (pinned to 0.160.0 in package.json) so Vite bundles it with the site.
   2. Every scene can be torn down: pass an AbortSignal (hero(root, signal), rooms(canvas, list, signal),
      stills(items, signal), band(canvas, { signal })) and aborting it stops the frame loop, disconnects the
      observers and listeners, and releases the WebGL context. Without a signal a scene runs for the life of
      the page, as in the kit. Client only: import it dynamically from a useEffect. */
import * as THREE from 'three';

THREE.ColorManagement.enabled = false;
const PI = Math.PI, RAD = PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = t => t * t * (3 - 2 * t);
const ss = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

/* ---------- Math: column-major 4 x 4, as in the reference ---------- */
const M4 = {
  ident() { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; },
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) { const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3]; for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b0 + a[4 + r] * b1 + a[8 + r] * b2 + a[12 + r] * b3; } return o; },
  trans(x, y, z) { const m = M4.ident(); m[12] = x; m[13] = y; m[14] = z; return m; },
  scale(x, y, z) { const m = M4.ident(); m[0] = x; m[5] = y; m[10] = z; return m; },
  rotY(a) { const m = M4.ident(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[2] = -s; m[8] = s; m[10] = c; return m; },
  rotX(a) { const m = M4.ident(), c = Math.cos(a), s = Math.sin(a); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; },
  persp(f, asp, n, fr) { const t = 1 / Math.tan(f / 2), m = new Float32Array(16); m[0] = t / asp; m[5] = t; m[10] = (fr + n) / (n - fr); m[11] = -1; m[14] = 2 * fr * n / (n - fr); return m; },
  ortho(l, r, b, t, n, f) { const m = M4.ident(); m[0] = 2 / (r - l); m[5] = 2 / (t - b); m[10] = -2 / (f - n); m[12] = -(r + l) / (r - l); m[13] = -(t + b) / (t - b); m[14] = -(f + n) / (f - n); return m; },
  look(e, c, u) {
    let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2]; let l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
    let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx; l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx; const m = new Float32Array(16);
    m[0] = xx; m[1] = yx; m[2] = zx; m[4] = xy; m[5] = yy; m[6] = zy; m[8] = xz; m[9] = yz; m[10] = zz;
    m[12] = -(xx * e[0] + xy * e[1] + xz * e[2]); m[13] = -(yx * e[0] + yy * e[1] + yz * e[2]); m[14] = -(zx * e[0] + zy * e[1] + zz * e[2]); m[15] = 1; return m;
  },
  inv(m) {
    const a = m, o = new Float32Array(16);
    const b00 = a[0] * a[5] - a[1] * a[4], b01 = a[0] * a[6] - a[2] * a[4], b02 = a[0] * a[7] - a[3] * a[4], b03 = a[1] * a[6] - a[2] * a[5], b04 = a[1] * a[7] - a[3] * a[5], b05 = a[2] * a[7] - a[3] * a[6];
    const b06 = a[8] * a[13] - a[9] * a[12], b07 = a[8] * a[14] - a[10] * a[12], b08 = a[8] * a[15] - a[11] * a[12], b09 = a[9] * a[14] - a[10] * a[13], b10 = a[9] * a[15] - a[11] * a[13], b11 = a[10] * a[15] - a[11] * a[14];
    const det = 1 / (b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06);
    o[0] = (a[5] * b11 - a[6] * b10 + a[7] * b09) * det; o[1] = (a[2] * b10 - a[1] * b11 - a[3] * b09) * det; o[2] = (a[13] * b05 - a[14] * b04 + a[15] * b03) * det; o[3] = (a[10] * b04 - a[9] * b05 - a[11] * b03) * det;
    o[4] = (a[6] * b08 - a[4] * b11 - a[7] * b07) * det; o[5] = (a[0] * b11 - a[2] * b08 + a[3] * b07) * det; o[6] = (a[14] * b02 - a[12] * b05 - a[15] * b01) * det; o[7] = (a[8] * b05 - a[10] * b02 + a[11] * b01) * det;
    o[8] = (a[4] * b10 - a[5] * b08 + a[7] * b06) * det; o[9] = (a[1] * b08 - a[0] * b10 - a[3] * b06) * det; o[10] = (a[12] * b04 - a[13] * b02 + a[15] * b00) * det; o[11] = (a[9] * b02 - a[8] * b04 - a[11] * b00) * det;
    o[12] = (a[5] * b07 - a[4] * b09 - a[6] * b06) * det; o[13] = (a[0] * b09 - a[1] * b07 + a[2] * b06) * det; o[14] = (a[13] * b01 - a[12] * b03 - a[14] * b00) * det; o[15] = (a[8] * b03 - a[9] * b01 + a[10] * b00) * det;
    return o;
  },
  tp(m, p) { return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14], m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]]; }
};
const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const hex = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const rng = seed => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

/* ---------- Geometry builder: 10 floats a vertex (position, normal, sRGB colour, material id) ---------- */
/* Gargoyle addition: rounded edges. While BEVEL is set (furniture, fittings, the products), every box a new Geo
   builds has its edges rounded off by that radius, three and a half times as much for cloth (cushions, bedding),
   never more than a little under half its thinnest side. Walls and slabs are built with it off, so the pieces of a
   wall still meet flush. */
let BEVEL = 0;
class Geo {
  constructor() { this.a = []; this.m = null; this.bv = BEVEL; }
  v(x, y, z, nx, ny, nz, c, mat) {
    const m = this.m;
    if (m) {
      const X = m[0] * x + m[4] * y + m[8] * z + m[12], Y = m[1] * x + m[5] * y + m[9] * z + m[13], Z = m[2] * x + m[6] * y + m[10] * z + m[14];
      const NX = m[0] * nx + m[4] * ny + m[8] * nz, NY = m[1] * nx + m[5] * ny + m[9] * nz, NZ = m[2] * nx + m[6] * ny + m[10] * nz;
      x = X; y = Y; z = Z; nx = NX; ny = NY; nz = NZ;
    }
    this.a.push(x, y, z, nx, ny, nz, c[0], c[1], c[2], mat);
  }
  quad(p, n, c, mat) { for (const k of [0, 1, 2, 0, 2, 3]) this.v(p[k][0], p[k][1], p[k][2], n[0], n[1], n[2], c, mat); }
  box(x0, y0, z0, x1, y1, z1, c, mat) {
    const r = this.bv ? Math.min(mat === 13 ? this.bv * 3.5 : this.bv, .45 * Math.min(x1 - x0, y1 - y0, z1 - z0)) : 0;
    if (r > .0012) return this.rbox(x0, y0, z0, x1, y1, z1, r, c, mat);
    this.quad([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0], c, mat);
    this.quad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], c, mat);
    this.quad([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [0, 1, 0], c, mat);
    this.quad([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], c, mat);
    this.quad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], c, mat);
    this.quad([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1], c, mat);
  }
  /* A box with its edges rounded off by r: six faces inset by r, twelve strips along the edges and eight corner
     triangles. Each vertex keeps the normal of the face it belongs to, so across a strip the light rolls from one
     face to the next as it does round a real edge, and every edge catches a line of light. */
  rbox(x0, y0, z0, x1, y1, z1, r, c, mat) {
    const B = [[x0, x1], [y0, y1], [z0, z1]], I = [[x0 + r, x1 - r], [y0 + r, y1 - r], [z0 + r, z1 - r]], C = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
    /* corner s's point on the face across axis a, and that face's normal */
    const P = (a, s0, s1, s2) => { const s = [s0, s1, s2], p = [I[0][s0], I[1][s1], I[2][s2]], n = [0, 0, 0]; p[a] = B[a][s[a]]; n[a] = s[a] ? 1 : -1; return [p, n]; };
    /* wound to face away from the middle of the box, as box() winds its faces */
    const tri = (A, Q, D) => {
      const ux = Q[0][0] - A[0][0], uy = Q[0][1] - A[0][1], uz = Q[0][2] - A[0][2], vx = D[0][0] - A[0][0], vy = D[0][1] - A[0][1], vz = D[0][2] - A[0][2];
      const ox = (A[0][0] + Q[0][0] + D[0][0]) / 3 - C[0], oy = (A[0][1] + Q[0][1] + D[0][1]) / 3 - C[1], oz = (A[0][2] + Q[0][2] + D[0][2]) / 3 - C[2];
      const out = (uy * vz - uz * vy) * ox + (uz * vx - ux * vz) * oy + (ux * vy - uy * vx) * oz >= 0;
      for (const q of out ? [A, Q, D] : [A, D, Q]) this.v(q[0][0], q[0][1], q[0][2], q[1][0], q[1][1], q[1][2], c, mat);
    };
    const quad = (a, b, d, e) => { tri(a, b, d); tri(a, d, e); };
    for (const s of [0, 1]) {
      quad(P(0, s, 0, 0), P(0, s, 1, 0), P(0, s, 1, 1), P(0, s, 0, 1));
      quad(P(1, 0, s, 0), P(1, 1, s, 0), P(1, 1, s, 1), P(1, 0, s, 1));
      quad(P(2, 0, 0, s), P(2, 1, 0, s), P(2, 1, 1, s), P(2, 0, 1, s));
    }
    for (const a of [0, 1]) for (const b of [0, 1]) {
      quad(P(0, a, b, 0), P(1, a, b, 0), P(1, a, b, 1), P(0, a, b, 1));
      quad(P(1, 0, a, b), P(2, 0, a, b), P(2, 1, a, b), P(1, 1, a, b));
      quad(P(0, a, 0, b), P(2, a, 0, b), P(2, a, 1, b), P(0, a, 1, b));
      for (const d of [0, 1]) tri(P(0, a, b, d), P(1, a, b, d), P(2, a, b, d));
    }
  }
}
function toBG(geo) {
  const ib = new THREE.InterleavedBuffer(new Float32Array(geo.a), 10), g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0));
  g.setAttribute('normal', new THREE.InterleavedBufferAttribute(ib, 3, 3));
  g.setAttribute('color', new THREE.InterleavedBufferAttribute(ib, 3, 6));
  g.setAttribute('aMat', new THREE.InterleavedBufferAttribute(ib, 1, 9));
  return g;
}

/* ---------- Shaders: the reference programs, GLSL 3 (Three adds the version line) ---------- */
const PAGE_FN = 'vec3 pageCol(){return uGrade>.5?mix(uPage2,uPage,clamp(gl_FragCoord.y/uResY,0.,1.)):uPage;}';
/* Gargoyle addition: the cutaway. Inside the plan rectangle uCut.yz (x) by uCutZ.xy (z), everything above the cut
   height is cut away, so the house opens like an architect's plan. uCut.x is how far the cut has gone (0 closed,
   1 open at the plan height uCutZ.z) and uCut.w whether it is on. The cut does not drop level: it wipes along the
   house, its far end trailing by uCutZ.w of the way, so a flat roof or slab peels off end to end instead of
   vanishing in one frame. At 0 and at 1 the cut is level. */
const CUT_U = 'uniform vec4 uCut;uniform vec4 uCutZ;';
const CUT_FN = 'bool inFoot(vec3 p){return p.x>uCut.y&&p.x<uCut.z&&p.z>uCutZ.x&&p.z<uCutZ.y;}'
  + 'float cutH(vec3 p){float s=clamp((p.x-uCut.y)/(uCut.z-uCut.y),0.,1.),q=clamp(uCut.x*(1.+uCutZ.w)-uCutZ.w*s,0.,1.);return mix(7.25,uCutZ.z,q);}'
  + 'bool cutAway(vec3 p){return uCut.w>.5&&inFoot(p)&&p.y>cutH(p);}';
const VS = `in vec3 position;in vec3 normal;in vec3 color;in float aMat;
uniform mat4 uVP,uM;
out vec3 vPos;out vec3 vN;out vec3 vCol;out vec3 vLp;out vec3 vLn;out float vMat;
void main(){vec4 w=uM*vec4(position,1.);vPos=w.xyz;vN=mat3(uM)*normal;vCol=color;vLp=position;vLn=normal;vMat=aMat;gl_Position=uVP*w;}`;
const VS_D = `in vec3 position;uniform mat4 uVP,uM;out vec3 vW;void main(){vec4 w=uM*vec4(position,1.);vW=w.xyz;gl_Position=uVP*w;}`;
const FS_D = `precision highp float;in vec3 vW;${CUT_U}out vec4 o;${CUT_FN}void main(){if(cutAway(vW))discard;o=vec4(1.);}`;
const FS_MAIN = `precision highp float;precision highp sampler2DShadow;
in vec3 vPos;in vec3 vN;in vec3 vCol;in vec3 vLp;in vec3 vLn;in float vMat;
uniform vec3 uCam,uSun,uSunCol,uSkyCol,uGndCol,uPage,uPage2,uFog,uEmitCol;
uniform mat4 uLVP,uSVP;
uniform sampler2DShadow uShadow,uOcc;
uniform sampler2D uGrass,uWood,uAO;
uniform float uClipY,uExp,uShR,uOccR,uGrade,uResY,uEmit,uAOOn,uCurve,uBack,uEnv,uClay,uTwo,uDraw;
uniform vec3 uDrawCol;
uniform vec2 uRes;
uniform vec4 uLP[8];uniform vec3 uLC[8],uLB0[8],uLB1[8];
uniform vec3 uWB;uniform float uSat;
${CUT_U}
out vec4 o;
${CUT_FN}
const vec2 PD[8]=vec2[8](vec2(-.61,.33),vec2(.12,-.82),vec2(.74,.41),vec2(-.28,-.31),vec2(.35,.9),vec2(-.92,-.24),vec2(.58,-.36),vec2(-.1,.52));
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+17.;a*=.5;}return s;}
mat2 rot2(){float a=hash(gl_FragCoord.xy)*6.2832;float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float sunSh(vec3 p,vec3 n,mat2 R){
  vec4 q=uLVP*vec4(p+n*.05,1.);vec3 s=q.xyz*.5+.5;
  if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;
  /* Gargoyle addition: the four corners of the kernel and its middle are read first. Where they agree, which is
     most of any picture, the twelve taps between them would agree too, so only shadow edges pay for all sixteen. */
  float z=s.z-.0006,sum=0.;
  for(int i=0;i<4;i+=3)for(int j=0;j<4;j+=3)sum+=texture(uShadow,vec3(s.xy+R*((vec2(float(i),float(j))-1.5)*uShR),z));
  float mid=sum+texture(uShadow,vec3(s.xy,z));
  if(mid<.01)return 0.;if(mid>4.99)return 1.;
  for(int i=0;i<4;i++)for(int j=0;j<4;j++){if((i==0||i==3)&&(j==0||j==3))continue;sum+=texture(uShadow,vec3(s.xy+R*((vec2(float(i),float(j))-1.5)*uShR),z));}
  return sum/16.;
}
float skyVis(vec3 p,vec3 n,mat2 R){
  vec4 q=uSVP*vec4(p+n*.35+vec3(0.,.05,0.),1.);vec3 s=q.xyz*.5+.5;float sum=0.;
  for(int i=0;i<8;i++)sum+=texture(uOcc,vec3(s.xy+R*PD[i]*uOccR,s.z-.0016));
  return sum/8.;
}
/* Gargoyle addition: the grade. A warm white balance before the curve (a lived-in house under late light, not a
   grey render), and a touch more colour after it. */
vec3 tone(vec3 c){c=pow(1.-exp(-c*uWB*uExp),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),uCurve);return clamp(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,uSat),0.,1.);}
${PAGE_FN}
void main(){
  if(vPos.y<uClipY)discard;
  if(cutAway(vPos))discard;
  int m=int(vMat+.5);vec3 PG=pageCol();
  vec3 Ng=normalize(vN),N=Ng,V=normalize(uCam-vPos);
  /* a thin two-sided surface (curtain fabric) is lit on the side it is seen from */
  if(uTwo>.5&&dot(N,V)<0.)N=-N;
  float d=length(vPos-uCam);float fg=max(1.-exp(-d*uFog.z),smoothstep(uFog.x,uFog.y,length(vPos.xz)));
  /* poche: where the cut opens a wall or slab, its inside shows as solid ink, as on a drawn plan (and as the
     drawing's own fill once the house has turned into its drawing) */
  if(uCut.w>.5&&!gl_FrontFacing&&inFoot(vPos)){o=vec4(mix(mix(vec3(.17,.17,.165),uDrawCol*.92,uDraw),PG,fg),1.);return;}
  if(m==7){o=vec4(mix(mix(vCol,PG,fg),PG,uDraw),1.);return;}
  if(m==9){o=vec4(mix(mix(mix(vCol,uEmitCol,uEmit),PG,fg),PG,uDraw),1.);return;}
  float ao=uAOOn>.5?texture(uAO,gl_FragCoord.xy/uRes).r:1.;
  mat2 R=rot2();
  vec3 an=abs(vLn);
  vec2 uv=an.y>.5?vLp.xz:(an.x>.5?vLp.zy:vLp.xy);
  if(m==0||m==2){
    vec3 T=an.x>.5?vec3(0.,0.,1.):vec3(1.,0.,0.),B=an.y>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);
    /* a smooth plaster, barely trowelled; board-marked concrete a little rougher */
    float s1=m==0?7.:6.,s2=m==0?37.:29.,a1=m==0?.016:.034,a2=m==0?.006:.018,e=.012;
    float h0=noise(uv*s1),g0=noise(uv*s2+3.);
    vec2 gr=(vec2(noise((uv+vec2(e,0.))*s1),noise((uv+vec2(0.,e))*s1))-h0)/e*(a1/s1)
           +(vec2(noise((uv+vec2(e*.3,0.))*s2+3.),noise((uv+vec2(0.,e*.3))*s2+3.))-g0)/(e*.3)*(a2/s2);
    N=normalize(N-gr.x*T-gr.y*B);
  }
  float ndl=max(dot(N,uSun),0.);
  float sh=dot(Ng,uSun)>0.?sunSh(vPos,Ng,R):0.;
  float vis=skyVis(vPos,Ng,R);
  if(m==6){float k=(.45*vis+.55*sh*smoothstep(0.,.2,ndl))*mix(1.,ao,.85);vec3 c=PG*mix(.7,1.,k);c=mix(c,PG,smoothstep(uFog.x,uFog.y,length(vPos.xz)));o=vec4(c,1.);return;}
  vec3 base=pow(vCol,vec3(2.2));
  if(m==1||m==8){
    /* oak: the painted board spans 0.8 m across the grain and 2.4 m along it. Each floor board is cut from its own
       part of it, in lengths that end at staggered joints, and fine fibres are drawn here for the close-ups, where
       the board alone would go soft. */
    vec2 wo=vec2(0.);float pl=0.,ej=1.,sg=0.;
    if(m==1){pl=floor(uv.x/.14);float q=uv.y/1.9+hash(vec2(pl,5.));sg=floor(q);ej=(.5-abs(fract(q)-.5))*1.9;
      wo=vec2(hash(vec2(pl,3.)+sg*.37)*.8,hash(vec2(pl,9.)+sg*.61)*2.4);}
    vec3 t=texture(uWood,(uv+wo)*vec2(1.25,.42)).rgb;t=mix(vec3(dot(t,vec3(.33))),t,.84);
    float fw=clamp(1.-fwidth(uv.x)*260.,0.,1.);
    t*=1.-.08*(noise(vec2(mod(uv.x+wo.x,1.97)*520.,uv.y*7.))-.5)*fw;
    base*=pow(t,vec3(2.2))*1.45;
    if(m==1){float dj=(.5-abs(fract(uv.x/.14)-.5))*.14;float w=fwidth(uv.x),w2=fwidth(uv.y);
      float ln=(1.-smoothstep(.0012,.004+w,dj))*clamp(.03/(w+1e-4),0.,1.);
      float le=(1.-smoothstep(.001,.0035+w2,ej))*clamp(.03/(w2+1e-4),0.,1.);
      base*=(.9+.2*hash(vec2(pl,7.)+sg*.13))*mix(vec3(1.),vec3(1.05,.98,.9),hash(vec2(pl,11.)+sg*.29))*(1.-.55*max(ln,le));}
  }else if(m==2){
    base*=.86+.28*fbm(uv*1.7);
    if(an.y>.5){vec2 f=.5-abs(fract(vLp.xz/1.2)-.5);float dj=min(f.x,f.y)*1.2;float w=fwidth(vLp.x)+fwidth(vLp.z);
      float ln=(1.-smoothstep(.002,.006+w,dj))*clamp(.04/(w+1e-4),0.,1.);base*=1.-.4*ln;}
  }else if(m==4){
    vec2 g=vLp.xz;
    vec3 t=pow(texture(uGrass,g*.23).rgb,vec3(2.2));vec3 t2=pow(texture(uGrass,g*.049+.31).rgb,vec3(2.2));
    vec3 gc=mix(t,t2,.5);float l=dot(gc,vec3(.3,.6,.1));gc=mix(vec3(l),gc,.42);
    float mac=fbm(g*.06),m2=fbm(g*.33+9.);
    gc*=vec3(1.16,.98,.74)*(.6+.62*m2);
    gc=mix(gc,gc*vec3(1.55,1.3,.86),smoothstep(.4,.72,mac)*smoothstep(9.,20.,length(g)));
    base=gc*.62;
  }else if(m==5){
    vec2 q=vLp.xz*24.;base*=.66+.3*noise(q)+.2*noise(q*2.6+7.)-.1*fbm(vLp.xz*1.4);
  }else if(m==11){
    float f=.5+.5*sin(uv.x*36.+2.4*sin(uv.x*5.3));base*=.8+.2*f;
  }else if(m==13){
    /* Gargoyle addition: woven cloth (upholstery, bedding, rugs): a fine linen weave, which fades out before it
       could shimmer, over a soft slub */
    float fw=clamp(1.-max(fwidth(uv.x),fwidth(uv.y))*240.,0.,1.);
    float wv=(.55*sin(uv.x*1700.)*sin(uv.y*1700.)+noise(mod(uv,3.)*vec2(310.,290.))-.5)*fw;
    base*=.95+.12*(noise(uv*6.+4.)-.5)+.11*wv;
  }else if(m==14){
    /* Gargoyle addition: honed stone (worktops, table tops, pots): soft clouding, no joints */
    base*=.9+.16*fbm(uv*2.3+3.);
  }else if(m==0){
    base*=.955+.09*fbm(uv*2.1);
    if(an.y<.5)base*=mix(.8,1.,smoothstep(.14,.85,vPos.y));
  }
  /* Gargoyle addition: the white model. uClay turns every built surface to one matt clay, so only light and the
     devices carry colour. */
  if(uClay>0.&&m!=4)base=mix(base,vec3(.58,.575,.56),uClay);
  vec3 hemi=mix(uGndCol,uSkyCol,N.y*.5+.5);
  /* indoors, out of the sky's sight: light that has come in through the glass and off the oak floors, warm, more
     of it by day than by night */
  float day=clamp(dot(uSunCol,vec3(.3,.5,.2))/1.6,0.,1.);
  vec3 amb=(hemi*(.16+.84*vis)+vec3(1.,.9,.77)*(.11+.08*day)*(1.-vis)+uGndCol*max(-N.y,0.)*.35)*ao;
  vec3 c=base*(amb*(m==11?1.35:m==13?1.14:1.)+uSunCol*ndl*sh*mix(1.,ao,.3));
  vec3 Hh=normalize(V+uSun);float nh=max(dot(N,Hh),0.);
  if(m==3)c+=uSunCol*pow(nh,40.)*.1*sh+.012*uSkyCol;
  else if(m==0)c+=uSunCol*pow(nh,10.)*.018*sh;
  else if(m==1||m==8)c+=uSunCol*pow(nh,24.)*.035*sh;
  else if(m==2)c+=uSunCol*pow(nh,16.)*.02*sh;
  else if(m==14)c+=uSunCol*pow(nh,32.)*.06*sh;
  /* Gargoyle addition: lamps. Up to four warm point lights, each kept inside its room's box so no light leaks
     through a wall; and uBack, light through fabric from behind (a drawn shade with the lamp on in the room), seen
     in full from outside and as a soft wash from the room side. */
  /* Eight lamps now, and each one also lights the room it is in: what comes back off its walls and ceiling reaches
     every corner, faintly, so a lit room glows as a whole. A glossy finish (oiled boards, honed stone, metal) shows
     each lamp as a warm glint. */
  vec3 lp=vec3(0.),ls=vec3(0.);
  float ks=m==1?.2:m==14?.26:m==3?.24:m==8?.07:m==12?.05:m==2?.03:m==0?.02:0.,gl=m==1?46.:m==14?64.:m==3?48.:m==8?26.:14.;
  for(int i=0;i<8;i++){
    if(uLC[i].r<.001)continue;
    if(any(lessThan(vPos,uLB0[i]))||any(greaterThan(vPos,uLB1[i])))continue;
    vec3 dl=uLP[i].xyz-vPos;float l=length(dl),f=clamp(1.-l/uLP[i].w,0.,1.);vec3 L=dl/max(l,1e-3);
    lp+=uLC[i]*(f*f*(.26+.74*max(dot(N,L),0.))+.06*f+.03);
    if(ks>0.)ls+=uLC[i]*f*f*pow(max(dot(N,normalize(L+V)),0.),gl)*ks*step(0.,dot(Ng,L));
  }
  c+=base*lp*mix(1.,ao,.6)+ls*mix(1.,ao,.5)+base*uEmitCol*uBack*(dot(Ng,V)>0.?1.:.35);
  /* cloth has a soft sheen at the edges it turns away on, which is most of why a cushion reads as soft */
  if(m==13||m==11)c+=base*amb*.5*pow(1.-max(dot(N,V),0.),3.);
  o=vec4(mix(tone(c),PG,fg),1.);
  /* Gargoyle addition: the environment dissolves. With uEnv below 1 the lawn gives way to the page colour, keeping
     only the shadows, so the house stands on a studio floor (trees and hills fade in their own shaders). */
  if(m==4&&uEnv<1.){float k=(.45*vis+.55*sh*smoothstep(0.,.2,ndl))*mix(1.,ao,.85);
    vec3 cat=mix(PG*mix(.74,1.,k),PG,smoothstep(12.,34.,length(vPos.xz)));o.rgb=mix(cat,o.rgb,uEnv);}
  /* Gargoyle addition: the drawing. With uDraw the light and colour give way to the page itself; the lines come
     from the post pass (FS_POST), the cut walls from the poche. */
  o.rgb=mix(o.rgb,PG,uDraw);
}`;
/* Gargoyle addition: the poche pass. Where two solids touch (a floor slab on the ceiling slab, a cupboard against
   a wall) their faces share a plane. Once the cut opens one of them, its inside (drawn as ink) and its neighbour's
   face land on the same depth and fight pixel by pixel, in stripes and checks. This pass draws only the insides,
   after everything else, pulled a hair toward the camera, so on a shared plane the ink always wins. */
const FS_POCHE = `precision highp float;in vec3 vPos;
uniform vec3 uCam,uPage,uPage2,uFog,uDrawCol;uniform float uGrade,uResY,uClipY,uDraw;
${CUT_U}
out vec4 o;
${CUT_FN}
${PAGE_FN}
void main(){
  if(uCut.w<.5||vPos.y<uClipY||cutAway(vPos)||!inFoot(vPos))discard;
  float d=length(vPos-uCam);float fg=max(1.-exp(-d*uFog.z),smoothstep(uFog.x,uFog.y,length(vPos.xz)));
  o=vec4(mix(mix(vec3(.17,.17,.165),uDrawCol*.92,uDraw),pageCol(),fg),1.);
}`;
const FS_GLASS = `precision highp float;
in vec3 vPos;in vec3 vN;in vec3 vCol;in float vMat;
uniform vec3 uCam,uSun,uPage,uPage2,uSkyRef,uGR;uniform sampler2D uPano;uniform vec4 uRing;uniform float uDraw;
${CUT_U}
out vec4 o;
${CUT_FN}
vec3 env(vec3 R){
  float el=R.y/(length(R.xz)+1e-4);
  if(el<0.)return mix(uGR,uGR*.7,clamp(-el*3.,0.,1.));
  float v=1.-(el*uRing.x-uRing.y)/uRing.z;
  /* the sky a pane mirrors: the horizon's colour low down, the colour overhead higher up */
  vec3 pg=mix(uPage2,uPage,smoothstep(0.,.5,el));
  vec3 sky=mix(pg*1.03,pg*vec3(.8,.86,.96),smoothstep(.04,.9,el));
  if(uRing.w<.5||v<0.)return sky;
  vec3 t=texture(uPano,vec2(atan(R.z,R.x)/6.28318*uRing.w,clamp(v,0.,1.))).rgb*pg/uSkyRef;
  return mix(sky,t,smoothstep(.42,.56,v));
}
void main(){
  if(cutAway(vPos))discard;
  vec3 N=normalize(vN),V=normalize(uCam-vPos);if(dot(N,V)<0.)N=-N;
  float F=.09+.91*pow(1.-max(dot(N,V),0.),5.);
  vec3 R=reflect(-V,N);
  float sp=pow(max(dot(R,uSun),0.),900.)*3.;
  float a=vMat;
  o=vec4(env(R)*F+vCol*a*(1.-F)+vec3(sp),clamp(F+a*(1.-F)+sp,0.,1.))*(1.-uDraw);
}`;
const FS_W = `precision highp float;
in vec3 vPos;
uniform vec3 uCam,uPage,uPage2;uniform sampler2D uRefl;uniform vec2 uRes;uniform float uT,uDraw;
out vec4 o;
void main(){
  vec3 V=normalize(uCam-vPos);
  vec2 r=vec2(sin(vPos.x*2.3+uT*.7)+sin(vPos.z*3.7-uT*.5)+.5*sin((vPos.x+vPos.z)*6.1+uT*.9),sin(vPos.z*2.9+uT*.6)+sin(vPos.x*4.1+uT*.4))*.0016;
  vec4 t=texture(uRefl,gl_FragCoord.xy/uRes+r);
  vec3 rc=t.rgb+mix(uPage,uPage2,.6)*(1.-t.a);
  float F=.03+.97*pow(1.-max(V.y,0.),5.);
  o=vec4(mix(mix(vec3(.10,.125,.115),rc,clamp(F*1.1+.3,0.,1.)),uPage,uDraw),1.);
}`;
/* Gargoyle addition: every tree, grass clump and pot plant in one mesh. Each sprite's place, size, cut of the
   sprite sheet, tint and fade ride on its four corners, so the whole planting is one draw call per pass in place
   of one per plant (a third of a frame's work on the processor before). */
const VS_B = `in vec3 position;in vec3 aBase;in vec4 aUV;in vec4 aST;in float aFade;
uniform mat4 uVP;uniform vec3 uRight;uniform float uFadeOn,uTreeGain;
out vec2 vUV;out vec3 vPos;out vec3 vTF;
void main(){vec2 aQ=position.xy;vec3 p=aBase+uRight*(aQ.x*aST.x)+vec3(0.,aQ.y*aST.y,0.);vPos=p;vUV=vec2(mix(aUV.x,aUV.z,aQ.x+.5),mix(aUV.w,aUV.y,aQ.y));
  /* a negative gain marks a plant indoors: the rooms are lit, so it does not go dark with the garden */
  vTF=vec3(aST.z,aST.w<0.?-aST.w*max(uTreeGain,.6):aST.w*uTreeGain,mix(1.,aFade,uFadeOn));gl_Position=uVP*vec4(p,1.);}`;
const FS_B = `precision highp float;
in vec2 vUV;in vec3 vPos;in vec3 vTF;
uniform sampler2D uTex;uniform vec3 uCam,uPage,uPage2,uWB;uniform float uClipY,uAlphaCut,uK,uGrade,uResY,uEnv;
${CUT_U}
out vec4 o;
${PAGE_FN}
${CUT_FN}
void main(){
  if(vPos.y<uClipY||cutAway(vPos))discard;
  vec4 t=texture(uTex,vUV);if(t.a<uAlphaCut)discard;
  /* the planting takes the same warm white balance as the house (in display terms) */
  vec3 c=t.rgb/t.a;c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,vTF.x)*vTF.y*pow(uWB,vec3(.4545));
  c=mix(c,pageCol(),1.-exp(-length(vPos-uCam)*uK));
  float a=smoothstep(uAlphaCut,.8,t.a)*vTF.z*uEnv;if(a<.02)discard;
  o=vec4(c*a,a);
}`;
const VS_R = `in vec3 position;in vec2 uv;uniform mat4 uVP;out vec2 vUV;
void main(){vUV=uv;gl_Position=uVP*vec4(position,1.);}`;
const FS_R = `precision highp float;
in vec2 vUV;uniform sampler2D uPano;uniform vec3 uPage,uPage2,uSkyRef;uniform float uGrade,uResY,uEnv;out vec4 o;
${PAGE_FN}
void main(){
  vec3 PG=pageCol();
  vec3 t=texture(uPano,vUV).rgb*PG/uSkyRef;
  float a=smoothstep(.4,.54,vUV.y)*uEnv;
  vec3 c=mix(t,PG,.3+.7*smoothstep(.82,1.,vUV.y));
  o=vec4(c*a,a);
}`;
/* Gargoyle addition: screen-space ambient occlusion (a spiral of 14 taps after McGuire's SAO, with a bounded
   cosine estimator so thin rails do not black out a wall), half resolution, from a depth
   prepass of the buildings; the main pass multiplies it into the ambient term only, so sunlight keeps its punch. */
const VS_Q = `in vec3 position;out vec2 vUV;void main(){vUV=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const VP_FN = 'vec3 vp(vec2 uv){float d=texture(uDepth,uv).r;vec4 p=uInvP*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}';
const FS_SAO = `precision highp float;
in vec2 vUV;uniform sampler2D uDepth;uniform mat4 uInvP;uniform vec2 uTexel;uniform float uRad,uInt,uPS;out vec4 o;
${VP_FN}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  if(texture(uDepth,vUV).r>=.99999){o=vec4(1.);return;}
  vec3 P=vp(vUV),Pr=vp(vUV+vec2(uTexel.x,0.)),Pl=vp(vUV-vec2(uTexel.x,0.)),Pu=vp(vUV+vec2(0.,uTexel.y)),Pd=vp(vUV-vec2(0.,uTexel.y));
  vec3 dx=abs(Pr.z-P.z)<abs(P.z-Pl.z)?Pr-P:P-Pl,dy=abs(Pu.z-P.z)<abs(P.z-Pd.z)?Pu-P:P-Pd;
  vec3 N=normalize(cross(dx,dy));
  float rpx=clamp(uRad*uPS/-P.z,2.,64.),a0=(mod(dot(mod(floor(gl_FragCoord.xy),4.),vec2(4.,1.))*9.,16.)+.5)*.3927,sum=0.,r2=uRad*uRad;
  for(int i=0;i<14;i++){
    float t=(float(i)+.5)/14.,th=t*18.85+a0;
    vec2 su=(floor((vUV+vec2(cos(th),sin(th))*t*rpx*uTexel)/uTexel)+.5)*uTexel;
    vec3 v=vp(su)-P;float vv=dot(v,v),c=dot(v,N)*inversesqrt(vv+1e-5);
    sum+=max(c-.12,0.)*max(1.-vv/r2,0.);
  }
  float A=max(0.,1.-sum*uInt*(2.2/14.));
  A=mix(A*A,1.,smoothstep(30.,60.,-P.z));
  o=vec4(vec3(A),1.);
}`;
const FS_BLUR = `precision highp float;
in vec2 vUV;uniform sampler2D uDepth,uAOT;uniform vec2 uTexel,uZ;out vec4 o;
float lz(vec2 uv){return -uZ.y/(texture(uDepth,uv).r*2.-1.+uZ.x);}
void main(){float z0=lz(vUV),s=0.,w=0.;
  for(int j=0;j<4;j++)for(int i=0;i<4;i++){vec2 uv=vUV+(vec2(i,j)-1.5)*uTexel;float wt=exp(-abs(lz(uv)-z0)*6./max(.4,-z0*.04));s+=texture(uAOT,uv).r*wt;w+=wt;}
  float a=s/max(w,1e-4);o=vec4(a,a,a,1.);}`;

/* Gargoyle addition: the close-up lens. In a product close-up the scene is drawn off screen, then gathered
   through a disc whose size follows each pixel's distance from the focus (from the depth prepass), so the product
   is sharp and the room behind it falls soft, as in a product photograph. A blurred near pixel may spread over a
   sharp far one, never the other way, so edges stay clean. A light vignette draws the eye in.
   It also inks the plan's lines (uDraw): seen from straight above, wherever a pixel stands higher than the one
   beside it (a worktop over the floor, a bed, a step, a sill) there is an edge, inked on the higher side, uLW
   pixels wide (about one and a quarter CSS pixels, whatever the screen's density). On a phone the lines stop above
   the words (uMask, the words' top as a share of the height from the bottom), so a heading never sits on a drawing. */
const FS_POST = `precision highp float;
in vec2 vUV;uniform sampler2D uCol,uDepth,uBl1,uBl2;uniform vec2 uTexel,uZ;uniform float uFocus,uAmt,uMax,uVig,uDraw,uLW,uMask,uBloom;uniform vec3 uLine;out vec4 o;
float lz(vec2 uv){float d=texture(uDepth,uv).r;return d>=.99999?1e4:uZ.y/(d*2.-1.+uZ.x);}
float coc(float z){return clamp(abs(z-uFocus)/max(z,1e-3)*1.6,0.,1.)*uMax*uAmt;}
void main(){
  float z0=lz(vUV),c0=coc(z0),R=uMax*uAmt;
  vec4 acc=texture(uCol,vUV);float w=1.;
  if(R>.5){
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
    /* a small disc needs fewer taps than a wide one; each tap turns the last by the golden angle */
    int n=int(clamp(R*2.2,12.,32.));float fn=float(n);vec2 dir=vec2(cos(j),sin(j));const mat2 G=mat2(-.7373688,.6754903,-.6754903,-.7373688);
    for(int i=0;i<n;i++){
      float r=sqrt((float(i)+.5)/fn)*R;vec2 uv=vUV+dir*r*uTexel;dir=G*dir;
      float zs=lz(uv),cs=coc(zs),e=zs>z0?min(cs,c0):cs,wt=clamp(e-r+1.,0.,1.);
      acc+=texture(uCol,uv)*wt;w+=wt;
    }
  }
  o=acc/w;vec2 q=vUV-.5;o.rgb*=1.-uVig*smoothstep(.1,.5,dot(q,q));
  if(uBloom>0.){vec3 av=textureLod(uBl2,vec2(.5),16.).rgb;float lim=1./(1.+max(av.r,max(av.g,av.b))*16.);
    vec3 bl=min((texture(uBl1,vUV).rgb*.5+texture(uBl2,vUV).rgb*.8)*uBloom*lim,vec3(.92));o.rgb=1.-(1.-o.rgb)*(1.-bl);}
  if(uDraw>0.){vec2 t=uTexel*uLW;
    float n=max(max(lz(vUV+vec2(t.x,0.)),lz(vUV-vec2(t.x,0.))),max(lz(vUV+vec2(0.,t.y)),lz(vUV-vec2(0.,t.y))));
    float mk=uMask>0.?smoothstep(uMask,uMask+.035,vUV.y):1.;
    o.rgb=mix(o.rgb,uLine,smoothstep(.025,.06,n-z0)*uDraw*.85*mk);}
}`;

/* Gargoyle addition: bloom, for dusk and night. What is bright in the finished picture (a lit window, a lamp's head,
   a warm ceiling) is gathered at a quarter of its size, spread wide and soft (FS_BBLUR, twice, the second time at an
   eighth) and added back in FS_POST, so light at night has air round it, as a lamp does to the eye. Only what is
   lit by a lamp passes: uTh sits above anything the moon can light. The glow is held back by how much of the frame
   is bright (the eye adapts: a lamp glows in a dark garden, not in a lit room) and laid on as a screen, so a white
   wall under a lamp never burns out. */
const FS_BRIGHT = `precision highp float;
in vec2 vUV;uniform sampler2D uCol;uniform vec2 uDir;uniform float uTh;out vec4 o;
void main(){vec3 s=vec3(0.);
  for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec3 c=texture(uCol,vUV+(vec2(float(i),float(j))-.5)*2.*uDir).rgb;
    float l=max(c.r,max(c.g,c.b));s+=c*smoothstep(uTh,uTh+.3,l);}
  o=vec4(s*.25,1.);}`;
const FS_BBLUR = `precision highp float;
in vec2 vUV;uniform sampler2D uCol;uniform vec2 uDir;out vec4 o;
void main(){vec3 c=texture(uCol,vUV).rgb*.227027;
  c+=(texture(uCol,vUV+uDir*1.3846).rgb+texture(uCol,vUV-uDir*1.3846).rgb)*.316216;
  c+=(texture(uCol,vUV+uDir*3.2308).rgb+texture(uCol,vUV-uDir*3.2308).rgb)*.07027;
  o=vec4(c,1.);}`;
/* Gargoyle addition: stars. Points on a dome that travels with the camera, drawn before everything else so the
   land, the trees and the house stand in front of them. They come out as the sky darkens and each twinkles at its
   own pace. color: brightness, pace, phase. */
const VS_STAR = `in vec3 position;in vec3 color;uniform mat4 uVP;uniform vec3 uCam;uniform float uT,uPx;out float vA;
void main(){gl_Position=uVP*vec4(uCam+position*420.,1.);
  float tw=.7+.3*sin(uT*(.6+color.y*1.9)+color.z*50.);
  vA=color.x*tw*smoothstep(.03,.24,position.y);gl_PointSize=uPx*(1.4+color.x*2.);}`;
const FS_STAR = `precision highp float;in float vA;uniform float uStar;out vec4 o;
void main(){float d=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.2,1.,d))*vA*uStar;o=vec4(vec3(.9,.94,1.)*a,a);}`;

/* Gargoyle addition: additive lamp light (room glow, light pools, camera view cones, the air from the AC).
   uFlow > 0 runs soft bands outward from the bright end, for moving air. uSide (a normal, w = 1) shows it from one
   side only: a lit window glows to the street, not into the room it lights. */
const FS_GLOW = `precision highp float;
in vec3 vPos;in vec3 vCol;
uniform vec3 uC,uS,uEmitCol,uFog,uCam;uniform float uEmit,uGain,uFlow,uT,uRim,uDraw;uniform vec4 uSide;
${CUT_U}
out vec4 o;
${CUT_FN}
void main(){if(cutAway(vPos))discard;if(uSide.w>.5&&dot(uSide.xyz,uCam-vPos)<0.)discard;float r=vCol.r,f=r*(1.-smoothstep(0.,1.,length((vPos-uC)*uS)));f*=f;
  f*=1.-uFlow*(.5+.5*sin(r*19.+uT*3.2));
  if(uRim>0.){float c=abs(dot(normalize(cross(dFdx(vPos),dFdy(vPos))),normalize(uCam-vPos)));f*=mix(1.,c*c,uRim);}
  float fg=smoothstep(uFog.x,uFog.y,length(vPos.xz));vec3 c=uEmitCol*f*uEmit*uGain*(1.-fg)*(1.-uDraw);o=vec4(c,max(c.r,max(c.g,c.b)));}`;
/* Gargoyle addition: the presence sensor's map of the floor, drawn the way its app draws a room. A fan of half-metre
   cells on the floor in front of the sensor (uFan: sensor x, z, facing angle, half-angle), swept out from it as it
   starts (uGrid: range, cell, sweep 0 to 1, zone fill); the cell a person stands in lights with a glow round them
   (uTgt: x, z, shown); a zone (uZone: x0, z0, x1, z1, the sofa) is outlined and fills while they are in it. */
const FS_GRID = `precision highp float;
in vec3 vPos;
uniform vec3 uEmitCol;uniform float uEmit,uGain,uDraw;uniform vec4 uFan,uGrid,uTgt,uZone;
${CUT_U}
out vec4 o;
${CUT_FN}
float ln(float d,float w){return 1.-smoothstep(w,w+fwidth(d)*1.5,abs(d));}
void main(){if(cutAway(vPos))discard;
  vec2 p=vPos.xz,d=p-uFan.xy;float r=length(d),a=atan(d.y,d.x)-uFan.z;a=mod(a+3.1415927,6.2831853)-3.1415927;
  float R=uGrid.x,rev=uGrid.z*R*1.08,fan=(1.-smoothstep(uFan.w-.02,uFan.w,abs(a)))*(1.-smoothstep(R-.03,R,r));
  float shown=fan*(1.-smoothstep(rev-.3,rev,r));if(shown<.001)discard;
  vec2 f=abs(fract(p/uGrid.y+.5)-.5)*uGrid.y;float grid=max(ln(f.x,.006),ln(f.y,.006))*(1.-.6*r/R);
  float edge=max(ln(r*sin(max(uFan.w-abs(a),0.)),.01),ln(R-r-.03,.01)),ring=1.-smoothstep(0.,.22,abs(r-rev));
  vec2 c0=floor(p/uGrid.y),ct=floor(uTgt.xy/uGrid.y);float cell=step(abs(c0.x-ct.x)+abs(c0.y-ct.y),.5),halo=1.-smoothstep(0.,.7,length(p-uTgt.xy));
  vec2 zq=max(uZone.xy-p,p-uZone.zw);float zd=max(zq.x,zq.y),zone=ln(zd,.012),zin=step(zd,0.);
  const vec3 LAMP=vec3(1.,.74,.32);
  vec3 c=uEmitCol*(grid*.42+edge*.8+ring*.9)*shown+LAMP*((cell*.55+halo*halo*.6)*uTgt.z+zone*.7+zin*uGrid.w*.22)*shown;
  c*=uEmit*uGain*(1.-uDraw);o=vec4(c,max(c.r,max(c.g,c.b)));}`;

/* ---------- Textures, painted in code (section 07 lists the reference's sizes and colours) ---------- */
const SPRITE = { birch: { sat: .88, gain: 1.02 }, broad: { sat: .86, gain: 1 }, spruce: { sat: .8, gain: .96 }, clump: { sat: .86, gain: 1.04 }, bush: { sat: .86, gain: .96 } };
/* Textures: painted once per page in a Worker (scene/paint-worker.js), shared by every scene on the page. */
let TEX = null;
export function textures() {
  if (TEX) return TEX;
  TEX = new Promise((res, rej) => {
    let done = false;
    const local = () => { if (done) return; done = true; import('./paint.js').then(m => res(m.paintAll())).catch(rej); };
    try {
      if (typeof OffscreenCanvas === 'undefined' || typeof Worker === 'undefined') throw 0;
      const w = new Worker(new URL('./paint-worker.js', import.meta.url), { type: 'module' });
      const t = setTimeout(() => { w.terminate(); local(); }, 6000);
      w.onmessage = e => { clearTimeout(t); w.terminate(); if (!done) { done = true; res(e.data); } };
      w.onerror = () => { clearTimeout(t); w.terminate(); local(); };
      w.postMessage(0);
    } catch (e) { local(); }
  });
  return TEX;
}
textures();

/* ---------- Colour from CSS ---------- */
export function cssColor(src) {
  let s = typeof src === 'string' ? src : null;
  if (!s) {
    let el = src;
    while (el && el.nodeType === 1) { const b = getComputedStyle(el).backgroundColor; if (b && b !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(b)) { s = b; break; } el = el.parentElement; }
    if (!s) s = getComputedStyle(document.body).backgroundColor;
  }
  if (!/^rgb/.test(s)) { const t = document.createElement('i'); t.style.color = s; document.body.appendChild(t); s = getComputedStyle(t).color; t.remove(); }
  const n = s.match(/[\d.]+/g).map(Number); return [n[0] / 255, n[1] / 255, n[2] / 255];
}
const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

/* ---------- Engine ---------- */
function depthRT(size) {
  const dt = new THREE.DepthTexture(size, size); dt.type = THREE.UnsignedIntType; dt.format = THREE.DepthFormat;
  dt.minFilter = dt.magFilter = THREE.LinearFilter; dt.compareFunction = THREE.LessEqualCompare;
  return new THREE.WebGLRenderTarget(size, size, { depthTexture: dt, depthBuffer: true });
}
/* Time-of-day stops for Engine.setSky: sun direction and colour, sky and ground light, the ground seen in glass,
   tree brightness and how strongly lamps glow against the dark. */
const SKY = [
  { k: 0, dir: [-.5, .6, .6], sun: [1.8, 1.62, 1.36], sky: [.73, .76, .81], gnd: [.46, .42, .35], gr: [.4, .44, .34], tree: 1, glow: 1 },
  { k: .38, dir: [-.8, .3, .5], sun: [1.9, 1.36, .84], sky: [.66, .64, .7], gnd: [.4, .36, .31], gr: [.38, .36, .3], tree: .92, glow: 1.12 },
  { k: .62, dir: [-.86, .13, .42], sun: [.52, .31, .27], sky: [.3, .3, .4], gnd: [.13, .12, .12], gr: [.14, .14, .14], tree: .5, glow: 1.45 },
  { k: .86, dir: [.42, .72, .45], sun: [.21, .26, .41], sky: [.14, .17, .26], gnd: [.06, .06, .06], gr: [.07, .08, .07], tree: .36, glow: 1.65 },
  { k: 1, dir: [.42, .72, .45], sun: [.075, .095, .155], sky: [.055, .07, .11], gnd: [.05, .05, .05], gr: [.06, .07, .06], tree: .32, glow: 1.7 }
];
const PREMUL = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation };
const ADD = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, depthWrite: false };
const LAMP = [1, .831, .604], GLOW = [1, .78, .5];

export class Engine {
  constructor(canvas, o = {}, P) {
    this.cv = canvas; this.o = o; this.fixed = o.size || null; this.q = 1;
    const r = this.r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: !!o.keep, powerPreference: 'high-performance' });
    if (!r.capabilities.isWebGL2) throw new Error('webgl2 unavailable');
    r.setClearColor(0x000000, 0); r.sortObjects = false; r.setPixelRatio(1);
    const gl = r.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
    this.soft = /swiftshader|llvmpipe|software/i.test(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '');
    this.cam3 = new THREE.Camera();
    this.ext = o.ext || 30; this.center = o.center || [0, 0, 0]; this.sun = norm(o.sun || [-.5, .6, .6]);
    const aniso = Math.min(8, r.capabilities.getMaxAnisotropy());
    const mk = (g, q = {}) => {
      const t = new THREE.DataTexture(g.data, g.w, g.h, THREE.RGBAFormat, THREE.UnsignedByteType); t.flipY = false; t.generateMipmaps = true;
      t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = aniso;
      const w = k => k === 'mirror' ? THREE.MirroredRepeatWrapping : k === 'clamp' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      t.wrapS = w(q.wrap); t.wrapT = w(q.wrapT || q.wrap); t.needsUpdate = true; return t;
    };
    this.tx = { grass: mk(P.grass), wood: mk(P.wood), pano: mk(P.pano, { wrap: 'mirror', wrapT: 'clamp' }) };
    this.tx.sheet = mk(P.sheet, { wrap: 'clamp' });
    this.sprites = {}; for (const k in SPRITE) this.sprites[k] = Object.assign({}, P.sprites[k].box, SPRITE[k]);
    this.ao = o.ao != null ? o.ao : !this.soft; this.aoRT = null;
    this.occRT = depthRT(1024); this.shRT = depthRT(o.shadow || 2048); this.reflRT = null;
    const v = x => ({ value: x });
    this.U = {
      uVP: v(M4.ident()), uCam: v([0, 0, 0]), uSun: v(this.sun), uSunCol: v([1.75, 1.66, 1.5]), uSkyCol: v([.75, .79, .85]), uGndCol: v([.42, .42, .38]),
      uPage: v([.91, .9, .87]), uPage2: v([.91, .9, .87]), uGrade: v(0), uResY: v(1), uFog: v(o.fog || [40, 120, .0015]),
      uLVP: v(M4.ident()), uSVP: v(M4.ident()), uShadow: v(this.shRT.depthTexture), uOcc: v(this.occRT.depthTexture),
      uGrass: v(this.tx.grass), uWood: v(this.tx.wood), uClipY: v(-1e4), uExp: v(o.exp || 1.72),
      uShR: v(.035 / (2 * this.ext)), uOccR: v(Math.min(.9, this.ext * .035) / (2 * this.ext)),
      uSkyRef: v(P.skyRef), uGR: v([.4, .44, .34]), uPano: v(this.tx.pano), uRing: v([0, 0, 1, 0]),
      uRefl: v(null), uRes: v([1, 1]), uT: v(0), uRight: v([1, 0, 0]), uK: v(o.treeK || .005), uTreeGain: v(1),
      uAO: v(null), uAOOn: v(0), uCurve: v(o.curve != null ? o.curve : .18),
      uBack: v(0), uTwo: v(0), uEnv: v(1), uClay: v(0), uDraw: v(0), uDrawCol: v([.8, .79, .75]), uFlow: v(0), uCut: v([0, -9.75, 8.1, 0]), uCutZ: v([-4.6, 5.7, 3.02, .8]),
      uLP: v(new Float32Array(32)), uLC: v(new Float32Array(24)), uLB0: v(new Float32Array(24)), uLB1: v(new Float32Array(24)),
      /* the grade (tone in FS_MAIN): a warm white balance and a little more colour */
      uWB: v(o.wb || [1.045, 1, .93]), uSat: v(o.sat != null ? o.sat : 1.06)
    };
    this.night = false; this.time = 0; this.trees = []; this.water = null; this.glows = []; this.fog0 = this.U.uFog.value.slice();
    this.sMain = new THREE.Scene(); this.sRefl = new THREE.Scene(); this.sOcc = new THREE.Scene(); this.sShadow = new THREE.Scene();
    const grp = s => { const g = new THREE.Group(); s.add(g); return g; };
    this.g = { stars: grp(this.sMain), ring: grp(this.sMain), world: grp(this.sMain), water: grp(this.sMain), trees: grp(this.sMain), glow: grp(this.sMain), glass: grp(this.sMain),
      ringR: grp(this.sRefl), worldR: grp(this.sRefl), treesR: grp(this.sRefl), occ: grp(this.sOcc), worldD: grp(this.sShadow), treesD: grp(this.sShadow), poche: grp(this.sMain) };
    this.g.poche.visible = false;
    this.mPoche = this.pocheMat({ value: M4.ident() });
    this.mDepth = this.mat(VS_D, FS_D, { uVP: this.U.uVP, uM: v(M4.ident()), uCut: this.U.uCut, uCutZ: this.U.uCutZ }, this.depthOpts());
    this.sQuad = new THREE.Scene(); const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.quadMesh = new THREE.Mesh(tri); this.quadMesh.frustumCulled = false; this.sQuad.add(this.quadMesh);
    this.AOU = { uDepth: v(null), uAOT: v(null), uInvP: v(M4.ident()), uZ: v([0, 1]), uTexel: v([1, 1]), uRad: v(.6), uInt: v(.9), uPS: v(1) };
    this.mSAO = this.mat(VS_Q, FS_SAO, this.AOU, { depthTest: false, depthWrite: false }); this.mBlur = this.mat(VS_Q, FS_BLUR, this.AOU, { depthTest: false, depthWrite: false });
    this.PU = { uCol: v(null), uDepth: v(null), uZ: v([0, 1]), uTexel: v([1, 1]), uFocus: v(10), uAmt: v(0), uMax: v(10), uVig: v(0), uDraw: this.U.uDraw, uLine: this.U.uDrawCol, uLW: v(1), uMask: v(0),
      uBl1: v(null), uBl2: v(null), uBloom: v(0) };
    this.BU = { uCol: v(null), uDir: v([0, 0]), uTh: v(.66) };
    this.mBright = this.mat(VS_Q, FS_BRIGHT, this.BU, { depthTest: false, depthWrite: false, blending: THREE.NoBlending });
    this.mBBlur = this.mat(VS_Q, FS_BBLUR, this.BU, { depthTest: false, depthWrite: false, blending: THREE.NoBlending }); this.bl = null;
    this.mPost = this.mat(VS_Q, FS_POST, this.PU, { depthTest: false, depthWrite: false, blending: THREE.NoBlending }); this.postRT = null;
    this.shadowDirty = this.occDirty = true;
    this.resize();
  }
  mat(vs, fs, uniforms, opts) { return new THREE.RawShaderMaterial(Object.assign({ vertexShader: vs, fragmentShader: fs, uniforms, glslVersion: THREE.GLSL3, side: THREE.DoubleSide }, opts || {})); }
  pocheMat(uM) {
    const U = this.U;
    return this.mat(VS, FS_POCHE, { uVP: U.uVP, uM, uCam: U.uCam, uPage: U.uPage, uPage2: U.uPage2, uFog: U.uFog, uGrade: U.uGrade, uResY: U.uResY, uClipY: U.uClipY, uCut: U.uCut, uCutZ: U.uCutZ, uDraw: U.uDraw, uDrawCol: U.uDrawCol },
      { side: THREE.BackSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: -4 });
  }
  addPoche(bg, mat) { this.add(this.g.poche, bg, mat).renderOrder = 1; }
  depthOpts() { return { colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 3 }; }
  mainU(extra) { return Object.assign({}, this.U, { uM: { value: M4.ident() }, uEmit: { value: 0 }, uEmitCol: { value: LAMP } }, extra || {}); }
  add(parent, bg, mat) { const m = new THREE.Mesh(bg, mat); m.frustumCulled = false; m.matrixAutoUpdate = false; parent.add(m); return m; }
  addStatic(geo) {
    if (!geo.a.length) return; const bg = toBG(geo); if (!this.mMain) this.mMain = this.mat(VS, FS_MAIN, this.mainU());
    this.add(this.g.world, bg, this.mMain); this.add(this.g.worldR, bg, this.mMain); this.add(this.g.occ, bg, this.mDepth); this.add(this.g.worldD, bg, this.mDepth); this.addPoche(bg, this.mPoche);
  }
  addGlass(geo) { if (!geo.a.length) return; this.add(this.g.glass, toBG(geo), this.mat(VS, FS_GLASS, this.mainU(), Object.assign({ depthWrite: false }, PREMUL))); }
  addDyn(g, gg, extra) {
    const uM = { value: M4.ident() }, u = this.mainU(Object.assign({ uM }, extra || {}));
    if (g && g.a.length) { const bg = toBG(g), mm = this.mat(VS, FS_MAIN, u); this.add(this.g.world, bg, mm); this.add(this.g.worldR, bg, mm); this.add(this.g.worldD, bg, this.mat(VS_D, FS_D, { uVP: this.U.uVP, uM, uCut: this.U.uCut, uCutZ: this.U.uCutZ }, this.depthOpts())); this.addPoche(bg, this.pocheMat(uM)); }
    if (gg && gg.a.length) this.add(this.g.glass, toBG(gg), this.mat(VS, FS_GLASS, u, Object.assign({ depthWrite: false }, PREMUL)));
    const e = this; return { uM, set model(m) { uM.value = m; e.shadowDirty = true; } };
  }
  addGlow(geo, q) {
    const u = { uVP: this.U.uVP, uM: { value: M4.ident() }, uFog: this.U.uFog, uC: { value: q.c || [0, 0, 0] }, uS: { value: q.s || [0, 0, 0] }, uEmit: { value: 0 }, uEmitCol: { value: q.col || GLOW }, uGain: { value: q.gain || 1 },
      uFlow: { value: q.flow || 0 }, uRim: { value: q.rim || 0 }, uSide: { value: q.side ? [...q.side, 1] : [0, 0, 0, 0] }, uCam: this.U.uCam, uT: this.U.uT, uCut: this.U.uCut, uCutZ: this.U.uCutZ, uDraw: this.U.uDraw };
    this.add(this.g.glow, toBG(geo), this.mat(VS, FS_GLOW, u, ADD)); this.glows.push({ u, gain: q.gain || 1, live: q.live }); return u;
  }
  /* Gargoyle addition: a floor map (FS_GRID) on a quad, lit like the glows */
  addGrid(geo, q) {
    const u = { uVP: this.U.uVP, uM: { value: M4.ident() }, uEmit: { value: 0 }, uEmitCol: { value: q.col }, uGain: { value: q.gain || 1 },
      uFan: { value: q.fan }, uGrid: { value: [q.range, q.cell, 0, 0] }, uTgt: { value: [0, 0, 0, 0] }, uZone: { value: q.zone }, uCut: this.U.uCut, uCutZ: this.U.uCutZ, uDraw: this.U.uDraw };
    this.add(this.g.glow, toBG(geo), this.mat(VS, FS_GRID, u, ADD)); this.glows.push({ u, gain: q.gain || 1, live: q.live }); return u;
  }
  setWater(geo, y) {
    this.add(this.g.water, toBG(geo), this.mat(VS, FS_W, this.mainU()));
    /* its corners, for poolSeen */
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < geo.a.length; i += 10) { x0 = Math.min(x0, geo.a[i]); x1 = Math.max(x1, geo.a[i]); z0 = Math.min(z0, geo.a[i + 2]); z1 = Math.max(z1, geo.a[i + 2]); }
    this.water = { y, box: [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]] }; this.mkRefl();
  }
  /* Is any of the pool on screen? Its mirror pass draws the whole scene again, so it runs only when this says so. */
  poolSeen() {
    const b = this.water && this.water.box; if (!b || !this.vp) return !!this.water;
    let behind = 0, l = 0, r = 0, d = 0, u = 0;
    for (const q of b) { const c = M4.tp(this.vp, q); if (c[3] <= 0) { behind++; continue; } const x = c[0] / c[3], y = c[1] / c[3]; if (x < -1) l++; if (x > 1) r++; if (y < -1) d++; if (y > 1) u++; }
    if (behind === 4) return false; if (behind) return true;
    return !(l === 4 || r === 4 || d === 4 || u === 4);
  }
  addTree(t) { this.trees.push(t); this.treeDirty = true; }
  /* The planting as one mesh (see VS_B): built when the list of trees changes, drawn far to near by an index
     buffer rewritten whenever the camera moves (sortTrees). Trees that cast shadows share the same corners
     through a second, fixed index. */
  buildTrees() {
    this.treeDirty = false; const U = this.U, T = this.trees, n = T.length;
    for (const k of ['trees', 'treesR', 'treesD']) this.g[k].children.length = 0;
    if (this.treeGeo) { this.treeGeo.dispose(); this.treeGeoD.dispose(); this.treeGeo = this.treeGeoD = null; }
    if (!n) return;
    if (!this.mTree) {
      const base = { uVP: U.uVP, uRight: U.uRight, uCam: U.uCam, uPage: U.uPage, uPage2: U.uPage2, uGrade: U.uGrade, uResY: U.uResY, uClipY: U.uClipY, uK: U.uK, uEnv: U.uEnv, uCut: U.uCut, uCutZ: U.uCutZ, uTreeGain: U.uTreeGain, uWB: U.uWB, uTex: { value: this.tx.sheet } };
      this.mTree = this.mat(VS_B, FS_B, Object.assign({ uAlphaCut: { value: .3 }, uFadeOn: { value: 1 } }, base), PREMUL);
      this.mTreeD = this.mat(VS_B, FS_B, Object.assign({ uAlphaCut: { value: .5 }, uFadeOn: { value: 0 } }, base), this.depthOpts());
    }
    const Q = [-.5, 0, .5, 0, .5, 1, -.5, 1], pos = new Float32Array(n * 12), base = new Float32Array(n * 12), uv = new Float32Array(n * 16), st = new Float32Array(n * 16), cast = [];
    T.forEach((t, i) => { t.i = i; if (t.cast) cast.push(i);
      for (let j = 0; j < 4; j++) { const o = i * 4 + j; pos[o * 3] = Q[j * 2]; pos[o * 3 + 1] = Q[j * 2 + 1]; base.set([t.x, t.y, t.z], o * 3); uv.set(t.uv, o * 4); st.set([t.w, t.h, t.sat, t.indoor ? -t.gain : t.gain], o * 4); } });
    const A = (a, k) => new THREE.BufferAttribute(a, k), at = { position: A(pos, 3), aBase: A(base, 3), aUV: A(uv, 4), aST: A(st, 4), aFade: A(new Float32Array(n * 4).fill(1), 1) };
    at.aFade.setUsage(THREE.DynamicDrawUsage);
    const geo = ix => { const g = new THREE.BufferGeometry(); for (const k in at) g.setAttribute(k, at[k]); g.setIndex(ix); return g; };
    const quad = (a, o, i) => { const v = i * 4; a[o] = v; a[o + 1] = v + 1; a[o + 2] = v + 2; a[o + 3] = v; a[o + 4] = v + 2; a[o + 5] = v + 3; };
    const I = n * 4 > 65535 ? Uint32Array : Uint16Array, ix = new I(n * 6), ixD = new I(cast.length * 6);
    T.forEach((t, i) => quad(ix, i * 6, i)); cast.forEach((i, j) => quad(ixD, j * 6, i));
    this.treeGeo = geo(A(ix, 1)); this.treeGeo.index.setUsage(THREE.DynamicDrawUsage); this.treeGeoD = geo(A(ixD, 1));
    this.treeOrder = T.slice(); this.treeQuad = quad; this.treeEye = null;
    this.add(this.g.trees, this.treeGeo, this.mTree); this.add(this.g.treesR, this.treeGeo, this.mTree);
    if (cast.length) this.add(this.g.treesD, this.treeGeoD, this.mTreeD);
  }
  setRing(rad, y0, h, copies) {
    const a = [], uvs = [], n = 96;
    for (let i = 0; i < n; i++) {
      const t0 = i / n * 6.28318, t1 = (i + 1) / n * 6.28318, u0 = i / n * copies, u1 = (i + 1) / n * copies;
      const p = (t, y, u, vv) => { a.push(rad * Math.cos(t), y, rad * Math.sin(t)); uvs.push(u, vv); };
      p(t0, y0, u0, 1); p(t1, y0, u1, 1); p(t1, y0 + h, u1, 0); p(t0, y0, u0, 1); p(t1, y0 + h, u1, 0); p(t0, y0 + h, u0, 0);
    }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(a), 3)); bg.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2));
    const U = this.U, mm = this.mat(VS_R, FS_R, { uVP: U.uVP, uPano: U.uPano, uPage: U.uPage, uPage2: U.uPage2, uGrade: U.uGrade, uResY: U.uResY, uSkyRef: U.uSkyRef, uEnv: U.uEnv }, Object.assign({ depthTest: false, depthWrite: false }, PREMUL));
    this.add(this.g.ring, bg, mm); this.add(this.g.ringR, bg, mm); U.uRing.value = [rad, y0, h, copies];
  }
  /* Gargoyle addition: the night sky (VS_STAR). setStars(k): 0 none, 1 a clear night. */
  addStars(n = 1500) {
    const rnd = rng(77), p = [], c = [];
    for (let i = 0; i < n; i++) { const a = rnd() * 2 * PI, y = rnd(), r = Math.sqrt(1 - y * y), b = Math.pow(rnd(), 3.2);
      p.push(r * Math.cos(a), y, r * Math.sin(a)); c.push(.22 + .78 * b, rnd(), rnd()); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c), 3));
    this.starU = { uVP: this.U.uVP, uCam: this.U.uCam, uT: this.U.uT, uStar: { value: 0 }, uPx: { value: 1 } };
    const m = new THREE.Points(g, this.mat(VS_STAR, FS_STAR, this.starU, Object.assign({ depthTest: false }, ADD)));
    m.frustumCulled = false; m.matrixAutoUpdate = false; this.g.stars.add(m); this.g.stars.visible = false;
  }
  setStars(k) { if (!this.starU) return; this.starU.uStar.value = k; this.g.stars.visible = k > .004; }
  /* Gargoyle addition: bloom (FS_BRIGHT). From the finished picture in postRT to two soft copies of its lights, a
     quarter and an eighth of its size, which FS_POST adds back, k strong. */
  bloom(W, H, k) {
    const r = this.r, w1 = Math.max(2, W >> 2), h1 = Math.max(2, H >> 2), w2 = Math.max(2, W >> 3), h2 = Math.max(2, H >> 3);
    if (!this.bl || this.bl[0].width !== w1 || this.bl[0].height !== h1) {
      if (this.bl) this.bl.forEach(t => t.dispose());
      const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
      /* the last copy keeps its mipmaps: its smallest is the whole frame's light, which FS_POST reads to hold the glow back */
      const om = Object.assign({}, o, { minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true });
      this.bl = [new THREE.WebGLRenderTarget(w1, h1, o), new THREE.WebGLRenderTarget(w1, h1, o), new THREE.WebGLRenderTarget(w2, h2, o), new THREE.WebGLRenderTarget(w2, h2, om)];
    }
    const B = this.BU, [a, b, c, d] = this.bl;
    const pass = (mat, src, dst, dir) => { B.uCol.value = src.texture; B.uDir.value = dir; this.quadMesh.material = mat; r.setRenderTarget(dst); r.render(this.sQuad, this.cam3); };
    pass(this.mBright, this.postRT, a, [1 / W, 1 / H]);
    pass(this.mBBlur, a, b, [1 / w1, 0]); pass(this.mBBlur, b, a, [0, 1 / h1]);
    pass(this.mBBlur, a, c, [1 / w2, 0]); pass(this.mBBlur, c, d, [0, 1 / h2]);
    pass(this.mBBlur, d, c, [2 / w2, 0]); pass(this.mBBlur, c, d, [0, 2 / h2]);
    const P = this.PU; P.uBl1.value = a.texture; P.uBl2.value = d.texture; P.uBloom.value = k;
  }
  reset() {
    for (const k of ['world', 'water', 'trees', 'glow', 'glass', 'worldR', 'treesR', 'occ', 'worldD', 'treesD', 'poche']) {
      const g = this.g[k]; while (g.children.length) { const m = g.children.pop(); m.geometry.dispose(); if (m.material !== this.mDepth && m.material !== this.mMain && m.material !== this.mPoche && m.material !== this.mTree && m.material !== this.mTreeD) m.material.dispose(); }
    }
    this.treeGeo = this.treeGeoD = null; this.treeDirty = true;
    this.trees = []; this.glows = []; this.water = null; this.shadowDirty = this.occDirty = true;
  }
  setPage(top, bottom) { this.U.uPage.value = top; this.U.uPage2.value = bottom || top; this.U.uGrade.value = bottom ? 1 : 0; }
  setNight(on) {
    this.night = on; const U = this.U;
    U.uSunCol.value = on ? [.16, .19, .3] : [1.8, 1.62, 1.36]; U.uSkyCol.value = on ? [.12, .15, .23] : [.73, .76, .81]; U.uGndCol.value = on ? [.05, .05, .05] : [.46, .42, .35];
    U.uGR.value = on ? [.06, .07, .06] : [.4, .44, .34];
    U.uTreeGain.value = on ? .3 : 1;
    for (const g of this.glows) g.u.uGain.value = g.gain * (on ? 1.7 : 1);
  }
  /* Gargoyle addition: time of day as one number, 0 at noon to 1 at night, through golden hour and dusk. The sun
     sinks and warms, then the moon takes over from the other side; the shadow map follows whenever it moves. */
  setSky(k) {
    k = clamp(k, 0, 1); if (k === this.skyK) return; this.skyK = k;
    let i = 0; while (i < SKY.length - 2 && k > SKY[i + 1].k) i++;
    const a = SKY[i], b = SKY[i + 1], t = clamp((k - a.k) / (b.k - a.k), 0, 1), L = (x, y) => x.map((v, j) => v + (y[j] - v) * t);
    const U = this.U; U.uSunCol.value = L(a.sun, b.sun); U.uSkyCol.value = L(a.sky, b.sky); U.uGndCol.value = L(a.gnd, b.gnd); U.uGR.value = L(a.gr, b.gr);
    const tree = a.tree + (b.tree - a.tree) * t, glow = a.glow + (b.glow - a.glow) * t;
    this.sun = norm(L(a.dir, b.dir)); U.uSun.value = this.sun; this.night = k > .5;
    U.uTreeGain.value = tree;
    for (const g of this.glows) g.u.uGain.value = g.gain * glow;
    this.shadowDirty = true;
  }
  /* Gargoyle addition: the cutaway height (anything at or above 7.2 is off; rest, the plan height it opens to) and
     the environment dissolve. The height becomes the wipe's progress, 0 to 1. */
  setCut(y, rest = 3.02) {
    const k = Math.min(1, Math.max(0, (7.2 - y) / (7.2 - rest))), on = k > 0, U = this.U;
    if (k === U.uCut.value[0] && rest === U.uCutZ.value[2]) return;
    U.uCut.value = [k, -9.75, 8.1, on ? 1 : 0]; U.uCutZ.value = [-4.6, 5.7, rest, .8]; this.g.poche.visible = on; this.shadowDirty = this.occDirty = true;
  }
  setEnv(env, clay) {
    const U = this.U; if (env !== U.uEnv.value) { U.uEnv.value = env; this.shadowDirty = true; } U.uClay.value = clay || 0;
  }
  /* A lamp in slot i: position and reach, colour times intensity, and the room box it may light. */
  setLamp(i, p, c, b0, b1) {
    const U = this.U; U.uLP.value.set(p, i * 4); U.uLC.value.set(c, i * 3); U.uLB0.value.set(b0, i * 3); U.uLB1.value.set(b1, i * 3);
  }
  mkAO() {
    for (const k of ['aoD', 'ao1', 'ao2']) if (this[k]) this[k].dispose();
    if (!this.ao) return;
    const w = Math.max(2, this.cv.width >> 1), h = Math.max(2, this.cv.height >> 1);
    const dt = new THREE.DepthTexture(w, h); dt.type = THREE.UnsignedIntType; dt.format = THREE.DepthFormat; dt.minFilter = dt.magFilter = THREE.NearestFilter;
    this.aoD = new THREE.WebGLRenderTarget(w, h, { depthTexture: dt, depthBuffer: true });
    const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    this.ao1 = new THREE.WebGLRenderTarget(w, h, o); this.ao2 = new THREE.WebGLRenderTarget(w, h, o);
    this.AOU.uDepth.value = dt; this.AOU.uTexel.value = [1 / w, 1 / h]; this.U.uAO.value = this.ao2.texture;
  }
  /* Dynamic resolution. A slow frame interval alone says little: a browser paces frames itself in a background
     tab, in low-power mode or on a 30 Hz screen, and dropping pixels then only softens the picture. So the engine
     measures what a frame really costs: cost draws the last view a few times and waits for the graphics card to
     finish. That wait stalls the page for a moment, so it is only ever asked for while the picture is at rest
     (prime, settle); tune turns the answer into a resolution, 55% to 100%. */
  cost(n = 2) {
    if (!this.lastView) return 0;
    const gl = this.r.getContext(), px = this.px1 || (this.px1 = new Uint8Array(4));
    const done = () => { this.r.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
    this.render(this.lastView); done(); const t0 = performance.now();
    for (let i = 0; i < n; i++) this.render(this.lastView); done();
    return (performance.now() - t0) / n;
  }
  /* once, as the scene opens: fit the resolution to this machine before the picture is seen */
  /* Gargoyle addition: warming up. A program the picture has not needed yet (the close-up lens, the glow, the
     cut-away's ink) used to be compiled the moment a scroll first called for it, which froze that frame for up to a
     sixth of a second. warm compiles them all in the background right after the first frame; prime then draws one
     unseen frame through the lens and the glow, so their targets exist too, and measures what a frame costs. */
  warm() {
    if (this.warmed) return; this.warmed = true;
    const s = new THREE.Scene();
    for (const m of [this.mSAO, this.mBlur, this.mPost, this.mBright, this.mBBlur]) if (m) s.add(new THREE.Mesh(this.quadMesh.geometry, m));
    const ready = () => { this.primeReady = true; };
    try { Promise.all([this.sMain, this.sRefl, this.sOcc, this.sShadow, s].map(x => this.r.compileAsync(x, this.cam3))).then(ready, ready); } catch (e) { ready(); }
  }
  prime(now) {
    this.primeReady = false; this.primed = true; const v = this.lastView;
    if (v && !this.soft && this.ao && this.aoD) {
      /* the unseen frame: lens, glow, drawing, stars and the cut-away's ink all at once, then the real view again */
      const g = this.g, U = this.U, pv = g.poche.visible, sv = g.stars.visible, cut = U.uCut.value;
      g.poche.visible = g.stars.visible = true; U.uCut.value = [.5, cut[1], cut[2], 1];
      this.render(Object.assign({}, v, { dof: .4, bloom: .4, draw: .5 }));
      g.poche.visible = pv; g.stars.visible = sv; U.uCut.value = cut; this.render(v);
    }
    this.tAt = now; this.fn = 0; return this.tune();
  }
  /* How many pixels to draw. One frame is timed at rest (cost) and read as a fixed part plus a part that grows
     with the pixel count, which says what any resolution would cost. The target is the screen's own pace: a
     120 Hz screen is worth giving up to a fifth of the pixels for (under the multisampling that is hard to see,
     and twice the frames is not); past that, or on a 60 Hz screen, the picture stays as sharp as 60 a second
     allows. Nothing is ever measured while the picture moves: the wait would be a dropped frame. */
  tune() {
    if (this.fixed || this.soft || !this.lastView || this.covered) return false;
    const a = 2, c = this.cost(3), b = Math.max(.5, c - a) / (this.q * this.q), want = B => Math.sqrt(Math.max(.05, B - a) / b), rf = this.rf || 16.7;
    let q = want(13); if (rf < 14) { const qf = want(rf * .86); if (qf >= .8) q = qf; }
    q = clamp(q, .55, 1); if (q > .96) q = 1;
    /* pixels are given up readily and taken back reluctantly, so the picture does not change sharpness at every stop */
    if (q < this.q ? this.q - q < .05 : q - this.q < .12) return false;
    this.q = clamp(q, this.q * .75, this.q * 1.3); return this.resize();
  }
  /* every frame: the screen's pace (the quickest the frames have steadily come), and how much has moved since the
     last measure */
  pace(ms, moving) {
    if (ms > 120) return; this.pa = this.pa == null ? ms : this.pa * .85 + ms * .15; if (this.pn = (this.pn || 0) + 1, this.pn > 12) this.rf = Math.min(this.rf || 99, this.pa);
    if (moving) this.fn = (this.fn || 0) + 1;
  }
  /* a quiet frame after some movement: measure again, a few seconds apart at most */
  settle(now) {
    if (!(this.fn > 30) || now - (this.tAt || 0) < 3000) return false;
    this.fn = 0; this.tAt = now; return this.tune();
  }
  mkRefl() {
    const w = Math.max(2, this.cv.width >> 2), h = Math.max(2, this.cv.height >> 2);
    if (this.reflRT) this.reflRT.dispose();
    this.reflRT = new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true });
    this.U.uRefl.value = this.reflRT.texture;
  }
  resize() {
    let w, h;
    if (this.fixed) { w = this.fixed[0]; h = this.fixed[1]; }
    else { const cw = this.cv.clientWidth, ch = this.cv.clientHeight; let dpr = Math.min(window.devicePixelRatio || 1, this.soft ? 1 : 2);
      /* a pixel budget: past about 4.4 million, more pixels cannot be seen under the multisampling, only paid for */
      dpr = Math.min(dpr, Math.sqrt(4.4e6 / Math.max(1, cw * ch))) * this.q;
      w = Math.max(2, Math.round(cw * dpr)); h = Math.max(2, Math.round(ch * dpr)); }
    if (w !== this.cv.width || h !== this.cv.height || (this.ao && !this.aoD)) { this.r.setSize(w, h, false); if (this.water) this.mkRefl(); this.mkAO(); return true; }
    return false;
  }
  render(cam) { this.lastView = cam;
    const r = this.r, U = this.U, W = this.cv.width, H = this.cv.height, e = this.ext, c = this.center, s = this.sun;
    /* Gargoyle addition: the drawing (cam.draw, 0 to 1), and fog kept as it was before a camera backs far away (fogK) */
    U.uDraw.value = cam.draw || 0; U.uFog.value = [this.fog0[0], this.fog0[1], this.fog0[2] * (cam.fogK != null ? cam.fogK : 1)];
    U.uLVP.value = M4.mul(M4.ortho(-e, e, -e, e, 20, 170), M4.look([c[0] + s[0] * 90, c[1] + s[1] * 90, c[2] + s[2] * 90], c, [0, 1, 0]));
    U.uSVP.value = M4.mul(M4.ortho(-e, e, -e, e, 1, 80), M4.look([c[0], 70, c[2]], [c[0], 0, c[2]], [0, 0, -1]));
    if (this.occDirty) { U.uVP.value = U.uSVP.value; r.setRenderTarget(this.occRT); r.render(this.sOcc, this.cam3); this.occDirty = false; }
    if (this.shadowDirty) {
      const l = Math.hypot(s[0], s[2]) || 1; U.uVP.value = U.uLVP.value; U.uRight.value = [s[2] / l, 0, -s[0] / l]; U.uCam.value = [0, 0, 0]; U.uClipY.value = -1e4;
      r.setRenderTarget(this.shRT); r.render(this.sShadow, this.cam3); this.shadowDirty = false;
    }
    const { view, proj } = this.look(cam);
    const fx = cam.tgt[0] - cam.eye[0], fz = cam.tgt[2] - cam.eye[2], fl = Math.hypot(fx, fz) || 1, fwd = [fx / fl, fz / fl], camR = fl;
    const rl = Math.hypot(view[0], view[8]) || 1; U.uRight.value = [view[0] / rl, 0, view[8] / rl];
    if (this.treeDirty) this.buildTrees();
    const te = this.treeEye;
    if (this.treeGeo && !(te && te[0] === cam.eye[0] && te[1] === cam.eye[2] && te[2] === cam.tgt[0] && te[3] === cam.tgt[2])) {
      this.treeEye = [cam.eye[0], cam.eye[2], cam.tgt[0], cam.tgt[2]];
      const fa = this.treeGeo.attributes.aFade, F = fa.array, ix = this.treeGeo.index, order = this.treeOrder; let n = 0;
      for (const t of this.trees) {
        let f = 1;
        if (t.h > 2.5) { const vx = t.x - cam.eye[0], vz = t.z - cam.eye[2], al = vx * fwd[0] + vz * fwd[1];
          if (al > 0 && al < camR * .9) { const d = Math.hypot(vx, vz) || 1, lat = Math.abs(vx * fwd[1] - vz * fwd[0]); f = 1 - ss(.9, .7, al / camR) * (1 - ss(.22, .36, (lat - t.w * .45) / d)) * ss(2.5, 5, t.h); } }
        t.f = f; t.d2 = (t.x - cam.eye[0]) ** 2 + (t.z - cam.eye[2]) ** 2; const o = t.i * 4; F[o] = F[o + 1] = F[o + 2] = F[o + 3] = f;
      }
      /* far to near; the list is left in order between frames, so the sort has little to do */
      order.sort((a, b) => b.d2 - a.d2);
      for (const t of order) if (t.f >= .02) this.treeQuad(ix.array, n++ * 6, t.i);
      this.treeGeo.setDrawRange(0, n * 6); fa.needsUpdate = true; ix.needsUpdate = true;
    }
    if (this.ao && this.aoD) {
      U.uVP.value = this.vp; this.g.treesD.visible = false; r.setRenderTarget(this.aoD); r.clear(); r.render(this.sShadow, this.cam3); this.g.treesD.visible = true;
      const A = this.AOU; A.uInvP.value = M4.inv(proj); A.uZ.value = [proj[10], proj[14]]; A.uPS.value = this.aoD.height / (2 * Math.tan(cam.fov / 2));
      this.quadMesh.material = this.mSAO; r.setRenderTarget(this.ao1); r.render(this.sQuad, this.cam3);
      A.uAOT.value = this.ao1.texture; this.quadMesh.material = this.mBlur; r.setRenderTarget(this.ao2); r.render(this.sQuad, this.cam3);
    }
    U.uAOOn.value = 0;
    this.poolOn = !!(this.water && this.reflRT) && this.poolSeen();
    if (this.poolOn) {
      const wy = this.water.y, mir = M4.mul(M4.trans(0, wy, 0), M4.mul(M4.scale(1, -1, 1), M4.trans(0, -wy, 0)));
      U.uVP.value = M4.mul(proj, M4.mul(view, mir)); U.uCam.value = [cam.eye[0], 2 * wy - cam.eye[1], cam.eye[2]]; U.uClipY.value = wy + .01; U.uResY.value = this.reflRT.height;
      r.setRenderTarget(this.reflRT); r.render(this.sRefl, this.cam3);
    }
    U.uVP.value = this.vp; U.uCam.value = cam.eye; U.uClipY.value = -1e4; U.uRes.value = [W, H]; U.uResY.value = H; U.uT.value = this.time; U.uAOOn.value = this.ao && this.aoD ? 1 : 0;
    if (this.starU) this.starU.uPx.value = Math.max(1, W / Math.max(1, this.cv.clientWidth));
    const post = this.ao && this.aoD, dof = post && ((cam.dof || 0) > .002 || (cam.draw || 0) > .002), glow = post ? (cam.bloom || 0) : 0;
    /* Gargoyle addition: depth first. Every surface is lit by a long program, and a room seen through its own
       walls and furniture used to run it three or four times for each pixel shown. The buildings are now drawn once
       as depth alone (the cheap pass the shadows use, set a hair back), so the lit pass that follows is run only
       for what is in front. Up close this halves the work of a frame. */
    const lit = rt => {
      r.setRenderTarget(rt);
      if (this.pre !== false) { this.g.treesD.visible = false; r.render(this.sShadow, this.cam3); this.g.treesD.visible = true; r.autoClear = false; r.render(this.sMain, this.cam3); r.autoClear = true; }
      else r.render(this.sMain, this.cam3);
    };
    if (!dof && glow < .01) { lit(null); return; }
    if (!this.postRT || this.postRT.width !== W || this.postRT.height !== H) {
      if (this.postRT) this.postRT.dispose();
      this.postRT = new THREE.WebGLRenderTarget(W, H, { samples: Math.min(4, r.capabilities.maxSamples || 0), minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    }
    lit(this.postRT);
    const P = this.PU; P.uCol.value = this.postRT.texture; P.uDepth.value = this.aoD.depthTexture; P.uZ.value = this.AOU.uZ.value; P.uTexel.value = [1 / W, 1 / H];
    P.uBloom.value = 0; if (glow >= .01) this.bloom(W, H, glow);
    P.uFocus.value = cam.focus || 10; P.uAmt.value = Math.min(1, cam.dof || 0); P.uMax.value = H * .011; P.uVig.value = .2 * Math.min(1, cam.dof || 0); P.uLW.value = Math.max(1.5, 1.25 * W / Math.max(1, this.cv.clientWidth)); P.uMask.value = cam.mask || 0;
    this.quadMesh.material = this.mPost; r.setRenderTarget(null); r.render(this.sQuad, this.cam3);
  }
  /* Gargoyle addition: where the camera looks, for project, without drawing (the live house draws the frame) */
  look(cam) { const W = this.cv.width, H = this.cv.height;
    const view = M4.look(cam.eye, cam.tgt, [0, 1, 0]); let proj = M4.persp(cam.fov, W / H, cam.near || .4, Math.max(700, cam.far || 0));
    const sh = M4.ident(); sh[12] = cam.sx || 0; sh[13] = cam.sy || 0; proj = M4.mul(sh, proj);
    this.vp = M4.mul(proj, view); this.eye = cam.eye; this.W = this.cv.clientWidth || W; this.H = this.cv.clientHeight || H;
    return { view, proj }; }
  project(p) { const c = M4.tp(this.vp, p); if (c[3] <= 0) return null; return { x: (c[0] / c[3] * .5 + .5) * this.W, y: (1 - (c[1] / c[3] * .5 + .5)) * this.H }; }
  dispose() { this.reset(); this.r.dispose(); }
}

/* ---------- Model helpers, as in the reference ---------- */
function wall(g, o) {
  g.m = M4.mul(M4.trans(o.x, o.y, o.z), M4.rotY(o.yaw || 0));
  const ops = (o.open || []).slice().sort((a, b) => a.u0 - b.u0); let u = 0;
  for (const p of ops) {
    if (p.u0 > u + 1e-4) g.box(u, 0, -o.t, p.u0, o.h, 0, o.col, o.mat);
    if (p.v0 > 1e-4) g.box(p.u0, 0, -o.t, p.u1, p.v0, 0, o.col, o.mat);
    if (p.v1 < o.h - 1e-4) g.box(p.u0, p.v1, -o.t, p.u1, o.h, 0, o.col, o.mat);
    u = p.u1;
  }
  if (u < o.len - 1e-4) g.box(u, 0, -o.t, o.len, o.h, 0, o.col, o.mat);
  g.m = null;
}
function addOpening(E, sg, sgl, d) {
  const fw = .055, fd = .12, sb = d.sb == null ? .16 : d.sb, w = d.w, h = d.h, fc = d.frame;
  let base = M4.mul(M4.trans(d.x, d.y, d.z), M4.rotY(d.yaw || 0));
  let jl = d.jl !== false, jr = d.jr !== false;
  if (d.hand === -1) { base = M4.mul(base, M4.mul(M4.trans(w, 0, 0), M4.scale(-1, 1, 1))); const t = jl; jl = jr; jr = t; }
  const z0 = -sb - fd / 2, z1 = -sb + fd / 2;
  sg.m = base; sgl.m = base;
  if (jl) sg.box(0, 0, z0, fw, h, z1, fc, 3);
  if (jr) sg.box(w - fw, 0, z0, w, h, z1, fc, 3);
  sg.box(0, h - fw, z0, w, h, z1, fc, 3);
  sg.box(0, 0, z0, w, .025, z1, fc, 3);
  const xi0 = jl ? fw : 0, xi1 = jr ? w - fw : w, iw = xi1 - xi0, y0 = .025, ih = h - fw - y0, parts = [];
  const leaf = (g, gg, x, y, z, lw, lh) => { const s = .05, dd = .028;
    g.box(x, y, z - dd, x + s, y + lh, z + dd, fc, 3); g.box(x + lw - s, y, z - dd, x + lw, y + lh, z + dd, fc, 3);
    g.box(x + s, y, z - dd, x + lw - s, y + s, z + dd, fc, 3); g.box(x + s, y + lh - s, z - dd, x + lw - s, y + lh, z + dd, fc, 3);
    gg.quad([[x + s, y + s, z], [x + lw - s, y + s, z], [x + lw - s, y + lh - s, z], [x + s, y + lh - s, z]], [0, 0, 1], d.glass, d.ga); };
  const dyn = (lw, lh, x) => { const g = new Geo(), gg = new Geo(); leaf(g, gg, x, 0, 0, lw, lh); return E.addDyn(g, gg); };
  const push = (m, f) => parts.push({ m, f });
  switch (d.type) {
    case 'slide': { const pw = iw / 2 + .03; leaf(sg, sgl, xi0, y0, -sb + .03, pw, ih);
      const m = dyn(pw, ih, 0), xb = xi1 - pw, tr = pw - .1; push(m, t => M4.trans(xb - tr * t, y0, -sb - .03)); break; }
    case 'pivot': { const lw = iw - .012, lh = ih - .008, po = lw * .2, g = new Geo();
      g.box(-po, 0, -.036, lw - po, lh, .036, [1, 1, 1], 8);
      const hx = lw - po - .2; g.box(hx, lh * .34, .036, hx + .03, lh * .34 + .95, .09, fc, 3); g.box(hx, lh * .34, -.09, hx + .03, lh * .34 + .95, -.036, fc, 3);
      /* fit (Gargoyle addition): hardware on the leaf, drawn into it, and any lit parts that swing with it */
      const f = t => M4.mul(M4.trans(xi0 + .006 + po, y0, -sb), M4.rotY(t * 1.42)), more = d.fit ? d.fit(g, { lw, lh, po, hx }) : null, leaf = E.addDyn(g, null);
      push(leaf, f); if (more) more(m => push(m, f), leaf); break; }
    case 'fold': { const n = d.n || 4, pw = iw / n;
      for (let k = 0; k < n; k++) { const m = dyn(pw - .006, ih, .003);
        push(m, t => { const th = t * 1.4, c = Math.cos(th), s = Math.sin(th); return M4.mul(M4.trans(xi0 + pw * c * k, y0, -sb + (k % 2 ? pw * s : 0)), M4.rotY(k % 2 ? th : -th)); }); }
      break; }
    case 'tilt': { const n = d.n || 1, cw = iw / n;
      for (let i = 0; i < n; i++) {
        if (i > 0) sg.box(xi0 + cw * i - .022, y0, z0, xi0 + cw * i + .022, h - fw, z1, fc, 3);
        const sx = xi0 + cw * i + (i > 0 ? .022 : 0), sw = cw - (i > 0 ? .022 : 0) - (i < n - 1 ? .022 : 0), mode = d.modes ? d.modes[i] : (d.mode || 'turn');
        if (mode === 'turnR') push(dyn(sw, ih, -sw), t => M4.mul(M4.trans(sx + sw, y0, -sb), M4.rotY(-t * 1.15)));
        else if (mode === 'tilt') push(dyn(sw, ih, 0), t => M4.mul(M4.trans(sx, y0, -sb), M4.rotX(-t * .21)));
        else push(dyn(sw, ih, 0), t => M4.mul(M4.trans(sx, y0, -sb), M4.rotY(t * 1.15)));
      } break; }
    default: sgl.quad([[xi0, y0, -sb], [xi1, y0, -sb], [xi1, h - fw, -sb], [xi0, h - fw, -sb]], [0, 0, 1], d.glass, d.ga);
  }
  sg.m = null; sgl.m = null;
  const inst = { parts, t: -1, set(t) { if (t === this.t) return; this.t = t; for (const p of parts) p.m.model = M4.mul(base, p.f(t)); } };
  inst.set(0); return inst;
}
function planter(E, k, x, z, h, flip, o) {
  const s = E.sprites[k];
  E.addTree({ s, x, y: (o && o.y) || 0, z, h, w: h * s.asp, uv: flip ? [s.uv[2], s.uv[1], s.uv[0], s.uv[3]] : s.uv, sat: s.sat, gain: (o && o.gain) || s.gain, cast: !(o && o.cast === false), indoor: !!(o && o.indoor) });
}
function farForest(E, rnd, n) {
  for (let i = 0; i < (n || 70); i++) { const a = rnd() * 6.283, r = 58 + rnd() * 74, k = rnd();
    planter(E, k < .72 ? 'spruce' : k < .88 ? 'birch' : 'broad', r * Math.sin(a), r * Math.cos(a), k < .72 ? 15 + rnd() * 10 : 10 + rnd() * 5, rnd() > .5, { cast: false }); }
}
function lawn(g) { g.quad([[-300, 0, 300], [300, 0, 300], [300, 0, -300], [-300, 0, -300]], [0, 1, 0], [1, 1, 1], 4); }

/* Gargoyle additions to the reference villa: the finishing a built house has. Aluminium copings and sills, a
   downpipe, gravel margins, the balustrade's shoe rail, linen curtains drawn to the sides, terrace furniture and
   a painting inside. Material ids: 3 metal, 5 gravel, 8 oak, 11 linen, 12 plain paint, 13 woven cloth, 14 honed stone. */
function villaDetail(E, g) {
  const AL = hex('#46484A'), GRV = hex('#D4D0C7'), LIN = hex('#EEEBE4'), CUSH = hex('#DED9CE'), CON = hex('#C2C0B9'), OAK = [1, 1, 1], DK = hex('#3A3936');
  const box = (a, b, c, d, e, f, col, m) => g.box(a, b, c, d, e, f, col, m);
  const tilt = (x, y, z, a, f) => { g.m = M4.mul(M4.trans(x, y, z), M4.rotX(a)); f(); g.m = null; };
  /* copings: a 45 mm cap with a 30 mm drip past the face */
  { const y = 6.6, d = .36, x0 = -9.6, x1 = 2.4, z0 = -3.6, z1 = 5.6;
    box(x0 - .03, y, z0 - .03, x1 + .03, y + .045, z0 + d, AL, 3); box(x0 - .03, y, z1 - d, x1 + .03, y + .045, z1 + .03, AL, 3);
    box(x0 - .03, y, z0 + d, x0 + d, y + .045, z1 - d, AL, 3); box(x1 - d, y, z0 + d, x1 + .03, y + .045, z1 - d, AL, 3); }
  box(-8.03, 3.35, -4.53, 2.4, 3.395, -4.2, AL, 3); box(-8.03, 3.35, -4.2, -7.7, 3.395, -3.6, AL, 3);
  /* the terrace balustrade stands in an aluminium shoe */
  box(2.4, 3.6, 4.4, 8.02, 3.69, 4.52, AL, 3); box(7.9, 3.6, -4.52, 8.02, 3.69, 4.4, AL, 3); box(2.4, 3.6, -4.52, 7.9, 3.69, -4.4, AL, 3);
  /* sills under every window that does not reach the floor */
  box(-8.04, 4.565, 5.6, -1.96, 4.6, 5.67, AL, 3); box(-6.64, 4.565, -3.67, -.56, 4.6, -3.6, AL, 3);
  box(8, 1.665, -2.74, 8.07, 1.7, 1.34, AL, 3); box(-9.67, 4.015, 1.76, -9.6, 4.05, 4.44, AL, 3); box(-8.07, 1.115, -3.04, -8, 1.15, -.96, AL, 3);
  /* downpipe and hopper on the right flank */
  box(8.01, .15, -4.42, 8.09, 3.34, -4.34, AL, 3); box(7.99, 3.3, -4.45, 8.13, 3.46, -4.31, AL, 3);
  /* a gravel margin where the house meets the lawn */
  box(-8.45, 0, -4.95, 8.45, .025, -4.5, GRV, 5); box(8, 0, -4.5, 8.45, .025, 6.3, GRV, 5); box(-8.45, 0, -4.5, -8, .025, .8, GRV, 5);
  /* linen curtains drawn to the sides of the big openings */
  const curtain = (x0, z0, x1, z1, y0, y1) => box(x0, y0, z0, x1, y1, z1, LIN, 11);
  curtain(-3.12, 4.06, -2.42, 4.12, .17, 2.95); curtain(1.42, 4.06, 2.12, 4.12, .17, 2.95);
  curtain(-5.3, 4.06, -4.72, 4.12, .17, 2.95); curtain(-7.62, 1.55, -7.56, 2.1, .17, 2.95);
  curtain(1.94, .45, 2.0, 1.0, 3.67, 6.05); curtain(1.94, 3.4, 2.0, 3.95, 3.67, 6.05);
  /* a painting on the living-room wall */
  box(-7.68, 1.2, -.75, -7.645, 2.25, .95, DK, 3); box(-7.646, 1.24, -.71, -7.636, 2.21, .91, hex('#EDE9E0'), 12);
  box(-7.637, 1.52, -.52, -7.632, 2.02, .22, hex('#C39A5E'), 12); box(-7.637, 1.36, .34, -7.632, 1.78, .72, hex('#3C3B38'), 12);
  /* ground terrace: a dining table for six */
  { const y = .13, x0 = -6.5, x1 = -4.3, z0 = 6.3, z1 = 7.2;
    box(x0, y + .71, z0, x1, y + .75, z1, OAK, 8);
    for (const x of [x0 + .08, x1 - .13]) for (const z of [z0 + .08, z1 - .13]) box(x, y, z, x + .05, y + .71, z + .05, AL, 3);
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const cx = x0 + .37 + i * .73, cz = s < 0 ? z0 - .32 : z1 + .32, bz = s < 0 ? cz - .22 : cz + .19;
      box(cx - .21, y + .42, cz - .21, cx + .21, y + .46, cz + .21, CUSH, 11);
      for (const dx of [-.19, .16]) for (const dz of [-.19, .16]) box(cx + dx, y, cz + dz, cx + dx + .03, y + .42, cz + dz + .03, AL, 3);
      box(cx - .21, y + .46, bz, cx + .21, y + .86, bz + .03, AL, 3); } }
  /* two teak loungers facing the pool */
  for (const x of [-11.05, -10.05]) { const z0 = 5.7, z1 = 7.75, y = .13;
    box(x, y, z0, x + .7, y + .3, z1, OAK, 8); box(x + .03, y + .3, z0 + .5, x + .67, y + .38, z1 - .03, CUSH, 11);
    tilt(x + .35, y + .3, z0 + .52, -40 * RAD, () => box(-.32, 0, -.06, .32, .78, .02, CUSH, 11)); }
  /* roof terrace: two lounge chairs, a low table and a planter */
  for (const x of [4.3, 5.75]) { const y = 3.62, z0 = 2.3, z1 = 3.1;
    box(x, y, z0, x + .8, y + .34, z1, OAK, 8); box(x + .05, y + .34, z0 + .14, x + .75, y + .44, z1 - .04, CUSH, 11);
    tilt(x + .4, y + .36, z0 + .1, -16 * RAD, () => box(-.35, 0, -.07, .35, .5, .05, CUSH, 11)); }
  box(5.2, 3.62, 3.45, 5.75, 3.98, 3.95, OAK, 8);
  box(6.55, 3.62, 3.72, 7.82, 4.12, 4.32, CON, 2);
  planter(E, 'bush', 7.18, 4.02, .7, false, { y: 4.08, cast: false });
}


/* Gargoyle addition: the rooms as lived in. The reference villa stood nearly empty (a sofa of two blocks, cubes for
   chairs); this furnishes it the way its architecture asks: low, pale, oak and stone, a few warm accents. Every
   piece is boxes and tubes in the one static mesh, so the rooms cost a few thousand triangles and no draw calls.
   What the story relies on keeps its place: the sofa, the ottoman's corner and the coffee table (the presence
   sensor's walk passes between them), the clear floor the camera walks (the hall to the dining side, the landing
   to the terrace door), and the headboard with the bedside switch on it, clear of the pillows. */
function furnish(E, g) {
  const OAK = [1, 1, 1], WAL = [.66, .54, .45], INK = hex('#2A2B29'), CHAR = hex('#3A3936'), GLASSK = hex('#1C1D1E');
  const BOU = hex('#DDD7CA'), BOU2 = hex('#E6E1D6'), SAGE = hex('#8F9C8B'), RUST = hex('#B9714C'), COG = hex('#AF7347'), OAT = hex('#CFC7B6');
  const RUG = hex('#DAD5CA'), RUG2 = hex('#C8C1B2'), STONE = hex('#DDD8CE'), CER = hex('#CDBFA9'), WHITE = hex('#F3F1EB'), DUV = hex('#E5DFD2'), BRASS = hex('#B8935A'), SHADE = hex('#F1EBDD'), WARM = [1, .93, .78];
  const BOOKS = [hex('#C7BBA4'), SAGE, RUST, CHAR, hex('#E8E4DA'), hex('#6F7D8C'), hex('#A58E6F')];
  const B = (a, b, c, d, e, f, col, m) => g.box(a, b, c, d, e, f, col, m);
  const C = (x, y, z, r, h, col, m, n = 14) => cyl(g, [x, y, z], AY, r, h, col, m, n);
  const at = (x, y, z, yaw, f) => { g.m = M4.mul(M4.trans(x, y, z), M4.rotY(yaw || 0)); f(); g.m = null; };
  const legs = (x0, z0, x1, z1, y0, y1, t, col, m) => { for (const x of [x0, x1 - t]) for (const z of [z0, z1 - t]) B(x, y0, z, x + t, y1, z + t, col, m); };
  const rug = (x0, z0, x1, z1, y) => { B(x0, y, z0, x1, y + .008, z1, RUG2, 13); B(x0 + .14, y, z0 + .14, x1 - .14, y + .013, z1 - .14, RUG, 13); };
  /* a row of books standing on y, spines to +z, from x0 */
  const books = (x0, y, z, n, seed, dir = 1) => { const r = rng(seed); let x = x0; for (let i = 0; i < n; i++) { const w = .025 + r() * .03, h = .19 + r() * .09; B(Math.min(x, x + w * dir), y, z - .17, Math.max(x, x + w * dir), y + h, z, BOOKS[Math.floor(r() * BOOKS.length)], 12); x += (w + .002) * dir; } };
  /* a dining chair at the origin, facing +z: oak legs, a cloth seat and a low curved-looking back in two leaves */
  const chair = (x, y, z, yaw, cloth) => at(x, y, z, yaw, () => {
    legs(-.2, -.19, .2, .19, 0, .43, .03, OAK, 8); B(-.22, .43, -.21, .22, .475, .21, cloth, 13);
    B(-.22, .475, -.21, -.19, .84, -.18, OAK, 8); B(.19, .475, -.21, .22, .84, -.18, OAK, 8); B(-.19, .6, -.205, .19, .84, -.175, cloth, 13); });
  /* a lounge chair at the origin, facing +z: a deep seat, a raked-looking back and low arms on four short legs */
  const lounge = (x, y, z, yaw, col, m) => at(x, y, z, yaw, () => {
    legs(-.36, -.36, .36, .36, 0, .14, .035, WAL, 8); B(-.4, .14, -.4, .4, .3, .4, col, m); B(-.33, .3, -.28, .33, .42, .38, col, m);
    B(-.4, .3, -.4, .4, .8, -.26, col, m); B(-.4, .3, -.26, -.31, .56, .4, col, m); B(.31, .3, -.26, .4, .56, .4, col, m); });
  /* a floor lamp: a disc, a stem and a drum shade */
  const floorLamp = (x, y, z) => { C(x, y, z, .14, .018, INK, 3); C(x, y + .018, z, .011, 1.36, INK, 3, 8); C(x, y + 1.3, z, .17, .27, SHADE, 12, 18); };
  /* a pot for a plant (the plant itself is a sprite, planted by the caller) */
  const pot = (x, y, z, r, h) => { C(x, y, z, r, h, CER, 14, 16); C(x, y + h - .012, z, r - .025, .014, hex('#4A4338'), 12, 16); };
  const y0 = .165, y2 = 3.665;

  /* ----- living room: the sofa faces the garden across a stone table; a leather chair, a lamp, a tree in the corner */
  rug(-7.25, -1.25, -3.15, 2.45, y0);
  legs(-6.84, -.84, -4.16, .14, y0, y0 + .09, .05, INK, 3);
  B(-6.9, y0 + .09, -.9, -4.1, .42, .2, BOU, 13); B(-6.9, .42, -.9, -4.1, .8, -.68, BOU, 13);
  B(-6.9, .42, -.68, -6.72, .68, .2, BOU, 13); B(-4.28, .42, -.68, -4.1, .68, .2, BOU, 13);
  for (let i = 0; i < 3; i++) { const x = -6.71 + i * .81; B(x, .42, -.66, x + .79, .575, .21, BOU2, 13); B(x + .01, .575, -.68, x + .78, .9, -.5, BOU2, 13); }
  at(-6.42, .575, -.34, .32, () => B(-.2, 0, -.055, .2, .36, .055, SAGE, 13)); at(-4.58, .575, -.32, -.38, () => B(-.19, 0, -.05, .19, .34, .05, RUST, 13));
  B(-4.3, .68, -.55, -4.08, .695, .1, OAT, 13); B(-4.105, .4, -.55, -4.09, .69, .1, OAT, 13);
  /* the coffee table: honed stone on two walnut blocks, a tray, a vase and two books */
  B(-6.16, .41, .86, -4.84, .46, 1.64, STONE, 14); B(-5.98, y0, 1.0, -5.76, .41, 1.5, WAL, 8); B(-5.24, y0, 1.0, -5.02, .41, 1.5, WAL, 8);
  B(-5.72, .46, 1.02, -5.28, .472, 1.34, CHAR, 12); C(-5.6, .472, 1.14, .055, .17, CER, 14); C(-5.4, .472, 1.24, .035, .05, BRASS, 3, 10);
  at(-5.02, .46, 1.36, .22, () => { B(-.14, 0, -.1, .14, .03, .1, BOOKS[0], 12); B(-.12, .03, -.09, .12, .055, .09, BOOKS[5], 12); });
  lounge(-3.0, y0, .9, -PI / 2, COG, 12);
  floorLamp(-3.72, y0, -.72);
  /* a side table by the sofa's far arm, under the painting */
  C(-7.3, y0, -.55, .15, .015, INK, 3); C(-7.3, y0 + .015, -.55, .013, .43, INK, 3, 8); C(-7.3, .61, -.55, .21, .028, STONE, 14, 18); C(-7.3, .638, -.55, .06, .2, CER, 14);
  /* a fig tree in the glass corner, seen from the garden */
  pot(-7.15, y0, 3.5, .22, .4); planter(E, 'broad', -7.15, 3.5, 1.95, false, { y: y0 + .34, cast: false, indoor: true });

  /* ----- dining: an oak table on two slab legs, six chairs, a linear pendant on two wires */
  B(-.95, .885, .55, 1.95, .93, 1.65, OAK, 8); B(-.62, y0, .74, -.54, .885, 1.46, OAK, 8); B(1.54, y0, .74, 1.62, .885, 1.46, OAK, 8);
  for (let i = 0; i < 3; i++) { const x = -.42 + i * .92; chair(x, y0, .3, 0, OAT); chair(x, y0, 1.9, PI, OAT); }
  B(-.7, 2.085, 1.06, 1.7, 2.12, 1.14, INK, 3); B(-.68, 2.075, 1.07, 1.68, 2.086, 1.13, WARM, 7);
  for (const x of [-.4, 1.4]) B(x - .004, 2.12, 1.096, x + .004, 3.05, 1.104, INK, 3);
  C(.5, .93, 1.1, .17, .05, STONE, 14, 18); C(1.2, .93, 1.02, .05, .24, CHAR, 12);

  /* ----- kitchen: a stone-topped island with a sink and a hob, three stools, three pendants; the oak wall behind
     reads as tall units with an oven */
  B(-.3, y0, -1.52, 2.3, .26, -.88, CHAR, 12); B(-.36, .26, -1.57, 2.36, 1.01, -.83, hex('#E9E6DF'), 12);
  B(-.44, 1.01, -1.64, 2.44, 1.05, -.76, STONE, 14);
  B(.18, 1.05, -1.44, .76, 1.053, -1.0, hex('#4F5254'), 3); C(.47, 1.05, -1.52, .012, .27, BRASS, 3, 8); B(.461, 1.31, -1.52, .479, 1.326, -1.3, BRASS, 3);
  B(1.28, 1.05, -1.46, 1.96, 1.054, -.96, GLASSK, 3);
  for (const x of [.1, 1.0, 1.9]) { C(x, y0, -.56, .15, .016, INK, 3); C(x, y0 + .016, -.56, .014, .5, INK, 3, 8); C(x, .68, -.56, .17, .05, COG, 12, 18);
    C(x, 2.2, -1.2, .09, .17, INK, 3); C(x, 2.19, -1.2, .075, .012, WARM, 7); B(x - .003, 2.37, -1.203, x + .003, 3.05, -1.197, INK, 3); }
  for (const x of [.3, 1.2, 2.1]) B(x - .003, .22, -2.2, x + .003, 3.03, -2.197, CHAR, 12);
  B(-.45, 1.0, -2.2, .18, 1.62, -2.194, GLASSK, 3); B(-.42, 1.65, -2.2, .15, 1.664, -2.175, BRASS, 3);
  for (const x of [.74, 1.65]) B(x - .006, 1.0, -2.2, x + .006, 1.5, -2.178, BRASS, 3);

  /* ----- entrance hall: the rug, a cushioned bench under a peg rail with a coat on it, a plant by the console */
  rug(3.9, -2.6, 6.9, 3.2, y0);
  B(7.2, y0, 1.2, 7.68, .56, 3.6, OAK, 8); B(7.22, .56, 1.24, 7.66, .63, 3.56, OAT, 13);
  at(7.46, .63, 1.52, PI / 2 + .2, () => B(-.18, 0, -.05, .18, .32, .05, SAGE, 13));
  B(7.64, 1.74, 1.7, 7.68, 1.78, 3.3, OAK, 8); for (const z of [1.9, 2.5, 3.1]) B(7.58, 1.745, z - .012, 7.64, 1.775, z + .012, OAK, 8);
  B(7.52, 1.0, 2.34, 7.63, 1.74, 2.68, hex('#6F7D8C'), 13); B(7.54, 1.28, 2.98, 7.62, 1.74, 3.22, CER, 13);
  pot(7.25, y0, -3.7, .2, .36); planter(E, 'broad', 7.25, -3.7, 1.55, true, { y: y0 + .3, cast: false, indoor: true });

  /* ----- bedroom: a low oak bed against the headboard wall, dressed; a bench at its foot, a second nightstand,
     a reading chair by the west window, a paper lantern overhead */
  rug(-7.9, -1.45, -4.0, 1.7, y2);
  B(-8.0, 3.65, -1.9, -4.05, 4.75, -1.7, OAK, 8);
  B(-6.72, y2, -1.7, -4.78, 3.9, .56, OAK, 8); B(-6.65, 3.9, -1.68, -4.85, 4.1, .5, WHITE, 13);
  B(-6.69, 3.98, -.95, -4.81, 4.15, .53, DUV, 13); B(-6.69, 4.15, -.95, -4.81, 4.18, -.68, WHITE, 13);
  B(-6.56, 4.1, -1.64, -5.82, 4.25, -1.2, WHITE, 13); B(-5.68, 4.1, -1.64, -4.94, 4.25, -1.2, WHITE, 13);
  B(-6.28, 4.1, -1.19, -5.86, 4.4, -1.09, SAGE, 13); B(-5.64, 4.1, -1.19, -5.22, 4.4, -1.09, OAT, 13);
  B(-6.72, 4.15, .02, -4.78, 4.176, .44, RUST, 13);
  B(-6.4, 4.06, .78, -5.1, 4.11, 1.16, OAK, 8); legs(-6.34, .82, -5.16, 1.12, y2, 4.06, .04, INK, 3);
  B(-4.62, y2, -1.62, -4.12, 4.12, -1.14, OAK, 8); C(-4.36, 4.12, -1.4, .05, .17, CER, 14); C(-4.36, 4.29, -1.4, .115, .16, SHADE, 12, 16);
  at(-4.5, 4.12, -1.22, .15, () => B(-.1, 0, -.07, .1, .028, .07, BOOKS[2], 12));
  lounge(-8.55, y2, 3.1, PI / 2 + .35, OAT, 13); C(-8.5, y2, 2.2, .16, .02, INK, 3); C(-8.5, y2 + .02, 2.2, .012, .46, INK, 3, 8); C(-8.5, 4.145, 2.2, .19, .026, OAK, 8, 18);
  for (const x of [-8.67, -8.13]) B(x - .003, 3.72, -2.5, x + .003, 5.97, -2.497, CHAR, 12);
  C(-5.75, 5.62, -.2, .3, .3, SHADE, 12, 20); B(-5.753, 5.92, -.203, -5.747, 6.3, -.197, INK, 3);
  pot(-4.15, y2, 4.6, .17, .32); planter(E, 'broad', -4.15, 4.6, 1.3, false, { y: y2 + .27, cast: false, indoor: true });

  /* ----- landing: a desk under the north window, shelves of books on the bedroom wall, a chair and a lamp to read by */
  rug(-2.3, .2, .7, 2.3, y2);
  B(-2.9, 4.36, -3.22, -.9, 4.4, -2.5, OAK, 8); B(-2.84, y2, -3.2, -2.8, 4.36, -2.54, INK, 3); B(-1.0, y2, -3.2, -.96, 4.36, -2.54, INK, 3);
  B(-2.05, 4.4, -3.0, -1.71, 4.412, -2.77, hex('#B9BBBD'), 3); B(-2.05, 4.412, -3.01, -1.71, 4.63, -3.0, GLASSK, 3);
  C(-1.2, 4.4, -2.95, .06, .012, INK, 3); C(-1.2, 4.412, -2.95, .008, .3, INK, 3, 8); C(-1.2, 4.7, -2.95, .075, .09, INK, 3);
  chair(-1.9, y2, -2.2, PI, SAGE);
  for (let i = 0; i < 5; i++) { const y = y2 + .06 + i * .38; B(-3.45, y, -2.3, -3.13, y + .025, -.3, OAK, 8); }
  B(-3.45, y2, -2.33, -3.13, 5.61, -2.3, OAK, 8); B(-3.45, y2, -.3, -3.13, 5.61, -.27, OAK, 8);
  g.m = M4.mul(M4.trans(-3.13, 0, 0), M4.rotY(PI / 2));
  for (let i = 0; i < 4; i++) { const y = y2 + .085 + i * .38; books(.36 + (i % 2) * .5, y, 0, 9 + (i * 3) % 5, 11 + i); if (i % 2 === 0) B(1.72, y, -.2, 1.98, y + .16, -.04, CER, 14); }
  g.m = null;
  lounge(-1.15, y2, 1.3, -PI * .62, SAGE, 13); floorLamp(-.35, y2, .55);
}

/* ---------- The villa: the reference model, one to one (furnished by furnish, above) ---------- */
function buildVilla(E) {
  const g = new Geo(), gs = new Geo();
  const PL = hex('#F1F0EB'), PL2 = hex('#ECEAE3'), CON = hex('#C2C0B9'), PAV = hex('#D5CEC1'), RIM = hex('#B3B1AA'), FR = hex('#2A2B29'), OAK = [1, 1, 1], OAKF = [.93, .91, .87],
    DK = hex('#3A3936'), GL = [.62, .70, .68], GA = .1;
  const op = d => addOpening(E, g, gs, Object.assign({ frame: FR, glass: GL, ga: GA }, d)), lock = {};
  lawn(g);
  g.box(-8, 0, -4.5, 8, .15, 4.5, CON, 2); g.box(-7.68, .15, -4.18, 7.68, .165, 4.18, OAKF, 1);
  g.box(-11.4, 0, 4.5, 3.4, .13, 8.4, PAV, 2); g.box(-11.4, 0, .8, -8, .13, 4.5, PAV, 2); g.box(3.4, 0, 4.5, 8, .13, 6.3, PAV, 2);
  for (let i = 0; i < 7; i++) g.box(4.5, 0, 7 + i * 1.25, 6.1, .06, 7.85 + i * 1.25, PAV, 2);
  const t = .32, h1 = 2.9;
  wall(g, { x: -8, y: .15, z: 4.5, yaw: 0, len: 11.4, h: h1, t, col: PL, mat: 0, open: [{ u0: 0, u1: 3.4, v0: 0, v1: 2.7 }, { u0: 4.8, u1: 10.2, v0: 0, v1: 2.7 }] });
  wall(g, { x: 3.4, y: .15, z: 4.5, yaw: 0, len: 4.6, h: h1, t, col: OAK, mat: 1, open: [{ u0: 1.2, u1: 2.6, v0: 0, v1: 2.7 }] });
  wall(g, { x: 8, y: .15, z: 4.18, yaw: PI / 2, len: 8.68, h: h1, t, col: PL, mat: 0, open: [{ u0: 2.88, u1: 6.88, v0: 1.55, v1: 2.45 }] });
  wall(g, { x: 8, y: .15, z: -4.5, yaw: PI, len: 16, h: h1, t, col: PL, mat: 0, open: [{ u0: 5, u1: 6.1, v0: 0, v1: 2.4 }, { u0: 9, u1: 14.4, v0: 0, v1: 2.7 }] });
  wall(g, { x: -8, y: .15, z: -4.5, yaw: -PI / 2, len: 9, h: h1, t, col: PL, mat: 0, open: [{ u0: 1.5, u1: 3.5, v0: 1, v1: 2.4 }, { u0: 6, u1: 9, v0: 0, v1: 2.7 }] });
  g.box(-8, 3.05, -4.5, 8, 3.35, 4.5, PL, 0);
  const y2 = 3.65, h2 = 2.65;
  g.box(-9.6, 3.35, -3.6, 2.4, y2, 5.6, PL, 0); g.box(-9.28, y2, -3.28, 2.08, y2 + .015, 5.28, OAKF, 1);
  wall(g, { x: -9.6, y: y2, z: 5.6, yaw: 0, len: 12, h: h2, t, col: PL, mat: 0, open: [{ u0: 1.6, u1: 7.6, v0: .95, v1: 2.35 }] });
  wall(g, { x: 2.4, y: y2, z: 5.6, yaw: PI / 2, len: 9.2, h: h2, t, col: PL, mat: 0, open: [{ u0: 1.6, u1: 5.2, v0: 0, v1: 2.4 }] });
  wall(g, { x: 2.4, y: y2, z: -3.6, yaw: PI, len: 12, h: h2, t, col: PL, mat: 0, open: [{ u0: 3, u1: 9, v0: .95, v1: 2.35 }] });
  wall(g, { x: -9.6, y: y2, z: -3.6, yaw: -PI / 2, len: 9.2, h: h2, t, col: PL, mat: 0, open: [{ u0: 5.4, u1: 8, v0: .4, v1: 2.35 }] });
  g.box(-9.6, 6.3, -3.6, 2.4, 6.6, 5.6, PL, 0);
  g.box(2.4, 3.35, -4.5, 8, 3.6, 4.5, PL, 0); g.box(2.45, 3.6, -4.45, 7.95, 3.62, 4.45, PAV, 2);
  gs.quad([[2.4, 3.6, 4.46], [7.96, 3.6, 4.46], [7.96, 4.65, 4.46], [2.4, 4.65, 4.46]], [0, 0, 1], GL, .17);
  gs.quad([[7.96, 3.6, 4.46], [7.96, 3.6, -4.46], [7.96, 4.65, -4.46], [7.96, 4.65, 4.46]], [1, 0, 0], GL, .17);
  gs.quad([[7.96, 3.6, -4.46], [2.4, 3.6, -4.46], [2.4, 4.65, -4.46], [7.96, 4.65, -4.46]], [0, 0, -1], GL, .17);
  g.box(2.4, 4.65, 4.44, 7.98, 4.68, 4.48, FR, 3); g.box(7.94, 4.65, -4.48, 7.98, 4.68, 4.48, FR, 3); g.box(2.4, 4.65, -4.48, 7.98, 4.68, -4.44, FR, 3);
  g.box(4, 2.88, 4.5, 6.6, 2.95, 6, FR, 3);
  const st = {
    cg: [op({ type: 'slide', x: -8, y: .15, z: 4.5, yaw: 0, w: 3.4, h: 2.7, jl: false, hand: -1 }), op({ type: 'slide', x: -8, y: .15, z: 1.5, yaw: -PI / 2, w: 3, h: 2.7, jr: false, hand: 1 })],
    sd: [op({ type: 'slide', x: -3.2, y: .15, z: 4.5, yaw: 0, w: 5.4, h: 2.7, hand: 1 })],
    pd: [op({ type: 'pivot', x: 4.6, y: .15, z: 4.5, yaw: 0, w: 1.4, h: 2.7, fit: (g, d) => fitLock(E, g, d, lock) })],
    tw: [op({ type: 'tilt', x: -8, y: y2 + .95, z: 5.6, yaw: 0, w: 6, h: 1.4, n: 4, modes: ['tilt', 'turn', 'turnR', 'tilt'] })],
    fd: [op({ type: 'fold', x: 2.4, y: y2, z: 4, yaw: PI / 2, w: 3.6, h: 2.4, n: 4 })]
  };
  op({ type: 'fixed', x: 8, y: 1.7, z: 1.3, yaw: PI / 2, w: 4, h: .9 });
  op({ type: 'fixed', x: 3, y: .15, z: -4.5, yaw: PI, w: 1.1, h: 2.4 }); op({ type: 'fixed', x: -1, y: .15, z: -4.5, yaw: PI, w: 5.4, h: 2.7 });
  op({ type: 'fixed', x: -8, y: 1.15, z: -3, yaw: -PI / 2, w: 2, h: 1.4 });
  op({ type: 'fixed', x: -.6, y: y2 + .95, z: -3.6, yaw: PI, w: 6, h: 1.4 }); op({ type: 'fixed', x: -9.6, y: y2 + .4, z: 1.8, yaw: -PI / 2, w: 2.6, h: 1.95 });
  g.box(3.25, .15, -4.18, 3.4, 3.05, 1.6, PL2, 0); g.box(-.6, .15, -4.18, 2.9, 3.05, -2.2, OAK, 1);
  /* the entrance hall the walk-through passes: an oak console under a large canvas, a bench by the door, a rug */
  g.bv = .012;
  g.box(4.55, .165, -4.18, 6.75, .9, -3.76, OAK, 8); g.box(4.6, .9, -4.16, 6.7, .93, -3.78, DK, 0);
  g.box(4.65, 1.25, -4.18, 6.65, 2.6, -4.13, DK, 0); g.box(4.72, 1.32, -4.13, 6.58, 2.53, -4.12, hex('#D9CFC0'), 0);
  g.box(4.72, 1.32, -4.122, 5.6, 2.53, -4.115, hex('#B9A58B'), 0); g.box(5.6, 1.85, -4.122, 6.58, 2.53, -4.115, hex('#8E8576'), 0);
  g.box(5.05, .93, -4.05, 5.2, 1.22, -3.9, hex('#C9C3B8'), 0); g.box(6.2, .93, -4.02, 6.45, 1.0, -3.86, DK, 0);
  g.bv = 0;
  g.box(-3.6, y2, -3.28, -3.45, 6.3, 3, PL2, 0); g.box(-9.2, y2, -3.2, -7.6, 6, -2.5, OAK, 8);
  /* an oak screen of fins on the blank half of the upper front, answering the oak of the entrance below */
  for (let x = -1.72; x < 2.2; x += .2) g.box(x, 3.72, 5.6, x + .045, 6.24, 5.69, OAK, 8);
  g.bv = .012; furnish(E, g); g.bv = 0;
  g.box(-11.2, 0, 10.2, -1.4, .16, 10.45, RIM, 2); g.box(-11.2, 0, 13.35, -1.4, .16, 13.6, RIM, 2); g.box(-11.2, 0, 10.45, -10.95, .16, 13.35, RIM, 2); g.box(-1.65, 0, 10.45, -1.4, .16, 13.35, RIM, 2);
  g.bv = .012; villaDetail(E, g); g.bv = 0;
  E.addStatic(g); E.addGlass(gs);
  const gw = new Geo(); gw.quad([[-10.95, .1, 13.35], [-1.65, .1, 13.35], [-1.65, .1, 10.45], [-10.95, .1, 10.45]], [0, 1, 0], [1, 1, 1], 0); E.setWater(gw, .1);
  const rnd = rng(7);
  planter(E, 'birch', 12.6, 2.6, 9.2); planter(E, 'birch', 15.4, 6.2, 7.6, true); planter(E, 'birch', 13.2, -3.4, 10.2);
  planter(E, 'birch', -14.2, 1.2, 9.6, true); planter(E, 'birch', -17, -4, 8.4); planter(E, 'birch', -12.6, -8.2, 10.4);
  planter(E, 'birch', 5.6, -10.4, 11, true); planter(E, 'birch', -4, -12.6, 10); planter(E, 'birch', -15.6, 11.8, 7.2);
  planter(E, 'broad', 1, -16, 12.5); planter(E, 'broad', -21, 5, 10.5, true); planter(E, 'broad', 20, -9, 11.5); planter(E, 'broad', 22, 10, 9.5, true);
  farForest(E, rnd, 70);
  for (let x = -10.8; x < 3; x += 1.1 + rnd() * .5) planter(E, 'clump', x, 8.9 + rnd() * .5, 1.25 + rnd() * .5, rnd() > .5);
  for (let z = 1.2; z < 8.4; z += 1.2 + rnd() * .5) planter(E, 'clump', -11.9 - rnd() * .4, z, 1.2 + rnd() * .5, rnd() > .5);
  for (let z = 7.2; z < 15; z += 1.7) for (const x of [3.7, 6.9]) planter(E, 'clump', x + rnd() * .3, z + rnd() * .6, 1.1 + rnd() * .45, rnd() > .5);
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, r = 13 + rnd() * 11, x = r * Math.sin(a), z = r * Math.cos(a); if (z > 4 && Math.abs(x) < 9) continue; planter(E, 'clump', x, z, 1 + rnd() * .7, rnd() > .5); }
  /* Gargoyle addition: a planted border along the house, so it stands in a garden rather than on a lawn: low shrubs
     down the east flank, along the back and by the study window, broken by grasses (their own seed, so the planting
     above keeps its places) */
  const rb = rng(19), shrub = (x, z) => planter(E, rb() < .72 ? 'bush' : 'clump', x, z, .72 + rb() * .45, rb() > .5);
  for (let z = -4.1; z < 5.9; z += .8 + rb() * .35) shrub(9.05 + rb() * .5, z);
  for (let x = -7.8; x < 8.4; x += .85 + rb() * .4) shrub(x, -5.25 - rb() * .45);
  for (let z = -4.2; z < -.9; z += .85 + rb() * .3) shrub(-8.95 - rb() * .35, z);
  return { open: st, lock, view: { az: 28, r: 33, h: 3.6, tgt: [-1.6, 2.7, 2.2], fov: 30 * RAD, sy: -.16, k: .75 } };
}
/* The Smart Lock U100 on the front door's leaf, 70 mm in from its free edge, its keypad at hand height. It swings
   with the door, so its label asks the leaf where it is (lock.anchor), just under the lock as the labels of the
   small products sit, so the chip never covers the thing it names. */
function fitLock(E, g, d, lock) {
  const x = d.lw - d.po - .07, y = 1.08, m0 = g.m, m = m0 || M4.ident();
  g.m = M4.mul(m, M4.trans(x, y, .036)); lockOut(g);
  g.m = M4.mul(m, M4.mul(M4.trans(x, y, -.036), M4.rotY(PI))); lockIn(g); g.m = m0;
  return (add, leaf) => {
    const k = new Geo(); k.m = M4.mul(m, M4.trans(x, y, .036)); lockKeys(k);
    lock.key = { value: 0 }; add(E.addDyn(k, null, { uEmit: lock.key, uEmitCol: { value: [.72, .88, 1] } }));
    lock.anchor = () => { const M = leaf.uM.value, a = M4.tp(M, [x, y - .17, .07]), o = M4.tp(M, [x, y - .17, .036]);
      return { p: [a[0], a[1], a[2]], n: norm([a[0] - o[0], a[1] - o[1], a[2] - o[2]]) }; };
  };
}

/* ---------- Aqara products (Gargoyle addition) ----------
   The devices on the house are the catalogue's own (Items.csv), drawn at their real sizes and fixed where an
   installer puts them. Each is drawn in its own frame: x across, y up, z out of the surface it is fixed to. */
const AX = [1, 0, 0], AY = [0, 1, 0], AZ = [0, 0, 1];
const AQ = { W: hex('#F3F2EE'), W2: hex('#E4E3DE'), K: hex('#18191A'), G: hex('#3B3C3E'), S: hex('#A9ABAD'), LED: [.62, .64, .66] };
/* a disc at c in the plane of the unit axes u and v, facing u x v */
function fan(g, c, u, v, r, col, mat, n = 16) {
  const N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const at = a => { const k = Math.cos(a) * r, q = Math.sin(a) * r; return [c[0] + k * u[0] + q * v[0], c[1] + k * u[1] + q * v[1], c[2] + k * u[2] + q * v[2]]; };
  for (let i = 0; i < n; i++) { const p0 = at(i / n * 6.2832), p1 = at((i + 1) / n * 6.2832);
    for (const q of [c, p0, p1]) g.v(q[0], q[1], q[2], N[0], N[1], N[2], col, mat); }
}
/* a capped tube of radius r from c along the unit axis a */
function cyl(g, c, a, r, len, col, mat, n = 16) {
  const u = norm(Math.abs(a[1]) < .9 ? [a[2], 0, -a[0]] : [0, -a[2], a[1]]), v = [a[1] * u[2] - a[2] * u[1], a[2] * u[0] - a[0] * u[2], a[0] * u[1] - a[1] * u[0]];
  const d = t => [Math.cos(t) * u[0] + Math.sin(t) * v[0], Math.cos(t) * u[1] + Math.sin(t) * v[1], Math.cos(t) * u[2] + Math.sin(t) * v[2]];
  const P = (dd, l) => [c[0] + dd[0] * r + a[0] * l, c[1] + dd[1] * r + a[1] * l, c[2] + dd[2] * r + a[2] * l];
  for (let i = 0; i < n; i++) { const d0 = d(i / n * 6.2832), d1 = d((i + 1) / n * 6.2832), dm = d((i + .5) / n * 6.2832);
    g.quad([P(d0, 0), P(d1, 0), P(d1, len), P(d0, len)], dm, col, mat); }
  fan(g, [c[0] + a[0] * len, c[1] + a[1] * len, c[2] + a[2] * len], u, v, r, col, mat, n); fan(g, c, v, u, r, col, mat, n);
}
/* Smart Lock U100, outside: a dark 66 x 168 mm body, the glass keypad over the fingerprint reader */
function lockOut(g) {
  g.box(-.033, -.084, 0, .033, .084, .024, AQ.G, 3); g.box(-.028, -.004, .024, .028, .074, .026, AQ.K, 3);
  fan(g, [0, -.046, .0242], AX, AY, .0125, AQ.S, 3); fan(g, [0, -.046, .0246], AX, AY, .0095, AQ.K, 3);
}
/* its keypad's twelve keys, which light when the lock wakes */
function lockKeys(g) { for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const x = (i - 1) * .015, y = .006 + j * .0185; g.box(x - .0035, y - .0035, .026, x + .0035, y + .0035, .0265, AQ.LED, 9); } }
/* inside: the battery body and the thumb turn */
function lockIn(g) { g.box(-.036, -.1, 0, .036, .1, .042, AQ.S, 3); g.box(-.009, -.03, .042, .009, .03, .062, AQ.G, 3); }
/* Smart Video Doorbell G4: a 46 x 136 mm bar, the camera at the top, the button and its light ring below */
function doorbell(g) {
  g.box(-.023, -.068, 0, .023, .068, .022, AQ.G, 3); g.box(-.0205, -.0655, .022, .0205, .0655, .0235, AQ.K, 3);
  fan(g, [0, .038, .0237], AX, AY, .011, AQ.G, 3); fan(g, [0, .038, .0241], AX, AY, .0065, AQ.K, 3);
  fan(g, [0, -.034, .0245], AX, AY, .0105, AQ.K, 3);
}
function doorbellRing(g) { fan(g, [0, -.034, .0239], AX, AY, .0145, AQ.LED, 9, 20); }
/* Camera G5 Pro: a white body under a hood, a black face, the lens in a ring that lights when it watches */
function camG5(g) {
  g.box(-.037, -.036, -.14, .037, .036, .02, AQ.W, 0); g.box(-.041, .036, -.15, .041, .044, .045, AQ.W, 0);
  g.box(-.032, -.031, .02, .032, .031, .024, AQ.K, 3);
  fan(g, [0, .004, .0242], AX, AY, .0145, AQ.G, 3); fan(g, [0, .004, .0248], AX, AY, .0075, AQ.K, 3);
}
function camG5Ring(g) { fan(g, [0, .004, .0245], AX, AY, .0115, AQ.LED, 9); g.box(.019, -.024, .024, .025, -.018, .0245, AQ.LED, 9); }
/* Smart Wall Switch Z1 Pro: an 86 mm square plate, n rockers side by side, a status light under each */
function switchZ1(g, n, leds) {
  g.box(-.043, -.043, 0, .043, .043, .011, AQ.W, 0);
  for (let i = 1; i < n; i++) { const x = -.043 + .086 * i / n; g.box(x - .0006, -.039, .011, x + .0006, .039, .0115, AQ.W2, 0); }
  for (let i = 0; i < n; i++) { const x = -.043 + .086 * (i + .5) / n; leds.box(x - .004, -.035, .011, x + .004, -.033, .0115, AQ.LED, 9); }
}
/* Presence Sensor FP2: a 75 mm white square on a short stem, tipped down into the room */
function presenceFP2(g) {
  g.box(-.015, -.015, 0, .015, .015, .008, AQ.W, 0); cyl(g, [0, 0, .008], AZ, .006, .016, AQ.W2, 0);
  const m = g.m; g.m = M4.mul(m || M4.ident(), M4.mul(M4.trans(0, 0, .024), M4.rotX(.42)));
  g.box(-.0375, -.0375, 0, .0375, .0375, .03, AQ.W, 0); g.box(-.033, -.033, .03, .033, .033, .032, AQ.W2, 0); g.m = m;
}
/* Temperature and Humidity Sensor T1: a 36 mm white square, 9 mm thin */
function sensorT1(g) { g.box(-.018, -.018, 0, .018, .018, .0093, AQ.W, 0); }

/* ---------- Gargoyle's five systems on the villa ---------- */
export const DEVICES = {
  lights: { anchor: [-.5, 1.7, 4.5], n: [0, 0, 1], pref: 6 },
  shades: { anchor: [-5, 5.35, 5.6], n: [0, 0, 1], pref: 350 },
  door: { anchor: [5.3, 1.7, 4.5], n: [0, 0, 1], pref: 16 },
  cams: { anchor: [-9.7, 6.06, 5.7], n: [-.7, 0, .7], pref: 326 },
  garden: { anchor: [5.3, .9, 11], n: [0, .45, .89], pref: 20 }
};
function cone(g, len, rad) {
  const n = 12;
  for (let i = 0; i < n; i++) { const a0 = i / n * 6.283, a1 = (i + 1) / n * 6.283;
    g.v(0, 0, .08, 0, 1, 0, [1, 1, 1], 0); g.v(Math.cos(a0) * rad, Math.sin(a0) * rad, len, 0, 1, 0, [0, 0, 0], 0); g.v(Math.cos(a1) * rad, Math.sin(a1) * rad, len, 0, 1, 0, [0, 0, 0], 0); }
}
/* Rooms the lamps may light (min and max corners), so lamp light stops at the walls. */
const ROOM = {
  living: [[-7.7, 0, -4.2], [3.25, 3.06, 4.2]],
  hall: [[3.25, 0, -4.2], [7.7, 3.06, 4.2]],
  bed: [[-9.3, 3.6, -3.3], [-3.45, 6.3, 5.3]],
  landing: [[-3.45, 3.6, -3.3], [2.1, 6.3, 5.3]]
};
function lamp(E, i, p, c, room) { return t => E.setLamp(i, p, [c[0] * t, c[1] * t, c[2] * t], room[0], room[1]); }
function addDevices(E, villa) {
  BEVEL = .012;
  try { return devices(E, villa); } finally { BEVEL = 0; }
}
function devices(E, villa) {
  const FR = hex('#2A2B29'), OFF = [.2, .2, .19], LIN = hex('#E8E5DD'), D = {};
  /* D.live (not a device, so not enumerable): what the live house (live/live.js) reads its own lamps by, where
     they are not lamp slots */
  Object.defineProperty(D, 'live', { value: {}, enumerable: false });
  /* how much of each part of the house's light is let through (1, all of it): Good night takes them down one by
     one (D.night, below), whatever the systems themselves are set to */
  const dim = { living: 1, dining: 1, hall: 1, porch: 1, deck: 1, bed: 1 };
  /* a lamp's shade lit from inside: a glow a hair outside the cloth, as warm as the lamp */
  const shade = (x, y, z, r, h, gain) => { const g = new Geo(); cyl(g, [x, y, z], AY, r + .004, h + .004, [1, 1, 1], 0, 18); return E.addGlow(g, { gain }); };
  { const a = new Geo(); a.quad([[-7.7, .2, 4.1], [2.1, .2, 4.1], [2.1, 2.98, 4.1], [-7.7, 2.98, 4.1]], [0, 0, 1], [1, 1, 1], 0);
    const g1 = E.addGlow(a, { c: [-2.8, 2.3, 4.1], s: [1 / 5.6, 1 / 2.6, 0], gain: .55, side: [0, 0, 1] });
    const b = new Geo(); b.quad([[-7.62, .2, 1.4], [-7.62, .2, 4.1], [-7.62, 2.98, 4.1], [-7.62, 2.98, 1.4]], [1, 0, 0], [1, 1, 1], 0);
    const g2 = E.addGlow(b, { c: [-7.62, 2.3, 2.8], s: [0, 1 / 2.6, 1 / 2.2], gain: .45 });
    /* six LED Bulb T2 GU10 downlights over the sofa, trims flush with the ceiling */
    const tr = new Geo(), s = new Geo(), dls = [];
    for (const x of [-6.5, -5.5, -4.5]) for (const z of [.45, 2.65]) { fan(tr, [x, 3.0485, z], AX, AZ, .043, AQ.W, 0); fan(s, [x, 3.0475, z], AX, AZ, .029, OFF, 9);
      /* each throws a warm pool onto the ceiling round it and a faint beam to the floor */
      const h = new Geo(); h.quad([[x - .5, 3.046, z - .5], [x + .5, 3.046, z - .5], [x + .5, 3.046, z + .5], [x - .5, 3.046, z + .5]], [0, -1, 0], [1, 1, 1], 0);
      dls.push(E.addGlow(h, { c: [x, 3.046, z], s: [1 / .5, 0, 1 / .5], gain: .5 }));
      const bm = new Geo(); bm.m = M4.mul(M4.trans(x, 3.04, z), M4.rotX(PI / 2)); cone(bm, 2.9, .75); dls.push(E.addGlow(bm, { gain: .014, rim: 1 })); }
    E.addStatic(tr); const strip = { value: 0 }; E.addDyn(s, null, { uEmit: strip });
    /* beside the painting: a Smart Wall Switch Z1 Pro (two rockers); high in the corner, a Presence Sensor FP2 */
    const sw = new Geo(), swl = new Geo(); sw.m = swl.m = M4.mul(M4.trans(-7.68, 1.2, 1.3), M4.rotY(PI / 2)); switchZ1(sw, 2, swl);
    sw.m = M4.mul(M4.trans(-7.68, 2.62, -3.86), M4.rotY(PI / 2)); presenceFP2(sw); sw.m = swl.m = null;
    E.addStatic(sw); const swU = { value: 0 }; E.addDyn(swl, null, { uEmit: swU, uEmitCol: { value: [1, .97, .9] } });
    /* the FP2's field: a soft cone of what it watches, and its map of the floor, the way its app draws the room. The
       map sweeps out from the sensor; someone walks in from the dining side, a faint grey figure until they come
       into range, where the map picks them up (warm, with their square lit), then sits down on the sofa, which is a
       zone that fills while they are in it: still there, though sitting still.
       set(t): 0 to 1 is the sweep then the walk; 1 to 2 fades it all out as the camera leaves. */
    const pz = new Geo(); pz.m = M4.mul(M4.trans(-7.6, 2.58, -3.86), M4.mul(M4.rotY(PI / 2 - .42), M4.rotX(.46))); cone(pz, 5.4, 2.9); pz.m = null;
    const zone = E.addGlow(pz, { gain: .05, rim: 1, col: [.62, .82, 1], live: 1 });
    const FAN = [-7.62, -3.86, .42, 1.05], RANGE = 6.2, fq = new Geo();
    fq.quad([[-7.66, .19, -4.16], [-1.3, .19, -4.16], [-1.3, .19, 2.5], [-7.66, .19, 2.5]], [0, 1, 0], [1, 1, 1], 0);
    const map = E.addGrid(fq, { col: [.55, .8, 1], gain: .9, fan: FAN, range: RANGE, cell: .5, zone: [-7.05, -1.05, -3.95, .45], live: 1 });
    const body = new Geo(); cyl(body, [0, 0, 0], AY, .19, 1, [1, 1, 1], 0, 20);
    const who = E.addGlow(body, { gain: .26, rim: 1, col: [1, .76, .4], live: 1 });
    /* from the dining side, between the sofa and the ottoman, round to the front of the sofa, and down */
    const WALK = [[-1.6, 0, -.5], [-2.6, 0, -.12], [-3.6, 0, .32], [-4.5, 0, .5], [-5.25, 0, -.25]];
    D.presence = { set(t) {
      const k = clamp(t, 0, 1), vis = 1 - clamp(t - 1, 0, 1), w = ss(.36, .92, k), sit = ss(.84, 1, w), at = pathAt(WALK, w);
      const dx = at[0] - FAN[0], dz = at[2] - FAN[1], r = Math.hypot(dx, dz), an = Math.atan2(dz, dx) - FAN[2];
      const seen = ss(.3, .4, k) * (1 - ss(RANGE - .35, RANGE, r)) * (1 - ss(FAN[3] - .05, FAN[3], Math.abs(an)));
      zone.uEmit.value = k * vis; map.uEmit.value = ss(0, .06, k) * vis;
      map.uGrid.value = [RANGE, .5, ss(0, .42, k), ss(.78, .96, w)]; map.uTgt.value = [at[0], at[2], seen, 0];
      who.uM.value = M4.mul(M4.trans(at[0], .175, at[2]), M4.scale(1, 1.72 - .55 * sit, 1));
      who.uEmitCol.value = [.7 + .3 * seen, .74 + .02 * seen, .78 - .38 * seen]; who.uEmit.value = (.3 + .7 * seen) * ss(.32, .38, k) * vis; } };
    const sofa = lamp(E, 0, [-5.4, 2.5, .9, 7.5], [1.5, 1.05, .63], ROOM.living), dine = lamp(E, 1, [.5, 1.95, 1.1, 5.5], [1.15, .83, .52], ROOM.living);
    /* the floor lamp by the lounge chair and the three pendants over the island, each a lamp of its own */
    const flr = lamp(E, 4, [-3.72, 1.55, -.72, 4.2], [.78, .53, .31], ROOM.living), kit = lamp(E, 5, [1, 1.85, -1.2, 4.4], [.95, .7, .44], ROOM.living);
    const flrS = shade(-3.72, 1.465, -.72, .17, .27, .55);
    D.lights = { v: 0, set(t) { this.v = t; const a = t * dim.living, b = t * dim.dining;
      g1.uEmit.value = a * .62 + b * .38; g2.uEmit.value = strip.value = a; dls.forEach(u => u.uEmit.value = a); swU.value = .25 + .5 * a; sofa(a); dine(b);
      flr(a); kit(b); flrS.uEmit.value = a; } }; }
  /* Bedroom: a bedside lamp, its light in the room and behind the drawn shade (Gargoyle addition, for the story) */
  const back = { value: 0 }; D.live.back = back;
  { const g = new Geo(); g.box(-7.86, 3.665, -1.62, -7.36, 4.12, -1.14, [1, 1, 1], 8); g.box(-7.64, 4.12, -1.42, -7.58, 4.28, -1.36, FR, 3); E.addStatic(g);
    const sh = new Geo(); sh.box(-7.76, 4.28, -1.54, -7.46, 4.5, -1.24, OFF, 9); const su = { value: 0 }; E.addDyn(sh, null, { uEmit: su });
    const bs = new Geo(), bsl = new Geo(); bs.m = bsl.m = M4.trans(-6.92, 4.25, -1.7); switchZ1(bs, 4, bsl); bs.m = bsl.m = null; E.addStatic(bs); E.addDyn(bsl, null, { uEmit: { value: .4 }, uEmitCol: { value: [1, .97, .9] } });
    const w = new Geo(); w.quad([[-7.9, 4.62, 5.1], [-2.1, 4.62, 5.1], [-2.1, 5.95, 5.1], [-7.9, 5.95, 5.1]], [0, 0, 1], [1, 1, 1], 0);
    const gw = E.addGlow(w, { c: [-5, 5.25, 5.1], s: [1 / 3.4, 1 / 1.1, 0], gain: .5, side: [0, 0, 1] }), bl = lamp(E, 3, [-7.3, 4.65, -1.1, 7], [1.4, .92, .53], ROOM.bed);
    /* upstairs with it: the paper lantern over the bed, the lamp on the far nightstand and the reading lamp on the
       landing, their shades lit */
    const lan = lamp(E, 7, [-5.75, 5.6, -.2, 5], [.85, .62, .4], ROOM.bed), land = lamp(E, 6, [-.35, 4.95, .55, 5.2], [1, .7, .42], ROOM.landing);
    const lit = [shade(-5.75, 5.62, -.2, .3, .3, .4), shade(-4.36, 4.29, -1.4, .115, .16, .5), shade(-.35, 4.965, .55, .17, .27, .55)];
    D.bed = { v: 0, set(t) { this.v = t; const a = t * dim.bed; su.value = gw.uEmit.value = a; back.value = a * .5; bl(a); lan(a); land(a); lit.forEach(u => u.uEmit.value = a); } }; }
  /* Shades: floor-length linen curtains on a rod across the bedroom window, each half drawn by an Aqara Curtain
     Driver E1 that rides the rod at its leading edge. Closed at night, the lamp glows through them. */
  { const xl = -8.05, xr = -1.95, half = (xr - xl) / 2, z = 5.14, y0 = 3.7, y1 = 5.9, ry = 5.93, dep = .045, n = 22;
    const rod = new Geo(); cyl(rod, [xl - .12, ry, z], AX, .011, xr - xl + .24, FR, 3);
    for (const x of [xl - .07, (xl + xr) / 2, xr + .07]) rod.box(x - .008, ry - .006, z, x + .008, ry + .006, 5.28, FR, 3);
    E.addStatic(rod);
    /* a pleated half, one unit wide: stretched closed, gathered open */
    const panel = () => { const g = new Geo();
      for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, sg = i % 2 ? 1 : -1, za = z + sg * dep / 2, zb = z - sg * dep / 2;
        g.quad([[a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za]], norm([sg * .35, 0, 1]), LIN, 0); }
      return E.addDyn(g, null, { uBack: back, uTwo: { value: 1 } }); };
    const motor = () => { const g = new Geo(); cyl(g, [0, ry - .011 - .023, z], AX, .023, .15, AQ.W, 0); fan(g, [.1502, ry - .034, z], AY, AZ, .012, AQ.W2, 0);
      g.box(.06, ry - .013, z - .008, .09, ry, z + .008, AQ.W2, 0); return E.addDyn(g, null); };
    const L = panel(), R = panel(), mL = motor(), mR = motor();
    D.shades = { geo: 1, set(t) { const w = .5 + (half - .5) * t;
      L.model = M4.mul(M4.trans(xl, 0, 0), M4.scale(w, 1, 1)); R.model = M4.mul(M4.trans(xr - w, 0, 0), M4.scale(w, 1, 1));
      mL.model = M4.trans(xl + w - .16, 0, 0); mR.model = M4.trans(xr - w + .01, 0, 0);
      /* its label rides the west motor, on the right of the frame from inside the room */
      ANCHORS.e1.p[0] = xl + w - .085; } }; }
  { const pl = new Geo(); pl.box(4.9, 2.84, 5.1, 5.7, 2.88, 5.3, OFF, 9); const porchU = { value: 0 }; E.addDyn(pl, null, { uEmit: porchU });
    const q = new Geo(); q.quad([[3.4, .15, 4.55], [7.2, .15, 4.55], [7.2, .15, 7.6], [3.4, .15, 7.6]], [0, 1, 0], [1, 1, 1], 0);
    const pool = E.addGlow(q, { c: [5.3, .15, 5.4], s: [1 / 2, 0, 1 / 2], gain: .36 }), hall = lamp(E, 2, [5.6, 2.7, 1, 6.5], [1.2, .89, .58], ROOM.hall);
    /* the Smart Video Doorbell G4 beside the door, its button ring lit */
    const b = new Geo(), br = new Geo(); b.m = br.m = M4.trans(6.34, 1.36, 4.5); doorbell(b); doorbellRing(br); b.m = br.m = null; E.addStatic(b);
    const ring = { value: 0 }; E.addDyn(br, null, { uEmit: ring, uEmitCol: { value: [.72, .88, 1] } }); D.live.porch = porchU;
    const lock = villa.lock || {}, dr = { lit: 0, keys: 0, arr: 0 };
    /* The door's parts each show the most that anything asks of them: the door system itself (t: the leaf open, the
       porch and the hall lit; the leaf follows it unless held), the porch and hall lights alone (D.porch, the house
       lit after dark with its door shut), the lock's keypad alone (D.keys, for its close-up), and an arrival
       (D.arrive, for the story), which works them in the order they happen: the porch light as you come up the
       path, the keypad, the leaf, and the hall light once the door is open. */
    D.door = { t: 0, held: null, geo: 1,
      apply() { const t = this.t, a = dr.arr, on = Math.max(t, dr.lit), p = Math.max(on, ss(0, .28, a));
        villa.open.pd.forEach(i => i.set(this.held != null ? this.held : Math.max(t, ss(.24, .8, a))));
        porchU.value = pool.uEmit.value = p * dim.porch; hall(Math.max(on, ss(.5, .92, a)) * dim.hall); ring.value = .35 + .65 * p;
        if (lock.key) lock.key.value = Math.max(t, dr.keys, ss(.1, .24, a)); },
      set(t) { this.t = t; this.apply(); }, hold(x) { this.held = x; this.apply(); } };
    D.porch = { set(t) { dr.lit = t; D.door.apply(); } }; D.keys = { set(t) { dr.keys = t; D.door.apply(); } };
    D.arrive = { geo: 1, set(t) { dr.arr = t; D.door.apply(); } }; }
  D.slide = { geo: 1, set(t) { villa.open.sd.forEach(i => i.set(t)); } };
  /* Climate (Gargoyle addition): a split AC high on the living-room wall over the painting, breathing a cool fan
     of air into the room, and its condenser outside on the flank, whose fan turns while it runs. */
  { const g = new Geo(), W = hex('#F4F3EF'), CW = hex('#E6E5E0');
    g.box(-7.68, 2.42, -.62, -7.47, 2.74, .82, W, 0); g.box(-7.475, 2.435, -.55, -7.462, 2.47, .75, FR, 3);
    g.box(-8.62, .03, -.42, -8.02, .72, .42, CW, 0); g.box(-8.632, .12, -.3, -8.62, .66, .24, FR, 3);
    /* the room's Temperature and Humidity Sensor T1, on the wall beside the painting, over the switch */
    g.m = M4.mul(M4.trans(-7.68, 1.6, 1.3), M4.rotY(PI / 2)); sensorT1(g); g.m = null;
    for (const z of [-.36, .36]) g.box(-8.6, 0, z - .03, -8.04, .03, z + .03, FR, 3);
    E.addStatic(g);
    const dsp = new Geo(); dsp.box(-7.466, 2.62, .52, -7.459, 2.66, .68, OFF, 9); const du = { value: 0 }; E.addDyn(dsp, null, { uEmit: du, uEmitCol: { value: [.55, .85, 1] } });
    const a = new Geo(), v = (p, c) => a.v(p[0], p[1], p[2], 1, 0, 0, [c, c, c], 0);
    const p0 = [-7.44, 2.45, -.5], p1 = [-7.44, 2.45, .7], p2 = [-4.9, 1.05, 1.6], p3 = [-4.9, 1.05, -1.4];
    v(p0, 1); v(p1, 1); v(p2, 0); v(p0, 1); v(p2, 0); v(p3, 0);
    const air = E.addGlow(a, { col: [.5, .76, 1], gain: .32, flow: .6, live: 1 });
    const fan = new Geo(); for (let i = 0; i < 3; i++) { fan.m = M4.rotX(i * 2.0944); fan.box(-.006, -.025, .02, .006, .025, .21, OFF, 3); } fan.m = null;
    const fm = E.addDyn(fan, null), C = [-8.645, .39, -.03]; let ang = 0, on = 0;
    const pose = () => { fm.uM.value = M4.mul(M4.trans(C[0], C[1], C[2]), M4.rotX(ang)); }; pose();
    D.climate = { set(t) { on = t; du.value = air.uEmit.value = t; }, spin(dt) { if (on < .01) return false; ang += dt * 13 * on; pose(); return true; } }; }
  let watch = 0;
  { const lens = [], cones = [];
    /* Camera G5 Pro: hung from a soffit on a short post (ceil, its height), or with its back to a wall corner */
    const mount = (p, yaw, tilt, len, rad, ceil) => {
      const M = M4.mul(M4.trans(p[0], p[1], p[2]), M4.mul(M4.rotY(yaw), M4.rotX(tilt)));
      const b = new Geo(); b.m = M; camG5(b); b.m = null;
      if (ceil) { const q = M4.tp(M, [0, .044, -.07]); b.box(q[0] - .011, q[1] - .01, q[2] - .011, q[0] + .011, ceil, q[2] + .011, AQ.W, 0); fan(b, [q[0], ceil - .002, q[2]], AX, AZ, .038, AQ.W, 0); }
      E.addStatic(b);
      const l = new Geo(); l.m = M; camG5Ring(l); const lu = { value: 0 }; E.addDyn(l, null, { uEmit: lu, uEmitCol: { value: [.72, .88, 1] } }); lens.push(lu);
      const c = new Geo(); c.m = M; cone(c, len, rad); cones.push(E.addGlow(c, { gain: .045, rim: 1, live: 1 }));
    };
    mount([-9.7, 6.06, 5.7], -PI / 4, 22 * RAD, 7, 2.8); mount([6.5, 2.79, 5.92], 17 * RAD, 26 * RAD, 6, 2.4, 2.88);
    /* watch: the porch camera's cone brightens while it has someone in view (D.visitor) */
    D.cams = { v: 0, set(t) { this.v = t; lens.forEach(u => u.value = t); cones.forEach((u, i) => u.uEmit.value = t * (i === 1 ? 1 + 2.4 * watch : 1)); } }; }
  { const b = new Geo(), hd = new Geo(), pools = [], posts = [];
    /* path lights, each its own, so they come on one after another from the house down to the gate */
    for (const z of [7.9, 10.4, 12.9, 15.4]) for (const x of [4.15, 6.45]) {
      b.box(x - .055, .06, z - .055, x + .055, .62, z + .055, FR, 3);
      const h = new Geo(); h.box(x - .065, .62, z - .065, x + .065, .72, z + .065, OFF, 9); const u = { value: 0 }; E.addDyn(h, null, { uEmit: u });
      const q = new Geo(); q.quad([[x - 1.6, .07, z - 1.6], [x + 1.6, .07, z - 1.6], [x + 1.6, .07, z + 1.6], [x - 1.6, .07, z + 1.6]], [0, 1, 0], [1, 1, 1], 0);
      posts.push({ d: (z - 7.9) / 7.5, u, x, z, pool: E.addGlow(q, { c: [x, .07, z], s: [1 / 1.6, 0, 1 / 1.6], gain: .3 }) });
    }
    const dl = []; for (let x = -8.9; x < 2.2; x += 1.85) dl.push([x, 5.05]); for (let z = 3.2; z > 1; z -= 1.9) dl.push([-8.8, z]);
    for (const [x, z] of dl) { hd.box(x - .07, 3.335, z - .07, x + .07, 3.348, z + .07, OFF, 9);
      const q = new Geo(); q.quad([[x - 1.4, .145, z - 1.4], [x + 1.4, .145, z - 1.4], [x + 1.4, .145, z + 1.4], [x - 1.4, .145, z + 1.4]], [0, 1, 0], [1, 1, 1], 0);
      pools.push(E.addGlow(q, { c: [x, .145, z], s: [1 / 1.4, 0, 1 / 1.4], gain: .22 })); }
    E.addStatic(b); const headU = { value: 0 }; E.addDyn(hd, null, { uEmit: headU });
    Object.assign(D.live, { posts: posts.map(p => ({ u: p.u, at: [p.x, p.z] })), soffit: { u: headU, at: dl } });
    D.garden = { v: 0, set(t) { this.v = t; const d = t * dim.deck; headU.value = d; pools.forEach(u => u.uEmit.value = d);
      posts.forEach(p => { const k = clamp((t - p.d * .55) / .45, 0, 1); p.u.value = p.pool.uEmit.value = k * k * (3 - 2 * k); }); } }; }
  /* Good night (Gargoyle addition, for the story): the house put to bed. 0, the evening as it is; 1, asleep. The
     dining and living lights, the hall, the porch and the soffit lights go out in turn, and the bedside lamp last,
     since that is where the switch was pressed. What stays on is what works through the night: the path lights
     and the cameras. */
  D.night = { set(g) {
    dim.dining = 1 - ss(0, .2, g); dim.living = 1 - ss(.12, .38, g); dim.hall = 1 - ss(.3, .52, g); dim.porch = 1 - ss(.42, .62, g); dim.deck = 1 - ss(.52, .76, g); dim.bed = 1 - ss(.72, 1, g);
    D.lights.set(D.lights.v); D.door.apply(); D.garden.set(D.garden.v); D.bed.set(D.bed.v); } };
  /* Away (Gargoyle addition, for the story): someone comes up the path while nobody is home. A faint figure walks
     in from the gate; where the porch camera's view begins it is seen (it turns warm and the camera's cone
     brightens) and it stops on the path, well short of the door. set(t): 0 to 1 is the walk. seen says whether
     the camera has it, and ANCHORS.visitor rides over its head for the label. */
  { const body = new Geo(); cyl(body, [0, 0, 0], AY, .2, .83, [1, 1, 1], 0, 20); cyl(body, [0, .86, 0], AY, .105, .14, [1, 1, 1], 0, 16);
    const who = E.addGlow(body, { gain: .26, rim: 1, col: [1, .76, .4], live: 1 });
    D.visitor = { seen: 0, set(t) { const z = 16.2 - 7.1 * ss(.03, .88, t), here = ss(0, .05, t), seen = (1 - ss(10.5, 11.6, z)) * here;
      who.uM.value = M4.mul(M4.trans(5.3, .06, z), M4.scale(1, 1.74, 1)); who.uEmitCol.value = [.7 + .3 * seen, .74 + .02 * seen, .78 - .38 * seen];
      who.uEmit.value = here * (.32 + .68 * seen); this.seen = seen; ANCHORS.visitor.p[2] = z; watch = seen; D.cams.set(D.cams.v); } }; }
  for (const k in D) Object.assign(D[k], DEVICES[k]);
  return D;
}

/* ---------- Two more houses, same kit, for project pictures ---------- */
function buildBungalow(E) {
  const g = new Geo(), gs = new Geo(), PL = hex('#F1F0EB'), CON = hex('#C2C0B9'), PAV = hex('#D2D0C9'), FR = hex('#2A2B29'), OAK = [1, 1, 1], DK = hex('#3A3936'), SOFA = hex('#B4AEA2');
  const op = d => addOpening(E, g, gs, Object.assign({ frame: FR, glass: [.62, .70, .68], ga: .1 }, d));
  lawn(g);
  g.box(-11, 0, -4.5, 11, .45, 6.8, CON, 2); g.box(-10.8, .45, 3.6, 10.8, .46, 6.6, OAK, 1);
  for (let i = 0; i < 3; i++) g.box(-1.6, 0, 6.8 + i * .4, 1.6, .45 - (i + 1) * .15, 7.2 + i * .4, PAV, 2);
  const y = .46, H = 3, t = .3;
  wall(g, { x: -10, y, z: 3.6, yaw: 0, len: 20, h: H, t, col: PL, mat: 0, open: [{ u0: 2, u1: 6.4, v0: 0, v1: 2.6 }, { u0: 8, u1: 12, v0: 0, v1: 2.6 }, { u0: 13.6, u1: 18, v0: 0, v1: 2.6 }] });
  wall(g, { x: 10, y, z: 3.3, yaw: PI / 2, len: 7.5, h: H, t, col: PL, mat: 0, open: [{ u0: 2, u1: 5, v0: .9, v1: 2.4 }] });
  wall(g, { x: 10, y, z: -4.2, yaw: PI, len: 20, h: H, t, col: PL, mat: 0 });
  wall(g, { x: -10, y, z: -4.2, yaw: -PI / 2, len: 7.8, h: H, t, col: PL, mat: 0, open: [{ u0: 2.5, u1: 5, v0: .9, v1: 2.4 }] });
  g.box(-11.6, y + H, -5, 11.6, y + H + .32, 7.2, PL, 0); g.box(-11.6, y + H + .32, -5, 11.6, y + H + .34, 7.2, PAV, 2);
  for (const x of [-10.7, -6.4, -2.1, 2.1, 6.4, 10.7]) g.box(x - .09, y, 6.5, x + .09, y + H, 6.68, OAK, 8);
  op({ type: 'slide', x: -8, y, z: 3.6, w: 4.4, h: 2.6, hand: 1 }); op({ type: 'slide', x: -2, y, z: 3.6, w: 4, h: 2.6 }); op({ type: 'slide', x: 3.6, y, z: 3.6, w: 4.4, h: 2.6, hand: -1 });
  op({ type: 'fixed', x: 10, y: y + .9, z: 1.3, yaw: PI / 2, w: 3, h: 1.5 }); op({ type: 'fixed', x: -10, y: y + .9, z: -1.7, yaw: -PI / 2, w: 2.5, h: 1.5 });
  g.box(-7, y, 0, -3.5, y + .42, 1, SOFA, 0); g.box(-7, y + .42, 0, -3.5, y + .75, .25, SOFA, 0); g.box(1, y + .72, .2, 4, y + .77, 1.4, OAK, 8); g.box(-1.2, y, -2, 1.2, y + 2.2, -1.8, DK, 0);
  g.box(-1.5, y + 2.4, .7, 1.5, y + 2.44, .76, [1, .93, .78], 7);
  E.addStatic(g); E.addGlass(gs);
  const rnd = rng(19);
  for (let row = 0; row < 7; row++) for (let x = -18; x < 18; x += 1.5 + rnd() * .3) { const z = 12 + row * 1.7 + Math.sin(x * .2) * .6; planter(E, 'bush', x, z, .8 + rnd() * .2, rnd() > .5, { cast: row < 2 }); }
  for (let i = 0; i < 9; i++) planter(E, 'spruce', -18 + i * 4.5 + rnd() * 2, -14 - rnd() * 6, 10 + rnd() * 4, rnd() > .5);
  planter(E, 'broad', -15, 3, 10, true); planter(E, 'broad', 16, 1, 11);
  for (let x = -10.4; x < 10.5; x += 1.3 + rnd() * .5) if (Math.abs(x) > 2.2) planter(E, 'clump', x, 7.4 + rnd() * .3, 1 + rnd() * .4, rnd() > .5);
  farForest(E, rnd, 60);
  return { view: { az: 38, r: 27, h: 2.6, tgt: [1.5, 2.1, 3], fov: 30 * RAD, sy: -.14, k: .75 } };
}
function buildApartment(E) {
  const g = new Geo(), gs = new Geo(), PL = hex('#F1F0EB'), PAV = hex('#D2D0C9'), CON = hex('#C2C0B9'), FR = hex('#2A2B29'), GL = [.62, .70, .68];
  const op = d => addOpening(E, g, gs, Object.assign({ frame: FR, glass: GL, ga: .1 }, d));
  lawn(g); g.box(-16, 0, -10, 16, .12, 13, PAV, 2);
  const x0 = -7, x1 = 7, z0 = -5, z1 = 5, FH = 3.2, n = 5;
  for (let i = 0; i < n; i++) {
    const y = .12 + i * FH;
    g.box(x0 - .1, y + FH - .3, z0 - .1, x1 + .1, y + FH, z1 + .1, PL, 0);
    wall(g, { x: x0, y, z: z1, yaw: 0, len: 14, h: FH - .3, t: .3, col: PL, mat: 0, open: [{ u0: 1, u1: 6.5, v0: 0, v1: 2.5 }, { u0: 7.5, u1: 13, v0: 0, v1: 2.5 }] });
    wall(g, { x: x1, y, z: z1 - .3, yaw: PI / 2, len: 9.4, h: FH - .3, t: .3, col: PL, mat: 0, open: [{ u0: 2, u1: 4, v0: .9, v1: 2.3 }, { u0: 5.6, u1: 7.6, v0: .9, v1: 2.3 }] });
    wall(g, { x: x1, y, z: z0, yaw: PI, len: 14, h: FH - .3, t: .3, col: PL, mat: 0 });
    wall(g, { x: x0, y, z: z0, yaw: -PI / 2, len: 10, h: FH - .3, t: .3, col: PL, mat: 0, open: [{ u0: 3, u1: 5, v0: .9, v1: 2.3 }] });
    op({ type: i ? 'slide' : 'fixed', x: x0 + 1, y, z: z1, w: 5.5, h: 2.5, hand: 1 }); op({ type: 'fixed', x: x0 + 7.5, y, z: z1, w: 5.5, h: 2.5 });
    op({ type: 'fixed', x: x1, y: y + .9, z: z1 - 2.3, yaw: PI / 2, w: 2, h: 1.4 }); op({ type: 'fixed', x: x1, y: y + .9, z: z1 - 5.9, yaw: PI / 2, w: 2, h: 1.4 });
    if (i) {
      g.box(x0 + .5, y - .26, z1, x1 - .5, y, z1 + 1.7, PL, 0);
      gs.quad([[x0 + .5, y, z1 + 1.68], [x1 - .5, y, z1 + 1.68], [x1 - .5, y + 1.05, z1 + 1.68], [x0 + .5, y + 1.05, z1 + 1.68]], [0, 0, 1], GL, .14);
      g.box(x0 + .5, y + 1.05, z1 + 1.66, x1 - .5, y + 1.08, z1 + 1.7, FR, 3);
    }
  }
  const top = .12 + n * FH; g.box(x0 - .1, top, z0 - .1, x1 + .1, top + .9, z0 + .1, PL, 0); g.box(x0 - .1, top, z1 - .1, x1 + .1, top + .9, z1 + .1, PL, 0);
  g.box(x0 - .1, top, z0, x0 + .1, top + .9, z1, PL, 0); g.box(x1 - .1, top, z0, x1 + .1, top + .9, z1, PL, 0);
  g.box(-11, .12, 7, -9, .6, 11, CON, 2); g.box(9, .12, 7, 11, .6, 11, CON, 2);
  E.addStatic(g); E.addGlass(gs);
  const rnd = rng(29);
  planter(E, 'broad', -10, 9, 8.5); planter(E, 'broad', 10, 9, 9, true); planter(E, 'birch', -13, -2, 10); planter(E, 'birch', 13.5, -1, 11, true); planter(E, 'birch', 4, -12, 12);
  for (let i = 0; i < 6; i++) { planter(E, 'clump', -10.6 + rnd() * 1.2, 7.4 + i * .65, 1 + rnd() * .3, rnd() > .5); planter(E, 'clump', 9.4 + rnd() * 1.2, 7.4 + i * .65, 1 + rnd() * .3, rnd() > .5); }
  farForest(E, rnd, 60);
  return { view: { az: 32, r: 54, h: 5, tgt: [0, 8.6, 1], fov: 30 * RAD, sy: -.08, k: .8 } };
}
function buildMeadow(E) {
  const g = new Geo(); lawn(g); E.addStatic(g);
  const rnd = rng(37);
  for (let i = 0; i < 34; i++) { const a = rnd() * 6.283, r = 30 + rnd() * 30, k = rnd(); planter(E, k < .5 ? 'birch' : k < .82 ? 'broad' : 'spruce', r * Math.sin(a), r * Math.cos(a), k < .82 ? 8 + rnd() * 5 : 12 + rnd() * 6, rnd() > .5); }
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.283, r = 5 + rnd() * 16; planter(E, 'clump', r * Math.sin(a), r * Math.cos(a), 1 + rnd() * .7, rnd() > .5); }
  farForest(E, rnd, 80);
}
const MODELS = { villa: buildVilla, bungalow: buildBungalow, apartment: buildApartment, meadow: buildMeadow };

/* ---------- Views ---------- */
export const HERO_VIEW = { az: 24, r: 38, h: 4.3, tgt: [-2.9, 3.1, 1.5], fov: 30 * RAD, sy: -.17, k: 1.45 };
export const ROOM_VIEWS = [
  { name: 'Entrance', az: 14, r: 12, h: 2.2, tgt: [5.1, 1.6, 4.6], fov: 30 * RAD, sy: -.04, k: 1.2, on: { door: 1, lights: 1 } },
  { name: 'Living room', az: 356, r: 14, h: 2.3, tgt: [-2.6, 1.5, 3.6], fov: 30 * RAD, sy: -.04, k: 1.2, on: { lights: 1 } },
  { name: 'Bedroom suite', az: 338, r: 14, h: 5.4, tgt: [-5, 5.1, 5.2], fov: 30 * RAD, sy: -.06, k: 1.2, on: { shades: 1, lights: 1 } },
  { name: 'Garden', az: 64, r: 19, h: 3.6, tgt: [-4.5, .8, 10.5], fov: 30 * RAD, sy: -.06, k: 1.2, on: { garden: 1, cams: 1 } }
];
function orbitEye(v, asp) { const a = v.az * RAD, r = v.r * Math.max(1, (v.k || 1.45) / asp); return { eye: [v.tgt[0] + r * Math.sin(a), v.h, v.tgt[2] + r * Math.cos(a)], tgt: v.tgt, fov: v.fov, sx: 0, sy: v.sy }; }
function lerpView(a, b, t) { const d = ((b.az - a.az + 540) % 360) - 180, L = (x, y) => x + (y - x) * t;
  return { az: (a.az + d * t + 360) % 360, r: L(a.r, b.r), h: L(a.h, b.h), tgt: [L(a.tgt[0], b.tgt[0]), L(a.tgt[1], b.tgt[1]), L(a.tgt[2], b.tgt[2])], fov: L(a.fov, b.fov), sy: L(a.sy, b.sy), k: L(a.k, b.k) }; }
const facing = (dv, eye) => { const a = dv.anchor, dx = eye[0] - a[0], dy = eye[1] - a[1], dz = eye[2] - a[2]; return (dx * dv.n[0] + dy * dv.n[1] + dz * dv.n[2]) / Math.hypot(dx, dy, dz); };
const REDUCE = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* What each device shows comes from three hands, the nearest first: the visitor's (user: a switch pressed on the
   page stays as they set it), the scroll's (hold: a device the story works directly, 0 to 1) and its chapter's
   (set: on or off, eased over --dur-state). When the visitor lets go, the device eases back to the story. */
function deviceRig(E, villa, initial) {
  const D = addDevices(E, villa), st = {}, held = {}, ov = {}, out = {}, shown = {};
  for (const k in D) { const on = initial[k] ? 1 : 0; st[k] = { t: on, to: on }; D[k].set(shown[k] = smooth(on)); }
  const mix = (a, b, t) => a + (b - a) * t;
  const want = k => { const o = ov[k]; return o ? mix(o.from, o.to, o.lin ? o.w : smooth(o.w)) : held[k] != null ? held[k] : smooth(st[k].t); };
  /* only what moves (a door, a curtain) asks for the sun's shadows again; a light changing does not */
  const put = k => { let v = want(k); const o = out[k]; if (o) v = mix(v, o.from, smooth(o.w));
    if (v === shown[k]) return false; shown[k] = v; D[k].set(v); if (D[k].geo) E.shadowDirty = true; return true; };
  return {
    D, st,
    set(map) { for (const k in map) if (st[k]) st[k].to = map[k] ? 1 : 0; },
    value: k => shown[k],
    /* hold: a device the scroll works directly (0 to 1), or null to hand it back to its chapter's state */
    hold(k, x) { if (!D[k] || held[k] === x) return false; held[k] = x; return put(k); },
    /* user: the visitor sets a device to v, reached in sec seconds (o.from: where it starts, if not where it is;
       o.lin: at an even pace). user(k, null) gives it back. */
    user(k, v, sec, o) { if (!D[k]) return;
      if (v == null) { if (ov[k]) { delete ov[k]; if (Math.abs(want(k) - shown[k]) > .03) out[k] = { from: shown[k], w: 1 }; } return; }
      delete out[k]; sec = sec || .6; if (REDUCE()) sec = Math.min(sec, .3);
      ov[k] = { from: o && o.from != null ? o.from : shown[k], to: v, w: 0, sp: 1 / sec, lin: !!(o && o.lin) }; },
    step(dt) { let moving = false; const sp = REDUCE() ? 1 / .3 : 1 / 1.5;
      for (const k in st) { const s = st[k]; if (s.t !== s.to) { s.t = s.to > s.t ? Math.min(s.to, s.t + dt * sp) : Math.max(s.to, s.t - dt * sp); moving = true; } }
      for (const k in ov) { const o = ov[k]; if (o.w < 1) { o.w = Math.min(1, o.w + dt * o.sp); moving = true; } }
      for (const k in out) { const o = out[k]; o.w -= dt / .5; if (o.w <= 0) delete out[k]; moving = true; }
      for (const k in D) if (put(k)) moving = true;
      return moving; }
  };
}
function themeWatch(fn, L) { const mo = new MutationObserver(fn); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); if (L) L.add(() => mo.disconnect()); return mo; }
/* A scene's lifetime: everything it starts registers its own undo here, and an aborted signal runs them all. */
function lifetime(signal) {
  const fns = [];
  const L = { dead: false,
    add(f) { if (L.dead) { try { f(); } catch (e) { /* already gone */ } } else fns.push(f); return f; },
    on(el, type, fn, opts) { el.addEventListener(type, fn, opts); L.add(() => el.removeEventListener(type, fn, opts)); },
    kill() { if (L.dead) return; L.dead = true; while (fns.length) { try { fns.pop()(); } catch (e) { /* already gone */ } } } };
  if (signal) { if (signal.aborted) L.kill(); else signal.addEventListener('abort', () => L.kill(), { once: true }); }
  return L;
}
function release(E) { try { E.r.dispose(); E.r.forceContextLoss(); } catch (e) { /* context already lost */ } }

/* ---------- Boot, lazy start, render pacing ---------- */
async function boot(canvas, o, L) {
  try { const P = await textures(); if (L && L.dead) return null;
    const E = new Engine(canvas, o || {}, P); if (L) L.add(() => release(E));
    if (/[?&]gdebug\b/.test(location.search)) (window.__g = window.__g || []).push(E); return E; }
  catch (e) { console.warn('[house-scene]', e); return null; }
}
/* Start a scene only when it comes within 400 px of the viewport, so a page pays for the scenes it shows. */
function near(el, fn, margin, L) {
  if (!('IntersectionObserver' in window)) return fn();
  const io = new IntersectionObserver(en => { if (en.some(x => x.isIntersecting)) { io.disconnect(); if (!(L && L.dead)) fn(); } }, { rootMargin: margin || '400px 0px' });
  io.observe(el); if (L) L.add(() => io.disconnect());
}
function onVis(el, cb, L) { if ('IntersectionObserver' in window) { const io = new IntersectionObserver(en => cb(en[0].isIntersecting)); io.observe(el); if (L) L.add(() => io.disconnect()); } }
/* One loop per scene. step(dt) returns true while something moves; then every frame draws and its interval
   feeds the dynamic-resolution governor. Idle, only the pool ripples, at 30 fps; nothing draws off screen. */
function run(E, step, draw, o = {}, L) {
  let last = 0, lastDraw = 0, drew = false, id = 0, drawn = 0;
  if (L) L.add(() => cancelAnimationFrame(id));
  const f = now => {
    if (L && L.dead) return;
    const ms = last ? now - last : 16; last = now;
    const moving = step(Math.min(ms / 1000, E.soft ? .5 : .05), now);
    E.pace(ms, moving);
    if (E.resize()) o.dirty = true;
    drew = false;
    /* nothing moving: the picture is redrawn only for what moves on its own, the pool's ripple (30 a second) and
       the stars (10), and not at all when neither is in it */
    const idleTick = o.ripple && !E.soft && (E.poolOn ? now - lastDraw > 32 : E.g.stars.visible && now - lastDraw > 100);
    if (o.vis !== false && (moving || o.dirty || idleTick)) { E.time = now / 1000; draw(); o.dirty = false; lastDraw = now; drew = true;
      if (++drawn === 2) E.warm(); }
    /* the first quiet frame after the programs are ready: draw the unseen warm-up frame and settle the resolution */
    else if (o.vis !== false && !moving && (E.primeReady ? E.prime(now) : E.settle(now))) o.dirty = true;
    id = requestAnimationFrame(f);
  };
  id = requestAnimationFrame(f);
  return o;
}

/* ---------- Hero: the immersive header (section 03) ---------- */
export async function hero(root, signal) {
  const L = lifetime(signal), canvas = root.querySelector('canvas');
  const E = await boot(canvas, {}, L);
  if (!E) { if (!L.dead) document.documentElement.classList.add('no3d'); return null; }
  E.setRing(280, -10, 98, 6);
  const villa = buildVilla(E), initial = {};
  for (const k in DEVICES) initial[k] = !!root.querySelector('[data-k="' + k + '"].on');
  const rig = deviceRig(E, villa, initial);
  // data-sy on the section lowers (more negative) or raises the house in the frame; HERO_VIEW.sy is the default.
  const cam = Object.assign({}, HERO_VIEW, isFinite(parseFloat(root.dataset.sy)) ? { sy: parseFloat(root.dataset.sy) } : {}), orbitEl = root.querySelector('[data-g="orbit"]');
  let target = orbitEl ? +(orbitEl.dataset.az || 24) : 24, intro = !E.soft && !REDUCE(), turnTo = null, drag = null, input = false, first = true;
  const st = { dirty: true, ripple: true, vis: true };
  const paint = () => { E.setPage(cssColor(root)); E.setNight(isDark()); st.dirty = true; };
  cam.az = intro ? 58 : target; paint(); themeWatch(paint, L);
  const setOrbit = (az, hold) => { if (orbitEl) orbitEl.dispatchEvent(new CustomEvent('g:orbit-set', { detail: { az, hold } })); else target = az; };
  L.on(root, 'g:orbit', e => { target = e.detail.az; if (!intro && !drag && turnTo == null) { cam.az = target; input = true; } });
  L.on(root, 'g:devices', e => { const m = e.detail;
    for (const k in m) { if (!rig.st[k]) continue; const to = m[k] ? 1 : 0; if (rig.st[k].to !== to && facing(rig.D[k], view().eye) < .3) turnTo = rig.D[k].pref; }
    rig.set(m); st.dirty = true; });
  root.querySelectorAll('[data-k]').forEach(el => L.on(el, 'pointerenter', () => setOrbit(cam.az, 5000)));
  L.on(canvas, 'pointerdown', e => { drag = { x: e.clientX, az: cam.az }; canvas.setPointerCapture(e.pointerId); canvas.classList.add('grabbing'); turnTo = null; intro = false; });
  L.on(canvas, 'pointermove', e => { if (!drag) return; cam.az = (((drag.az - (e.clientX - drag.x) * .2) % 360) + 360) % 360; setOrbit(cam.az, 3500); input = true; });
  const up = () => { if (drag) { drag = null; canvas.classList.remove('grabbing'); setOrbit(cam.az, 3500); } };
  L.on(canvas, 'pointerup', up); L.on(canvas, 'pointercancel', up);
  onVis(root, v => { st.vis = v; if (v) st.dirty = true; }, L);
  const anchors = {}; for (const k in DEVICES) { const b = root.querySelector('.g-hs[data-k="' + k + '"]'); if (b) anchors[k] = b.closest('.g-hs-anchor'); }
  function view() { return orbitEye(cam, E.cv.clientWidth / Math.max(1, E.cv.clientHeight)); }
  function place(v) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    for (const k in anchors) { const dv = rig.D[k], p = E.project(dv.anchor), el = anchors[k];
      const ok = !!p && facing(dv, v.eye) > .14 && p.x > 24 && p.x < w - 24 && p.y > 96 && p.y < h - 130;
      el.classList.toggle('off', !ok); if (p) el.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; }
  }
  run(E, dt => {
    let moving = rig.step(dt) || input || !!drag; input = false;
    if (turnTo != null) { const d = ((turnTo - cam.az + 540) % 360) - 180; if (Math.abs(d) < .3) { cam.az = (turnTo + 360) % 360; turnTo = null; } else cam.az = (cam.az + d * Math.min(1, dt * 3) + 360) % 360; setOrbit(cam.az, 3500); moving = true; }
    else if (intro) { const d = ((target - cam.az + 540) % 360) - 180; if (Math.abs(d) < .3) { intro = false; cam.az = target; } else cam.az = (cam.az + d * Math.min(1, dt * 3) + 360) % 360; moving = true; }
    return moving;
  }, () => {
    const v = view(); E.render(v); place(v);
    if (first) { first = false; root.classList.add('ready'); root.dispatchEvent(new CustomEvent('hillhouse:ready')); }
  }, st, L);
  return { engine: E, rig, dispose: () => L.kill() };
}

/* ---------- Rooms: one live canvas, the camera walks from room to room ---------- */
export function rooms(canvas, list, signal) {
  const L = lifetime(signal);
  return new Promise(done => { L.add(() => done(null)); near(canvas, async () => {
    const E = await boot(canvas, {}, L); if (!E) return done(null);
    E.setRing(280, -10, 98, 6);
    const villa = buildVilla(E), items = [...list.querySelectorAll(':scope > li')];
    let cur = Math.max(0, items.findIndex(li => li.classList.contains('on'))), from = ROOM_VIEWS[cur], to = from, k = 1;
    const rig = deviceRig(E, villa, ROOM_VIEWS[cur].on), st = { dirty: true, ripple: true, vis: true };
    const paint = () => { E.setPage(cssColor(canvas.parentElement)); E.setNight(isDark()); st.dirty = true; }; paint(); themeWatch(paint, L);
    const mo = new MutationObserver(() => { const i = items.findIndex(li => li.classList.contains('on')); if (i < 0 || i === cur) return;
      from = lerpView(from, to, smooth(k)); to = ROOM_VIEWS[i]; k = REDUCE() ? 1 : 0; cur = i;
      const map = {}; for (const key in DEVICES) map[key] = !!ROOM_VIEWS[i].on[key]; rig.set(map); st.dirty = true; });
    mo.observe(list, { subtree: true, attributes: true, attributeFilter: ['class'] }); L.add(() => mo.disconnect());
    onVis(canvas, v => { st.vis = v; if (v) st.dirty = true; }, L);
    run(E, dt => { let m = rig.step(dt); if (k < 1) { k = Math.min(1, k + dt / 1.6); m = true; } return m; },
      () => { E.render(orbitEye(lerpView(from, to, smooth(k)), E.cv.clientWidth / Math.max(1, E.cv.clientHeight))); canvas.classList.add('ready'); }, st, L);
    done({ engine: E, dispose: () => L.kill() });
  }, null, L); });
}

/* ---------- Stills: one engine draws a picture into each canvas (project cards, posters) ---------- */
export function stills(items, signal) {
  if (!items.length) return Promise.resolve(null);
  const L = lifetime(signal);
  return new Promise(done => { L.add(() => done(null)); near(items[0].canvas.closest('section') || items[0].canvas, async () => {
    const off = document.createElement('canvas'), E = await boot(off, { size: [2, 2], keep: true }, L); if (!E) return done(null);
    E.setRing(280, -10, 98, 6);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const draw = () => {
      for (const it of items) {
        const c = it.canvas, w = Math.max(2, Math.round(c.clientWidth * dpr)), h = Math.max(2, Math.round(c.clientHeight * dpr));
        E.reset(); const res = MODELS[it.model || 'villa'](E) || {};
        if ((it.model || 'villa') === 'villa') deviceRig(E, res, it.on || { lights: 1, cams: 1 });
        E.setPage(cssColor(c.parentElement)); E.setNight(it.night != null ? it.night : isDark());
        E.fixed = [w, h]; E.resize(); E.time = 0;
        E.render(orbitEye(Object.assign({}, it.view || res.view || HERO_VIEW), w / h));
        c.width = w; c.height = h; c.getContext('2d').drawImage(off, 0, 0); c.classList.add('ready');
      }
    };
    draw(); themeWatch(draw, L);
    done({ engine: E, redraw: draw, dispose: () => L.kill() });
  }, null, L); });
}

/* ---------- Section breakers (section 08) ---------- */
export function band(canvas, o = {}) {
  const L = lifetime(o.signal);
  return new Promise(done => { L.add(() => done(null)); near(canvas, async () => {
    const model = o.model || 'meadow', E = await boot(canvas, { ao: model !== 'meadow' && undefined }, L); if (!E) return done(null);
    E.setRing(280, -10, 98, 6);
    const res = MODELS[model](E) || {};
    if (model === 'villa') deviceRig(E, res, o.on || { lights: 1, shades: 0, door: 0, cams: 1, garden: 1 });
    const host = canvas.parentElement, prop = n => getComputedStyle(host).getPropertyValue(n).trim(), st = { dirty: true, vis: true };
    const paint = () => {
      const top = o.top || prop('--band-top'), bot = o.bottom || prop('--band-bottom');
      E.setPage(top ? cssColor(top) : cssColor(host), bot ? cssColor(bot) : null); E.setNight(o.night != null ? o.night : isDark()); st.dirty = true; };
    paint(); themeWatch(paint, L);
    const base = o.view || { az: 200, r: 0, h: 1.7, fov: 14 * RAD, sy: -.2 }, scrollK = o.scroll == null ? .05 : o.scroll;
    L.on(window, 'scroll', () => { st.dirty = true; }, { passive: true });
    onVis(canvas, v => { st.vis = v; if (v) st.dirty = true; }, L);
    const view = () => {
      const az = (base.az + scrollY * scrollK) % 360;
      if (!base.r) { const a = az * RAD; return { eye: [0, base.h, 0], tgt: [-Math.sin(a) * 100, base.h, -Math.cos(a) * 100], fov: base.fov, sx: 0, sy: base.sy }; }
      return orbitEye(Object.assign({}, base, { az }), E.cv.clientWidth / Math.max(1, E.cv.clientHeight));
    };
    run(E, () => false, () => { E.render(view()); canvas.classList.add('ready'); }, st, L);
    done({ engine: E, dispose: () => L.kill() });
  }, null, L); });
}

/* ---------- Story: one house held on screen while the home page scrolls past it ----------
   The page is a run of chapters; each names a shot here. Between chapters the camera flies (eased by the page's
   storyline), the sky turns from noon to night, the environment can dissolve to a studio floor and come back,
   the house can turn to a white model or open as a cutaway plan, and each chapter switches on its own systems. */
export const ANCHORS = {
  lights: { p: [-.5, 1.7, 4.5], n: [0, 0, 1] }, shades: { p: [-5, 5.35, 5.6], n: [0, 0, 1] },
  climate: { p: [-8.64, .6, 0], n: [-1, 0, 0] }, door: { p: [5.3, 1.7, 4.5], n: [0, 0, 1] },
  cams: { p: [-9.7, 5.93, 5.7], n: [-.7, 0, .7] }, garden: { p: [5.3, .9, 11], n: [0, .45, .89] },
  lock: { p: [5.86, 1.09, 4.6], n: [0, 0, 1] }, bell: { p: [6.34, 1.255, 4.53], n: [0, 0, 1] },
  strip: { p: [-5.5, 3.02, 1.55], n: [0, -1, 0] }, ac: { p: [-7.44, 2.3, .1], n: [1, 0, 0] },
  path: { p: [6.45, .48, 12.97], n: [0, .3, .95] }, cam2: { p: [6.5, 2.69, 5.97], n: [.3, 0, .95] },
  e1: { p: [-5, 5.7, 5.12], n: [0, 0, 1], two: 1 },
  /* the close-ups' own labels, each just under (or beside) what it names */
  switch: { p: [-7.655, 1.115, 1.3], n: [1, 0, 0] }, t1: { p: [-7.655, 1.6, 1.21], n: [1, 0, 0] },
  fp2: { p: [-7.6, 2.47, -3.86], n: [1, 0, 0] }, bsw: { p: [-6.92, 4.185, -1.68], n: [0, 0, 1] },
  rLiving: { p: [-5.2, .3, 1.7], n: [0, 1, 0] }, rDining: { p: [.5, .3, 2.5], n: [0, 1, 0] },
  rKitchen: { p: [1, 1.1, -1.2], n: [0, 1, 0] }, rHall: { p: [5.6, .3, .4], n: [0, 1, 0] },
  /* Good night's notes on the house seen whole: the living-room glass, the front door, the corner camera, the
     path, and whoever comes up it while the house is away (D.visitor moves this one) */
  nLights: { p: [-4.4, 1.7, 4.5], n: [0, 0, 1] }, nDoor: { p: [5.3, 1.55, 4.5], n: [0, 0, 1] }, nCams: { p: [-9.6, 5.93, 5.7], n: [0, 0, 1] },
  nPath: { p: [6.45, .62, 10.4], n: [0, .3, .95] }, visitor: { p: [5.3, 2.02, 16.2], n: [0, 0, 1] }
};
/* A shot is an orbit around tgt: azimuth (deg), radius and absolute eye height, vertical fov (deg). sx and sy
   shift the lens (the house sits right of the words on a wide screen, above them on a phone: syN). On a screen
   narrower than kAsp the camera backs away (push 1) or widens its lens (push 0, for rooms). drift turns the
   camera a few degrees while a chapter is read; env 0 dissolves the surroundings, clay whitens the house, cut
   opens it at that height; via bends the flight in; scrub ties a door to the scroll (slide: the living-room glass,
   door: the front door); lean draws the camera toward the system in focus; fade
   dissolves the surroundings across the hold, so the last chapter leaves the house on the footer's own ground.
   walk: the flight in looks where it is going, as a person walking does. As [from, to], the stretch of the flight
   over which that look ahead gives way to the shot itself: early for a flight that leaves the house, so the camera
   turns back to it lit rather than out at the dark.
   beats: the room chapters' product tour. After the chapter's own shot the camera moves in close on each device in
   turn and rests on it: k, the device (its label and its row in the chapter); tgt, the point it frames; eye, where
   it looks from (or push, how far in from the chapter's shot along the line of sight); size, the frame's height in
   metres at tgt (or fov, degrees); via, points the move passes through; scrub [key, from, to], a device that works
   with the scroll while it is in view (-1 the start of the move in, 0 to 1 across the rest on it); tap, the device
   the visitor can work there, by its switch on the page or by touching the thing itself.
   night [from, to]: the stretch of a chapter's hold over which the house is put to bed (D.night). */
export const SHOTS = {
  hero: { tgt: [-2.9, 3.1, 1.5], az: 24, r: 38, h: 4.3, fov: 30, sx: -.08, sy: -.38, syN: -.22, kAsp: 1.2, drift: 8, on: { cams: 1 } },
  systems: { tgt: [-1.6, 2.4, 1.2], az: 334, r: 47, h: 17.5, fov: 30, sx: .34, sy: -.02, syN: .3, kAsp: 1.1, drift: 10, env: 0, clay: .6, lean: .32,
    cycle: ['lights', 'shades', 'climate', 'door', 'cams'], on: {} },
  entrance: { tgt: [5.8, 1.75, 4.6], az: 22, r: 7.8, h: 1.75, fov: 30, sx: .3, syN: .32, kAsp: .9, drift: 5, on: { cams: 1, keys: 1 },
    beats: [
      { k: 'cam2', tgt: [6.5, 2.76, 5.93], push: .72, size: .5 },
      { k: 'bell', tgt: [6.34, 1.33, 4.53], push: .8, size: .42 },
      { k: 'lock', tgt: [5.895, 1.25, 4.56], push: .8, size: .5, tap: 'arrive' },
      /* and you come home: by now it is dusk (the chapter's light goes as it is read). From the path the porch
         light comes on, the lock opens, the door swings in and the hall lights up behind it */
      { k: 'lock', eye: [5.75, 1.62, 9.4], tgt: [5.35, 1.45, 4.2], fov: 34, scrub: ['arrive', -1, .62], tap: 'arrive' }] },
  /* in through the front door, along the hall and into the living room */
  living: { tgt: [-6.4, 1.45, .2], az: 64.8, r: 7.5, h: 1.62, fov: 52, push: 0, sx: .22, syN: .18, kAsp: 1.5, drift: 4, scrub: 'slide', walk: 1,
    via: [[5.5, 1.62, 6.8], [5.5, 1.62, 4.3], [5.2, 1.62, 2.75], [3.5, 1.62, 2.85]],
    on: { lights: 1, climate: 1, cams: 1 },
    beats: [
      { k: 'strip', eye: [-2.75, 1.55, 3.35], tgt: [-5.5, 2.3, 1.2], size: 2.5, scrub: ['lights', -.2, .65], tap: 'lights' },
      { k: 'switch', eye: [-6.15, 1.32, 1.62], tgt: [-7.68, 1.2, 1.3], size: .36, tap: 'lights' },
      { k: 'ac', also: ['t1'], eye: [-4.5, 1.8, 1.7], tgt: [-7.6, 2.0, .55], size: 1.9, tap: 'climate' },
      /* the presence sensor: the floor above wipes away and the camera rises to look down into the room, the sensor
         in the far corner and its map of the floor below it, as its app shows the room */
      { k: 'fp2', eye: [-.2, 7.4, 5.4], tgt: [-5.5, .9, -1.4], size: 8.4, sizeN: 14, cut: 3.02, dof: .2, scrub: ['presence', -.4, .95, 1] }] },
  /* dusk: up out of the living room and back over the garden, the house lit behind it */
  garden: { tgt: [-3.5, 1, 9.6], az: 62, r: 21, h: 3.4, fov: 32, sx: .26, syN: .3, kAsp: 1.1, drift: 6,
    on: { garden: 1, cams: 1, lights: 1, climate: 1, porch: 1 },
    beats: [
      { k: 'path', eye: [5.3, 1.05, 14.9], tgt: [6.45, .55, 12.9], size: 1.0, scrub: ['garden', -.3, .7], tap: 'garden' },
      { k: 'cams', eye: [-11.3, 5.2, 7.6], tgt: [-9.7, 6.02, 5.72], size: .55 }] },
  /* night: back from the corner camera to the bedroom window, then in through it */
  bedroom: { tgt: [-5, 5.05, 5.4], az: 350, r: 14, h: 3.9, fov: 30, sx: .28, syN: .32, kAsp: .95, drift: 5,
    on: { shades: 1, bed: 1, cams: 1, lights: 1, garden: 1, porch: 1 },
    beats: [
      { k: 'bsw', eye: [-6.6, 4.62, 0], tgt: [-6.92, 4.27, -1.68], size: .5, via: [[-5.75, 5.3, 7.4], [-5.75, 5.2, 4.7]], tap: 'bed' },
      /* then it turns round from the foot of the bed to the window's west half, where the curtain and its motor
         run from gathered open at the edge of the frame to closed in the middle */
      { k: 'e1', eye: [-5.4, 5.1, .2], tgt: [-6.35, 5.2, 5.14], size: 3.5, sizeN: 6.4, turn: 1, scrub: ['shades', .05, .85], tap: 'shades' }] },
  /* Good night: out along the landing, through the glass onto the terrace and away to where the day began, the
     whole house in the frame as it was at noon, now lit from inside. Over the hold it is put to bed (night). */
  night: { tgt: [-2.2, 2.9, 1.5], az: 27, r: 40, h: 4.7, fov: 30, sx: .25, sy: -.04, syN: .3, kAsp: 1.25, drift: 6, walk: [.22, .54],
    via: [[-3.2, 5.1, 4.35], [1.4, 5.1, 2.4], [4.6, 5.4, 2.2]], night: [.16, .8],
    on: { lights: 1, bed: 1, shades: 1, garden: 1, cams: 1, porch: 1 } },
  /* the last chapter: the house at night with its roof off turns into its own plan, drawn on the night page, as the
     estimate is read (see flatten) */
  plan: { tgt: [-.9, .4, .6], az: 16, r: 26.5, h: 31, fov: 30, sx: .36, syN: .42, kAsp: 1.2, drift: 6, env: 0, clay: .1, cut: 3.02,
    flat: { at: [.06, .6], az: 0, tgt: [-1.9, .4, 3.5], size: 17, w: 42, fov: 3, cut: 1.25, tgtN: [-1.2, .4, 2.4], wN: 24, syN: .55 },
    on: { lights: 1, door: 1, climate: 1, garden: 1 } },
  process: { tgt: [-.9, .4, .3], az: 310, r: 25, h: 29, fov: 30, sx: .36, syN: .3, kAsp: 1.2, drift: 14, env: 0, clay: .1, cut: 3.02,
    on: { lights: 1, door: 1, climate: 1, garden: 1, cams: 1 } },
  proof: { tgt: [-1.2, 3, 0], az: 206, r: 50, h: 7.5, fov: 30, sx: .42, sy: -.04, syN: .4, kAsp: 1.2, drift: 12, on: { lights: 1, shades: 1, bed: 1, cams: 1, garden: 1, porch: 1 } },
  journal: { tgt: [-1, 2, 1], az: 128, r: 52, h: 22, fov: 28, sx: .36, syN: .42, kAsp: 1.2, drift: 16, fade: 1, on: { lights: 1, shades: 1, bed: 1, garden: 1, cams: 1 } }
};
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
function shotCam(sh, p, asp) {
  const az = (sh.az + (sh.drift || 0) * (p - .5)) * RAD, need = Math.max(1, (sh.kAsp || 1.45) / asp), push = sh.push != null ? sh.push : 1;
  const r = sh.r * Math.pow(need, push), fw = Math.pow(need, 1 - push), w = ss(.8, 1.2, asp);
  let fov = sh.fov * RAD; if (fw > 1) fov = Math.min(80 * RAD, 2 * Math.atan(Math.tan(fov / 2) * fw));
  const c = { eye: [sh.tgt[0] + r * Math.sin(az), sh.h, sh.tgt[2] + r * Math.cos(az)], tgt: sh.tgt, fov,
    sx: (sh.sx || 0) * w, sy: lerp(sh.syN != null ? sh.syN : (sh.sy || 0), sh.sy || 0, w),
    cut: Math.min(sh.cut || 99, 7.2), env: (sh.env != null ? sh.env : 1) * (1 - (sh.fade || 0) * ss(.3, 1, p)), clay: sh.clay || 0, nw: 1 - w };
  return sh.flat ? flatten(c, sh.flat, p, asp) : c;
}
/* Gargoyle addition: the house turning into its own drawing over a chapter's hold. flat: at, the stretch of the
   hold it takes; az, which way up the plan sits; tgt, the middle of the sheet; size, the height to fit, and w, the
   width; fov, the lens it ends on; cut, the plan height. On a portrait phone, where the words fill the lower half,
   tgtN, wN and syN place it above them. The camera rises to look straight down while it backs away and
   the lens narrows, a dolly zoom, so the house keeps its size on screen as its perspective goes flat. The walls
   drop to the plan height and the light and colour give way to lines (draw). */
function flatten(c, F, p, asp) {
  const f = smooth(ss(F.at[0], F.at[1], p));
  if (f <= 0) return c;
  const v = [c.eye[0] - c.tgt[0], c.eye[1] - c.tgt[1], c.eye[2] - c.tgt[2]], d0 = Math.hypot(v[0], v[1], v[2]);
  const az0 = Math.atan2(v[0], v[2]), pt0 = Math.asin(v[1] / d0);
  let da = F.az * RAD - az0; while (da > PI) da -= 2 * PI; while (da < -PI) da += 2 * PI;
  const t0 = Math.tan(c.fov / 2), t1 = Math.tan(F.fov * RAD / 2), S0 = 2 * d0 * t0, S1 = Math.max(F.size, lerp(F.w, F.wN || F.w, c.nw) / asp);
  const tf = t0 * Math.pow(t1 / t0, f), d = S0 * Math.pow(S1 / S0, f) / 2 / tf, a = az0 + da * f, pt = lerp(pt0, PI / 2 - .002, f);
  const T = F.tgtN ? lerp3(F.tgt, F.tgtN, c.nw) : F.tgt, tgt = T ? lerp3(c.tgt, T, f) : c.tgt, eye = [tgt[0] + d * Math.cos(pt) * Math.sin(a), tgt[1] + d * Math.sin(pt), tgt[2] + d * Math.cos(pt) * Math.cos(a)];
  return Object.assign({}, c, { eye, tgt, sy: F.syN != null ? lerp(c.sy, F.syN, f * c.nw) : c.sy, fov: 2 * Math.atan(tf), near: Math.max(.4, d * .75 - 25), far: d + 160, fogK: d0 / d,
    cut: lerp(c.cut, F.cut, ss(.25, .75, f)), draw: ss(.5, 1, f) });
}
/* A path through points (Catmull-Rom, spaced by length), so a flight bends smoothly through doors and windows. */
function pathAt(P, t) {
  if (P.length < 3) return lerp3(P[0], P[P.length - 1], t);
  const L = []; let tot = 0;
  for (let i = 0; i < P.length - 1; i++) { const l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1], P[i + 1][2] - P[i][2]); L.push(l); tot += l; }
  let d = clamp(t, 0, 1) * tot, i = 0; while (i < L.length - 1 && d > L[i]) { d -= L[i]; i++; }
  const u = L[i] ? d / L[i] : 0, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)], u2 = u * u, u3 = u2 * u;
  return [0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * u2 + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * u3));
}
/* Between two cameras: the eye along the path, the aim and the framing eased, the lens zoomed evenly (in the
   tangent of its half angle), and with walk the aim swings to where the camera is heading while it travels. */
/* Aim between two points by turning: yaw the short way round, pitch and distance evenly, so a camera can turn its
   back on one thing to face another without the aim passing through the lens. */
function aim(eye, ta, tb, w) {
  const da = [ta[0] - eye[0], ta[1] - eye[1], ta[2] - eye[2]], db = [tb[0] - eye[0], tb[1] - eye[1], tb[2] - eye[2]];
  const la = Math.hypot(...da) || 1, lb = Math.hypot(...db) || 1, ya = Math.atan2(da[0], da[2]);
  let dy = Math.atan2(db[0], db[2]) - ya; while (dy > PI) dy -= 2 * PI; while (dy < -PI) dy += 2 * PI;
  const y = ya + dy * w, p = lerp(Math.asin(clamp(da[1] / la, -1, 1)), Math.asin(clamp(db[1] / lb, -1, 1)), w), l = lerp(la, lb, w);
  return [eye[0] + Math.sin(y) * Math.cos(p) * l, eye[1] + Math.sin(p) * l, eye[2] + Math.cos(y) * Math.cos(p) * l];
}
function blend(a, b, t, via, walk, turn) {
  const pts = via ? [a.eye, ...via, b.eye] : [a.eye, b.eye], eye = pathAt(pts, t);
  let tgt = turn ? aim(eye, a.tgt, b.tgt, smooth(t)) : lerp3(a.tgt, b.tgt, t);
  if (walk) { const ah = pathAt(pts, Math.min(1, t + .08)), dx = ah[0] - eye[0], dz = ah[2] - eye[2], l = Math.hypot(dx, dz);
    const [w0, w1] = Array.isArray(walk) ? walk : [.7, .94], w = ss(.04, .26, t) * (1 - ss(w0, w1, t));
    if (l > 1e-3 && w > 0) tgt = aim(eye, tgt, [eye[0] + dx / l * 4, eye[1] - .12, eye[2] + dz / l * 4], w); }
  const ta = Math.tan(a.fov / 2), tb = Math.tan(b.fov / 2);
  return { eye, tgt, fov: 2 * Math.atan(ta * Math.pow(tb / ta, t)), sx: lerp(a.sx, b.sx, t), sy: lerp(a.sy, b.sy, t),
    cut: lerp(a.cut, b.cut, t), env: lerp(a.env, b.env, t), clay: lerp(a.clay, b.clay, t),
    draw: lerp(a.draw || 0, b.draw || 0, t), fogK: lerp(a.fogK || 1, b.fogK || 1, t), near: Math.min(a.near || .4, b.near || .4), focus: lerp(a.focus || 10, b.focus || 10, t), dof: lerp(a.dof || 0, b.dof || 0, t) };
}
/* A chapter's hold as keyframes: its own shot (resting DW0, drifting), then each beat (moving MV, resting DW and
   easing a few centimetres closer while it rests). Returns the camera with beat (the keyframe in view), bw (how
   squarely: 1 at rest, 0 mid-move) and x, the position along the hold in those units. */
const DW0 = .8, DW = 1, MV = 1.1;
function beatCam(b, base, k) {
  const e0 = b.eye || lerp3(base.eye, b.tgt, b.push || .75), eye = lerp3(e0, b.tgt, .045 * k);
  const d = Math.hypot(eye[0] - b.tgt[0], eye[1] - b.tgt[1], eye[2] - b.tgt[2]);
  /* sizeN: the height to fit on a portrait phone, where only the top half shows above the words */
  const size = b.sizeN ? lerp(b.size, b.sizeN, base.nw || 0) : b.size;
  const fov = b.fov ? b.fov * RAD : 2 * Math.atan(size / 2 / Math.hypot(e0[0] - b.tgt[0], e0[1] - b.tgt[1], e0[2] - b.tgt[2]));
  /* on a phone the words fill the lower half, so a close-up sits higher in the frame */
  return Object.assign({}, base, { eye, tgt: b.tgt, fov, near: Math.min(.4, d * .25), focus: d, dof: b.dof != null ? b.dof : b.fov ? .35 : 1, cut: b.cut != null ? b.cut : base.cut, sy: base.sy + .16 * (base.nw || 0) });
}
function holdLen(sh) { return sh.beats ? DW0 + sh.beats.length * (MV + DW) : 1; }
/* where along the hold (0 to 1) keyframe i rests, for a scroll that jumps to it */
export function beatP(sh, i) { return !sh.beats ? .5 : i <= 0 ? DW0 * .5 / holdLen(sh) : (DW0 + (i - 1) * (MV + DW) + MV + DW * .5) / holdLen(sh); }
function holdCam(sh, p, asp) {
  if (!sh.beats) return Object.assign(shotCam(sh, p, asp), { beat: 0, bw: 1, x: p });
  const n = sh.beats.length, T = holdLen(sh), x = clamp(p, 0, 1) * T, base = shotCam(sh, 1, asp);
  const cam = (i, k) => i === 0 ? Object.assign(shotCam(sh, k, asp), { focus: 10, dof: 0 }) : beatCam(sh.beats[i - 1], base, k);
  if (x <= DW0) return Object.assign(cam(0, x / DW0), { beat: 0, bw: 1, x });
  const y = x - DW0, i = Math.min(n - 1, Math.floor(y / (MV + DW))), r = y - i * (MV + DW);
  if (r >= MV) return Object.assign(cam(i + 1, (r - MV) / DW), { beat: i + 1, bw: 1, x });
  const t = smooth(r / MV), ca = cam(i, 1), cb = cam(i + 1, 0), c = blend(ca, cb, t, sh.beats[i].via, 0, sh.beats[i].turn), bw = Math.abs(t * 2 - 1);
  /* a cut-away opens ahead of the camera and closes behind it, so the camera never rises through a floor that
     is still there */
  if (ca.cut !== cb.cut) c.cut = cb.cut < ca.cut ? lerp(ca.cut, cb.cut, ss(0, .2, t)) : lerp(ca.cut, cb.cut, ss(.8, 1, t));
  /* the lens while it travels: focused on what it is looking at and stopped down, so the move is seen sharp; it
     opens again as it comes to rest on the next device */
  c.focus = dist3(c.eye, c.tgt); c.dof *= bw * bw;
  return Object.assign(base, c, { beat: t < .5 ? i : i + 1, bw, x });
}
/* A device worked by the scroll in beat i: 0 before the move in, 1 once it has done its work. */
function scrubAt(sh, i, x) {
  const b = sh.beats[i], s0 = DW0 + i * (MV + DW), at = v => s0 + MV + v * DW + (v < 0 ? v * (MV - DW) : 0);
  return ss(at(b.scrub[1]), at(b.scrub[2]), x);
}
const dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function rotAbout(p, c, a) { const s = Math.sin(a), k = Math.cos(a), x = p[0] - c[0], z = p[2] - c[2]; return [c[0] + x * k + z * s, p[1], c[2] - x * s + z * k]; }

export async function story(stage, line, signal) {
  const L = lifetime(signal);
  /* The scene draws into a canvas of its own, made here and removed when the story ends, so a story started again
     on the same stage (a remount, a hot reload) never inherits a context the last one released. If the GPU drops
     the context while the story runs, the page falls back to its sky alone rather than a frozen frame. */
  const canvas = document.createElement('canvas'); canvas.className = 'hm-stage__scene';
  canvas.style.opacity = '0'; canvas.style.transition = 'none';      // its opacity is set here, frame by frame (engO)
  stage.prepend(canvas); L.add(() => { canvas.remove(); stage.classList.remove('ready'); });
  L.on(canvas, 'webglcontextlost', e => { if (!L.dead) { e.preventDefault(); document.documentElement.classList.add('no3d'); } });
  const E = await boot(canvas, {}, L);
  if (!E) { if (!L.dead) document.documentElement.classList.add('no3d'); return null; }
  E.setRing(280, -10, 98, 6); E.addStars();
  /* What the engine builds that the live house (live/live.js) draws too, kept as it is built: every moving part
     (doors, sliding glass, windows, the lock, the curtains, the condenser's fan, lit lenses and lamp heads) with the
     matrix and light the story sets on it, the devices' own hardware, and the devices' signals (camera cones, the
     presence map, the air from the AC, a visitor). The live house reads them every frame, so the two never differ. */
  const cap = { dyn: [], stat: [], glow: [] }, own = { addDyn: E.addDyn, addStatic: E.addStatic };
  let devs = false;
  E.addDyn = function (g, gg, x) { const r = own.addDyn.call(this, g, gg, x);
    cap.dyn.push({ g: g && g.a.length ? g.a : null, gg: gg && gg.a.length ? gg.a : null, uM: r.uM, x: x || {} }); return r; };
  E.addStatic = function (g) { if (devs && g.a.length) cap.stat.push(g.a); return own.addStatic.call(this, g); };
  const villa = buildVilla(E); devs = true;
  const rig = deviceRig(E, villa, {}), D = rig.D;
  delete E.addDyn; delete E.addStatic;
  for (const m of E.g.glow.children) { const g = E.glows.find(o => o.u === m.material.uniforms); if (g && g.live) cap.glow.push({ geo: m.geometry, u: g.u, grid: !!g.u.uFan }); }
  Object.assign(cap, { live: D.live, U: E.U, shaders: { VS, FS_GLOW, FS_GRID } });
  /* ?gdebug: the rig on window, to read what each device is showing */
  if (/[?&]gdebug\b/.test(location.search)) window.__rig = rig;
  const names = line.shots, shots = names.map(n => SHOTS[n] || SHOTS.hero), idx = n => names.indexOf(n);
  /* The house is drawn live (live/live.js): both storeys, furnished, in their garden, modelled, planted and lit in
     three.js, on a canvas laid over this one and seen through this camera, with the sun or the moon and the house's
     own lamps as the story sets them. It weighs some 18 MB, so it is fetched once the page has loaded and is idle,
     and only on a device bigger than a phone, with a real GPU and no request to save data (?live=1 forces it,
     ?live=0 leaves it out); until it is ready, and on a phone, this engine draws the house. A phone is told by its
     screen, not by the window: a computer's window made narrow still gets the live house. The last chapter's plan
     is a drawing, which this engine makes: the live house gives way to it over the flight there. */
  const PLAN = idx('plan'), qLive = new URLSearchParams(location.search).get('live'), nav = navigator;
  const notPhone = Math.min(screen.width, screen.height) >= 600;
  const liveOK = names.length > 1 && !E.soft && qLive !== '0' && (qLive === '1' || (notPhone
    && !(nav.connection && nav.connection.saveData) && !((nav.deviceMemory || 8) < 4)));
  const liveWeight = v => { if (PLAN < 0) return 1; const d = v.s - PLAN; return d <= -1 ? 1 : d >= 0 ? 0 : 1 - ss(.5, .92, 1 + d); };
  let liveP = null, liveS = null, liveA = 0, stillAt = 0, loaded = document.readyState === 'complete', liveLost = false;
  /* This engine's own house is never seen where the live house is to be: until the live house is ready (and while it
     comes in again after a cut) the stage shows only its sky there, and the live house comes in over the sky. So the
     engine's picture is seen only where the live house gives way to the plan, or where the live house will not come
     at all (a phone, a slow machine, a failure); engA is its own fade in (as the page opens, after a cut), engB its
     return under the live house once that is fully in, so the flight to the plan dissolves from house to drawing as
     before. */
  let engA = 0, engB = 0, engO = -1, seen = false;
  const liveOn = () => liveOK && !liveLost && !(liveS && liveS.slow);
  const engShare = v => (liveOn() ? Math.max(1 - liveWeight(v), engB) : 1);
  const marksEl = stage.querySelector('.hm-marks');
  if (!loaded) L.on(window, 'load', () => { loaded = true; }, { once: true });
  /* the live house does its heavier warming up only while the page is still, so a scroll never stutters for it */
  const quiet = () => new Promise(r => { const t = () => (L.dead || performance.now() - stillAt > 400 ? r() : setTimeout(t, 100)); t(); });
  const marks = [...stage.querySelectorAll('[data-mark]')].map(el => ({ el, ch: idx(el.dataset.ch), k: el.dataset.mark, a: ANCHORS[el.dataset.mark], shown: null,
    n: el.classList.contains('hm-mark--n'), fixL: el.classList.contains('hm-mark--l'), left: el.classList.contains('hm-mark--l'), also: el.hasAttribute('data-also'), pw: 0,
    /* a note that waits for the house: at, how far Good night has gone before it shows; sc 'away', only once the camera has someone */
    at: el.dataset.at != null ? +el.dataset.at : null, sc: el.dataset.sc || '', next: 9 }));
  /* on a narrow screen the house is small and these notes would sit on each other, so each gives way to the next */
  marks.filter(m => m.at != null).sort((a, b) => a.at - b.at).forEach((m, i, all) => { if (all[i + 1]) m.next = all[i + 1].at; });
  /* each toured chapter's rows, one per device, lit while the camera rests on it; a row is also a way to go there */
  const rows = line.chapters.map(ch => [...ch.querySelectorAll('[data-beat]')]);
  let rowOn = '';
  rows.forEach((list, i) => list.forEach(el => L.on(el, 'click', () => {
    const sh = shots[i], j = sh && sh.beats ? sh.beats.findIndex(b => b.k === el.dataset.beat) : -1;
    if (j < 0 || !line.hold) return; const [a, b] = line.hold(i);
    window.scrollTo({ top: a + (b - a) * beatP(sh, j + 1), behavior: reduce ? 'auto' : 'smooth' });
  })));
  const st = { dirty: true, ripple: true, vis: true }, reduce = REDUCE();
  let intro = reduce || E.soft || scrollY > 8 ? 1 : 0, active = -1, last = '', first = true;
  /* focus: the system a visitor points at (or the next in the cycle) in a chapter that lists systems */
  let focus = null, hover = false, cycleT = 0, cycleI = -1, leanW = 0, leanP = [0, 0, 0], slideV = -1;
  /* The visitor's hand. A device in close-up can be worked, by the switch beside its name or by touching the thing
     itself on the house, and in the Good night chapter the scenes can be run by name. What they set stays as they
     set it until they leave the chapter; then the house goes back to the story. */
  const root = stage.parentElement || stage, SEC = { shades: 2.2, arrive: 2.4, garden: 1.4, lights: .5, bed: .5 }, mine = new Set();
  const chOf = el => line.chapters.findIndex(ch => ch.contains(el));
  const taps = [...root.querySelectorAll('[data-tap]')].map(el => ({ el, k: el.dataset.tap, ch: chOf(el), on: null }));
  const sceneEls = [...root.querySelectorAll('[data-scene]')], says = root.querySelector('[data-scene-says]');
  let scene = null, sceneOn = '', queue = null, lastCam = null;
  const work = (k, v, sec, o) => { rig.user(k, v, sec || SEC[k] || .6, o); mine.add(k); st.dirty = true; };
  const toggle = k => work(k, rig.value(k) > .5 ? 0 : 1);
  const letGo = () => { mine.forEach(k => rig.user(k, null)); mine.clear(); scene = queue = null; };
  const runScene = name => { scene = name; queue = null;
    /* Away: the house dark and shut, and someone comes up the path for the camera to find */
    if (name === 'away') { work('night', 1, 1.6); work('visitor', 1, 9, { from: 0, lin: 1 }); return; }
    work('visitor', 0, .4);
    if (name === 'evening') work('night', 0, 1.2);
    /* Good night starts from the evening: if the house is already dark, its lights come back first */
    else if (rig.value('night') > .1) { work('night', 0, .5); queue = { t: .7, fn: () => work('night', 1, 4.6) }; }
    else work('night', 1, 4.6); };
  taps.forEach(t => L.on(t.el, 'click', () => { if (t.ch === active) toggle(t.k); }));
  sceneEls.forEach(el => L.on(el, 'click', () => { if ((shots[active] || {}).night) runScene(el.dataset.scene); }));
  /* the thing itself: a click within reach of the point the close-up frames */
  const tapAt = (x, y) => { const v = line.read(), sh = shots[v.i], c = lastCam;
    if (!c || !sh || !sh.beats || v.u > 0 || c.beat < 1 || c.bw < .6) return null;
    const b = sh.beats[c.beat - 1], p = b.tap && E.project(b.tgt); if (!p) return null;
    const r = canvas.getBoundingClientRect(); return Math.hypot(x - r.left - p.x, y - r.top - p.y) < Math.min(r.width, r.height) * .2 ? b.tap : null; };
  const WORDS = 'a,button,input,select,textarea,label,summary';
  L.on(root, 'click', e => { if (e.target.closest(WORDS)) return; const k = tapAt(e.clientX, e.clientY); if (k) toggle(k); });
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) { let cur = '';
    L.on(root, 'pointermove', e => { const c = e.pointerType === 'mouse' && !e.target.closest(WORDS) && tapAt(e.clientX, e.clientY) ? 'pointer' : ''; if (c !== cur) root.style.cursor = cur = c; }, { passive: true });
    L.add(() => { root.style.cursor = ''; }); }
  /* The house answers the hand: with a mouse, the camera leans a little toward the pointer, so the picture has
     depth before anything is scrolled. Not in a close-up (the lens is busy) and not with reduced motion. */
  let px = 0, py = 0, lx = 0, ly = 0;
  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches)
    L.on(window, 'pointermove', e => { if (e.pointerType === 'mouse') { px = clamp(e.clientX / innerWidth * 2 - 1, -1, 1); py = clamp(e.clientY / innerHeight * 2 - 1, -1, 1); } }, { passive: true });
  const OFF = {}; for (const k in rig.st) OFF[k] = 0;
  const apply = () => { const sh = shots[active] || {}; rig.set(Object.assign({}, OFF, sh.on, focus ? { [focus]: 1 } : null)); st.dirty = true; };
  const setFocus = k => {
    if (k === focus) return; focus = k; apply();
    const ch = line.chapters[active]; if (ch) ch.querySelectorAll('[data-k]').forEach(el => el.classList.toggle('on', el.dataset.k === k));
    for (const m of marks) m.el.classList.toggle('on', m.ch === active && m.k === k);
  };
  line.chapters.forEach((ch, i) => { if (!shots[i] || !shots[i].cycle) return;
    ch.querySelectorAll('[data-k]').forEach(el => {
      const on = () => { if (active !== i) return; hover = true; setFocus(el.dataset.k); }, off = () => { hover = false; cycleT = 0; };
      L.on(el, 'pointerenter', on); L.on(el, 'focusin', on); L.on(el, 'pointerleave', off); L.on(el, 'focusout', off);
    }); });
  function camAt(v, asp) {
    const A = shots[v.i], B = shots[Math.min(v.i + 1, shots.length - 1)], a = holdCam(A, v.u > 0 ? 1 : v.p, asp);
    let c = a;
    if (v.u > 0) { const b = holdCam(B, 0, asp); c = Object.assign(blend(a, b, v.u, B.via, B.walk), { beat: -1, bw: 0, x: 0 });
      /* leaving a close-up, the lens stops down at once, so the flight is seen sharp */
      c.focus = dist3(c.eye, c.tgt); c.dof *= (1 - v.u) * (1 - v.u); }
    if (intro < 1 && v.i === 0) c = Object.assign({}, c, { eye: rotAbout(c.eye, c.tgt, (1 - smooth(intro)) * 34 * RAD) });
    const q = Math.max(0, 1 - Math.abs(v.s - active) / .5), lean = ((shots[active] || {}).lean || 0) * leanW * q;
    if (lean > 0) c = Object.assign({}, c, { tgt: lerp3(c.tgt, leanP, lean), eye: lerp3(c.eye, leanP, lean * .42) });
    const par = (1 - Math.min(1, (c.dof || 0) * 1.5)) * (1 - (c.draw || 0));
    if (par > 0 && (lx || ly)) { const e = rotAbout(c.eye, c.tgt, lx * 2.2 * RAD * par);
      e[1] -= ly * Math.hypot(c.eye[0] - c.tgt[0], c.eye[2] - c.tgt[2]) * .013 * par; c = Object.assign({}, c, { eye: e }); }
    return c;
  }
  /* Labels follow their points. Words that would run off the right edge go to the left of the point, and a worded
     label that would cover one placed before it stays hidden (chips may touch), so on a small screen the later ones
     give way. */
  /* Which labels a chapter shows now: in a toured chapter, all of them on its own shot and only the device in
     close-up on a beat (none mid-move); elsewhere, every label while the chapter is near. */
  const beatKeys = b => b ? [b.k, ...(b.also || [])] : [];
  const narrow = window.matchMedia('(max-width: 980px)');
  function shown(m, v, cam) {
    const sh = shots[m.ch];
    if (m.sc === 'away') return v.i === m.ch && v.u === 0 && D.visitor.seen > .5;
    if (m.at != null) { const g = rig.value('night'); return v.i === m.ch && v.u < .2 && g >= m.at && !(narrow.matches && g >= m.next); }
    /* on a phone the lit row names the device in close-up, and a label would land on the words */
    if (narrow.matches && sh && sh.beats && v.i === m.ch && v.u === 0 && cam.beat > 0) return false;
    if (!sh || !sh.beats) return Math.abs(v.s - m.ch) < .34;
    if (v.i === m.ch - 1) return v.u > .8;
    if (v.i !== m.ch) return false;
    if (v.u > 0) return v.u < .2 && beatKeys(sh.beats[sh.beats.length - 1]).includes(m.k);
    if (cam.beat === 0) return !m.also;
    return cam.bw > .55 && beatKeys(sh.beats[cam.beat - 1]).includes(m.k);
  }
  let placeW = 0;
  function place(v, cam) {
    const w = canvas.clientWidth, h = canvas.clientHeight, boxes = [];
    /* a label is measured once; a new width (the type steps down on a phone) measures them again */
    if (w !== placeW) { placeW = w; for (const m of marks) m.pw = m.ph = 0; }
    for (const m of marks) {
      let ok = false;
      if (m.a && shown(m, v, cam)) { const A = m.k === 'lock' && villa.lock && villa.lock.anchor ? villa.lock.anchor() : m.a;
        const p = E.project(A.p), a = A.p, e = cam.eye, dx = e[0] - a[0], dy = e[1] - a[1], dz = e[2] - a[2];
        let f = (dx * A.n[0] + dy * A.n[1] + dz * A.n[2]) / Math.hypot(dx, dy, dz); if (A.two) f = Math.abs(f);
        ok = !!p && f > .12 && p.x > 16 && p.x < w - 16 && p.y > 84 && p.y < h - 24;
        if (p) m.el.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)';
        if (ok && !m.n) {
          const pin = m.el.firstElementChild, pw = m.pw || (m.pw = pin.offsetWidth), ph = m.ph || (m.ph = pin.offsetHeight || 30);
          if (!m.fixL) { const left = p.x + pw - 15 > w - 12; if (left !== m.left) { m.left = left; m.el.classList.toggle('hm-mark--l', left); } }
          const x0 = m.left ? p.x + 15 - pw : p.x - 15, b = [x0 + 6, p.y - ph / 2 + 2, x0 + pw - 6, p.y + ph / 2 - 2];
          if (boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) ok = false; else boxes.push(b);
        } }
      if (ok !== m.shown) { m.shown = ok; m.el.classList.toggle('off', !ok); }
    }
  }
  onVis(stage, vis => { st.vis = vis; if (vis) st.dirty = true; }, L);
  run(E, (dt, now) => {
    /* the scroll's glide stepped to this frame first, so the camera drawn is this frame's (storyline, tick) */
    if (line.tick) line.tick(now);
    const v = line.read(); let moving = rig.step(dt);
    if (liveOK && !liveP && loaded && liveWeight(v) > 0) {
      const asp = canvas.clientWidth / Math.max(1, canvas.clientHeight);
      liveP = import('./live/live.js').then(m => { const w = line.read();
        return m.live(canvas, { cam: camAt(w, asp), signal, quiet, cap, sky: w.sky, state: { k: w.k, sky2: w.sky2, sun: E.sun, t: E.time } }); })
        .then(s => { if (!s) { liveLost = true; engA = 0; st.dirty = true; return; } if (L.dead) { s.dispose(); return; } liveS = s; L.add(() => s.dispose()); st.dirty = true;
          if (/[?&]gdebug\b/.test(location.search)) window.__live = s; })
        .catch(e => { liveLost = true; engA = 0; st.dirty = true; console.warn('[house-scene] live', e); });
    }
    /* it comes in over a moment once it is ready, and again after a cut; this engine's picture as the page opens and
       after a cut (as --dur-scene), and under the live house once that is in (engShare) */
    const cutNow = root.classList.contains('cut');
    if (cutNow) { engA = 0; engB = 0; }
    if (liveS) { if (cutNow) liveA = 0;
      if (liveA < 1 && !liveS.slow) { liveA = Math.min(1, liveA + dt / .8); if (liveWeight(v) > 0) moving = true; } }
    if (!first && engA < 1) { engA = Math.min(1, engA + dt / .7); if (engShare(v) > 0) moving = true; }
    if (liveS && liveA >= 1 && engB < 1) { engB = Math.min(1, engB + dt / .8); if (liveWeight(v) < 1) moving = true; }
    /* the house turns into place as it is first seen, not while only the sky is */
    if (intro < 1 && seen) { intro = Math.min(1, intro + dt / 1.8); moving = true; }
    if (queue) { moving = true; if ((queue.t -= dt) <= 0) { const f = queue.fn; queue = null; f(); } }
    if (v.active !== active) { active = v.active; focus = null; cycleI = -1; cycleT = 1e9; hover = false; letGo(); apply();
      line.chapters.forEach(ch => ch.querySelectorAll('[data-k].on').forEach(el => el.classList.remove('on'))); marks.forEach(m => m.el.classList.remove('on')); }
    const sh = shots[active] || {}, near = Math.abs(v.s - active) < .25;
    if (sh.cycle && near && !hover && !reduce) { cycleT += dt; if (cycleT > 2.8) { cycleT = 0; cycleI = (cycleI + 1) % sh.cycle.length; setFocus(sh.cycle[cycleI]); } }
    if (!sh.cycle && focus) setFocus(null);
    const tw = sh.lean && focus && ANCHORS[focus] ? 1 : 0;
    if (tw) { const fp = ANCHORS[focus].p, kk = Math.min(1, dt * 2.4); leanP = leanW < .01 ? fp.slice() : lerp3(leanP, fp, kk); }
    if (Math.abs(tw - leanW) > .001) { leanW += (tw - leanW) * Math.min(1, dt * 2.4); moving = true; } else if (tw && Math.hypot(leanP[0] - ANCHORS[focus].p[0], leanP[2] - ANCHORS[focus].p[2]) > .01) moving = true;
    if (D.climate.spin(dt)) moving = true;
    if (Math.abs(px - lx) > .0004 || Math.abs(py - ly) > .0004) { const kk = 1 - Math.exp(-dt / .32); lx += (px - lx) * kk; ly += (py - ly) * kk; moving = true; }
    const key = v.s.toFixed(5) + v.p.toFixed(4) + v.k.toFixed(4) + canvas.clientWidth + 'x' + canvas.clientHeight;
    if (key !== last) { last = key; moving = true; stillAt = performance.now(); }
    return moving;
  }, () => {
    const v = line.read(), asp = canvas.clientWidth / Math.max(1, canvas.clientHeight), cam = camAt(v, asp);
    E.setSky(v.k); E.setPage(v.sky, v.sky2); E.setCut(cam.cut, Math.min(3.02, cam.cut)); E.setEnv(cam.env, cam.clay);
    /* after sunset: stars over the land (none over the studio floor), and light that glows */
    E.setStars(ss(.62, .9, v.k) * cam.env); cam.bloom = ss(.44, .66, v.k) * (1 - (cam.draw || 0));
    /* scrubbed devices follow the scroll itself: the glass slides open as the camera comes in */
    let sv = 0; shots.forEach((s, i) => { if (s.scrub === 'slide') sv = Math.max(sv, ss(.25, .85, 1 - Math.min(1, Math.abs(v.s - i)))); });
    if (sv !== slideV) { slideV = sv; D.slide.set(smooth(sv)); E.shadowDirty = true; }
    /* devices the tour works with the scroll: off as the camera comes in, working while it rests on them, done once
       it leaves; elsewhere each follows its chapter */
    const held = {};
    shots.forEach((s, i) => { if (!s.beats) return; s.beats.forEach((b, j) => { if (!b.scrub) return; const k = b.scrub[0];
      if (v.i === i) held[k] = v.u > 0 ? (b.scrub[3] ? 1 + ss(0, .3, v.u) : 1) : scrubAt(s, j, cam.x); else if (v.i === i - 1 && v.u > 0) held[k] = 0; else if (!(k in held)) held[k] = null; }); });
    /* Good night follows the scroll across its chapter's hold: the house is lit as the camera comes out to it, goes
       to bed as the chapter is read, and its lights come back as the camera leaves for the plan */
    shots.forEach((s, i) => { if (s.night) held.night = v.i === i ? (v.u > 0 ? 1 - ss(.45, .95, v.u) : ss(s.night[0], s.night[1], v.p)) : v.i === i - 1 && v.u > 0 ? 0 : null; });
    for (const k in held) rig.hold(k, held[k]);
    /* the row of the device in view */
    const sh = shots[v.i], on = v.u === 0 && sh && sh.beats && cam.beat > 0 ? v.i + ':' + sh.beats[cam.beat - 1].k : '';
    if (on !== rowOn) { rowOn = on; rows.forEach((list, i) => list.forEach(el => el.classList.toggle('on', on === i + ':' + el.dataset.beat))); }
    /* a phone's words sit over the lower half: the drawing's lines stop just above them */
    if (cam.draw > 0 && narrow.matches) { const b = line.chapters[v.active] && line.chapters[v.active].querySelector('.hm-ch__body');
      if (b) { const cr = canvas.getBoundingClientRect(), br = b.getBoundingClientRect(); cam.mask = clamp(1 - (br.top - cr.top - 20) / Math.max(1, cr.height), 0, 1); } }
    /* the live house over the engine's; while it covers the screen the engine has nothing to draw, only to know
       where its camera looks (for the labels) */
    /* a machine too slow for the live house (it says so, having timed itself at rest) keeps the engine's picture */
    if (liveS && liveS.slow && liveA > 0) { liveA = 0; st.dirty = true; }
    const lw = liveS && !liveS.slow ? liveWeight(v) * liveA : 0;
    if (liveS) { if (lw > 0) liveS.render(cam, v.sky, { k: v.k, sky2: v.sky2, sun: E.sun, t: E.time }); liveS.show(lw); }
    const eo = Math.round(engA * engShare(v) * 1000) / 1000;
    if (eo !== engO) { engO = eo; canvas.style.opacity = String(eo); }
    /* how much of the picture is a house; the labels on it go with it */
    const hv = 1 - (1 - lw) * (1 - eo); seen = hv > .01;
    if (marksEl) marksEl.style.opacity = String(Math.round(hv * 1000) / 1000);
    E.covered = lw >= 1 || eo <= 0;  // nothing of the engine's picture is seen: no use timing it
    /* the engine draws only what is seen, but always until it has warmed up (prime), so the plan costs nothing later */
    if (lw < 1 && (eo > 0 || !E.primed)) E.render(cam); else E.look(cam);
    lastCam = cam; place(v, cam);
    /* the switches and the scene names say what the house is doing, whoever set it */
    for (const t of taps) { const on = rig.value(t.k) > .5; if (on !== t.on) { t.on = on; t.el.setAttribute('aria-checked', on ? 'true' : 'false'); } }
    if (sceneEls.length) { const cur = scene || (rig.value('night') > .3 ? 'night' : 'evening');
      if (cur !== sceneOn) { sceneOn = cur; sceneEls.forEach(el => { const on = el.dataset.scene === cur; el.classList.toggle('on', on); el.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on && says && el.dataset.says) says.textContent = el.dataset.says; }); } }
    if (first) { first = false; stage.classList.add('ready'); }
  }, st, L);
  return { engine: E, rig, dispose: () => L.kill() };
}

export { M4, Geo, MODELS };
