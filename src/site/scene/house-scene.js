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
class Geo {
  constructor() { this.a = []; this.m = null; }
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
    this.quad([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0], c, mat);
    this.quad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], c, mat);
    this.quad([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [0, 1, 0], c, mat);
    this.quad([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], c, mat);
    this.quad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], c, mat);
    this.quad([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1], c, mat);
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
const VS = `in vec3 position;in vec3 normal;in vec3 color;in float aMat;
uniform mat4 uVP,uM;
out vec3 vPos;out vec3 vN;out vec3 vCol;out vec3 vLp;out vec3 vLn;out float vMat;
void main(){vec4 w=uM*vec4(position,1.);vPos=w.xyz;vN=mat3(uM)*normal;vCol=color;vLp=position;vLn=normal;vMat=aMat;gl_Position=uVP*w;}`;
const VS_D = `in vec3 position;uniform mat4 uVP,uM;void main(){gl_Position=uVP*uM*vec4(position,1.);}`;
const FS_D = `precision highp float;out vec4 o;void main(){o=vec4(1.);}`;
const FS_MAIN = `precision highp float;precision highp sampler2DShadow;
in vec3 vPos;in vec3 vN;in vec3 vCol;in vec3 vLp;in vec3 vLn;in float vMat;
uniform vec3 uCam,uSun,uSunCol,uSkyCol,uGndCol,uPage,uPage2,uFog,uEmitCol;
uniform mat4 uLVP,uSVP;
uniform sampler2DShadow uShadow,uOcc;
uniform sampler2D uGrass,uWood,uAO;
uniform float uClipY,uExp,uShR,uOccR,uGrade,uResY,uEmit,uAOOn,uCurve;
uniform vec2 uRes;
out vec4 o;
const vec2 PD[8]=vec2[8](vec2(-.61,.33),vec2(.12,-.82),vec2(.74,.41),vec2(-.28,-.31),vec2(.35,.9),vec2(-.92,-.24),vec2(.58,-.36),vec2(-.1,.52));
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+17.;a*=.5;}return s;}
mat2 rot2(){float a=hash(gl_FragCoord.xy)*6.2832;float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float sunSh(vec3 p,vec3 n,mat2 R){
  vec4 q=uLVP*vec4(p+n*.05,1.);vec3 s=q.xyz*.5+.5;
  if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;
  float sum=0.;
  for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 of=R*((vec2(float(i),float(j))-1.5)*uShR);sum+=texture(uShadow,vec3(s.xy+of,s.z-.0006));}
  return sum/16.;
}
float skyVis(vec3 p,vec3 n,mat2 R){
  vec4 q=uSVP*vec4(p+n*.35+vec3(0.,.05,0.),1.);vec3 s=q.xyz*.5+.5;float sum=0.;
  for(int i=0;i<8;i++)sum+=texture(uOcc,vec3(s.xy+R*PD[i]*uOccR,s.z-.0016));
  return sum/8.;
}
vec3 tone(vec3 c){c=pow(1.-exp(-c*uExp),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),uCurve);}
${PAGE_FN}
void main(){
  if(vPos.y<uClipY)discard;
  int m=int(vMat+.5);vec3 PG=pageCol();
  vec3 Ng=normalize(vN),N=Ng,V=normalize(uCam-vPos);
  float d=length(vPos-uCam);float fg=max(1.-exp(-d*uFog.z),smoothstep(uFog.x,uFog.y,length(vPos.xz)));
  if(m==7){o=vec4(mix(vCol,PG,fg),1.);return;}
  if(m==9){o=vec4(mix(mix(vCol,uEmitCol,uEmit),PG,fg),1.);return;}
  float ao=uAOOn>.5?texture(uAO,gl_FragCoord.xy/uRes).r:1.;
  mat2 R=rot2();
  vec3 an=abs(vLn);
  vec2 uv=an.y>.5?vLp.xz:(an.x>.5?vLp.zy:vLp.xy);
  if(m==0||m==2){
    vec3 T=an.x>.5?vec3(0.,0.,1.):vec3(1.,0.,0.),B=an.y>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);
    float s1=m==0?9.:6.,s2=m==0?41.:29.,a1=m==0?.07:.05,a2=m==0?.035:.03,e=.012;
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
    vec3 t=texture(uWood,uv*vec2(.62,.38)).rgb;t=mix(vec3(dot(t,vec3(.33))),t,.62);
    base*=pow(t,vec3(2.2))*1.5;
    if(m==1){float b=uv.x/.14;float dj=(.5-abs(fract(b)-.5))*.14;float w=fwidth(uv.x);
      float ln=(1.-smoothstep(.0012,.004+w,dj))*clamp(.03/(w+1e-4),0.,1.);
      base*=(.86+.28*hash(vec2(floor(b),7.)))*(1.-.6*ln);}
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
  }else if(m==0){
    base*=.955+.09*fbm(uv*2.1);
    if(an.y<.5)base*=mix(.8,1.,smoothstep(.14,.85,vPos.y));
  }
  vec3 hemi=mix(uGndCol,uSkyCol,N.y*.5+.5);
  vec3 amb=(hemi*(.16+.84*vis)+vec3(1.,.94,.86)*.13*(1.-vis)+uGndCol*max(-N.y,0.)*.35)*ao;
  vec3 c=base*(amb*(m==11?1.35:1.)+uSunCol*ndl*sh*mix(1.,ao,.3));
  vec3 Hh=normalize(V+uSun);float nh=max(dot(N,Hh),0.);
  if(m==3)c+=uSunCol*pow(nh,40.)*.1*sh+.012*uSkyCol;
  else if(m==0)c+=uSunCol*pow(nh,10.)*.018*sh;
  else if(m==1||m==8)c+=uSunCol*pow(nh,24.)*.035*sh;
  else if(m==2)c+=uSunCol*pow(nh,16.)*.02*sh;
  o=vec4(mix(tone(c),PG,fg),1.);
}`;
const FS_GLASS = `precision highp float;
in vec3 vPos;in vec3 vN;in vec3 vCol;in float vMat;
uniform vec3 uCam,uSun,uPage,uSkyRef,uGR;uniform sampler2D uPano;uniform vec4 uRing;
out vec4 o;
vec3 env(vec3 R){
  float el=R.y/(length(R.xz)+1e-4);
  if(el<0.)return mix(uGR,uGR*.7,clamp(-el*3.,0.,1.));
  float v=1.-(el*uRing.x-uRing.y)/uRing.z;
  vec3 sky=mix(uPage*1.03,uPage*vec3(.8,.86,.96),smoothstep(.04,.9,el));
  if(uRing.w<.5||v<0.)return sky;
  vec3 t=texture(uPano,vec2(atan(R.z,R.x)/6.28318*uRing.w,clamp(v,0.,1.))).rgb*uPage/uSkyRef;
  return mix(sky,t,smoothstep(.42,.56,v));
}
void main(){
  vec3 N=normalize(vN),V=normalize(uCam-vPos);if(dot(N,V)<0.)N=-N;
  float F=.09+.91*pow(1.-max(dot(N,V),0.),5.);
  vec3 R=reflect(-V,N);
  float sp=pow(max(dot(R,uSun),0.),900.)*3.;
  float a=vMat;
  o=vec4(env(R)*F+vCol*a*(1.-F)+vec3(sp),clamp(F+a*(1.-F)+sp,0.,1.));
}`;
const FS_W = `precision highp float;
in vec3 vPos;
uniform vec3 uCam,uPage;uniform sampler2D uRefl;uniform vec2 uRes;uniform float uT;
out vec4 o;
void main(){
  vec3 V=normalize(uCam-vPos);
  vec2 r=vec2(sin(vPos.x*2.3+uT*.7)+sin(vPos.z*3.7-uT*.5)+.5*sin((vPos.x+vPos.z)*6.1+uT*.9),sin(vPos.z*2.9+uT*.6)+sin(vPos.x*4.1+uT*.4))*.0016;
  vec4 t=texture(uRefl,gl_FragCoord.xy/uRes+r);
  vec3 rc=t.rgb+uPage*(1.-t.a);
  float F=.03+.97*pow(1.-max(V.y,0.),5.);
  o=vec4(mix(vec3(.10,.125,.115),rc,clamp(F*1.1+.3,0.,1.)),1.);
}`;
const VS_B = `in vec3 position;
uniform mat4 uVP;uniform vec3 uBase,uRight;uniform vec2 uSize;uniform vec4 uUV;
out vec2 vUV;out vec3 vPos;
void main(){vec2 aQ=position.xy;vec3 p=uBase+uRight*(aQ.x*uSize.x)+vec3(0.,aQ.y*uSize.y,0.);vPos=p;vUV=vec2(mix(uUV.x,uUV.z,aQ.x+.5),mix(uUV.w,uUV.y,aQ.y));gl_Position=uVP*vec4(p,1.);}`;
const FS_B = `precision highp float;
in vec2 vUV;in vec3 vPos;
uniform sampler2D uTex;uniform vec3 uCam,uPage,uPage2;uniform vec2 uTint;uniform float uClipY,uCut,uK,uFade,uGrade,uResY;
out vec4 o;
${PAGE_FN}
void main(){
  if(vPos.y<uClipY)discard;
  vec4 t=texture(uTex,vUV);if(t.a<uCut)discard;
  vec3 c=t.rgb/t.a;c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,uTint.x)*uTint.y;
  c=mix(c,pageCol(),1.-exp(-length(vPos-uCam)*uK));
  float a=smoothstep(uCut,.8,t.a)*uFade;if(a<.02)discard;
  o=vec4(c*a,a);
}`;
const VS_R = `in vec3 position;in vec2 uv;uniform mat4 uVP;out vec2 vUV;
void main(){vUV=uv;gl_Position=uVP*vec4(position,1.);}`;
const FS_R = `precision highp float;
in vec2 vUV;uniform sampler2D uPano;uniform vec3 uPage,uPage2,uSkyRef;uniform float uGrade,uResY;out vec4 o;
${PAGE_FN}
void main(){
  vec3 PG=pageCol();
  vec3 t=texture(uPano,vUV).rgb*PG/uSkyRef;
  float a=smoothstep(.4,.54,vUV.y);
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
in vec2 vUV;uniform sampler2D uDepth,uAOT;uniform mat4 uInvP;uniform vec2 uTexel;out vec4 o;
float lz(vec2 uv){float d=texture(uDepth,uv).r;vec4 p=uInvP*vec4(uv*2.-1.,d*2.-1.,1.);return p.z/p.w;}
void main(){float z0=lz(vUV),s=0.,w=0.;
  for(int j=0;j<4;j++)for(int i=0;i<4;i++){vec2 uv=vUV+(vec2(i,j)-1.5)*uTexel;float wt=exp(-abs(lz(uv)-z0)*6./max(.4,-z0*.04));s+=texture(uAOT,uv).r*wt;w+=wt;}
  float a=s/max(w,1e-4);o=vec4(a,a,a,1.);}`;

/* Gargoyle addition: additive lamp light (room glow, light pools, camera view cones) */
const FS_GLOW = `precision highp float;
in vec3 vPos;in vec3 vCol;
uniform vec3 uC,uS,uEmitCol,uFog;uniform float uEmit,uGain;
out vec4 o;
void main(){float f=vCol.r*(1.-smoothstep(0.,1.,length((vPos-uC)*uS)));f*=f;
  float fg=smoothstep(uFog.x,uFog.y,length(vPos.xz));vec3 c=uEmitCol*f*uEmit*uGain*(1.-fg);o=vec4(c,max(c.r,max(c.g,c.b)));}`;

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
    this.sprites = {}; for (const k in SPRITE) this.sprites[k] = Object.assign({ t: mk(P.sprites[k], { wrap: 'clamp' }) }, P.sprites[k].box, SPRITE[k]);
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
      uRefl: v(null), uRes: v([1, 1]), uT: v(0), uRight: v([1, 0, 0]), uK: v(o.treeK || .005),
      uAO: v(null), uAOOn: v(0), uCurve: v(o.curve != null ? o.curve : .18)
    };
    this.night = false; this.time = 0; this.trees = []; this.water = null; this.glows = [];
    this.sMain = new THREE.Scene(); this.sRefl = new THREE.Scene(); this.sOcc = new THREE.Scene(); this.sShadow = new THREE.Scene();
    const grp = s => { const g = new THREE.Group(); s.add(g); return g; };
    this.g = { ring: grp(this.sMain), world: grp(this.sMain), water: grp(this.sMain), trees: grp(this.sMain), glow: grp(this.sMain), glass: grp(this.sMain),
      ringR: grp(this.sRefl), worldR: grp(this.sRefl), treesR: grp(this.sRefl), occ: grp(this.sOcc), worldD: grp(this.sShadow), treesD: grp(this.sShadow) };
    this.mDepth = this.mat(VS_D, FS_D, { uVP: this.U.uVP, uM: v(M4.ident()) }, this.depthOpts());
    this.sQuad = new THREE.Scene(); const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.quadMesh = new THREE.Mesh(tri); this.quadMesh.frustumCulled = false; this.sQuad.add(this.quadMesh);
    this.AOU = { uDepth: v(null), uAOT: v(null), uInvP: v(M4.ident()), uTexel: v([1, 1]), uRad: v(.6), uInt: v(.9), uPS: v(1) };
    this.mSAO = this.mat(VS_Q, FS_SAO, this.AOU, { depthTest: false, depthWrite: false }); this.mBlur = this.mat(VS_Q, FS_BLUR, this.AOU, { depthTest: false, depthWrite: false });
    this.shadowDirty = this.occDirty = true;
    this.resize();
  }
  mat(vs, fs, uniforms, opts) { return new THREE.RawShaderMaterial(Object.assign({ vertexShader: vs, fragmentShader: fs, uniforms, glslVersion: THREE.GLSL3, side: THREE.DoubleSide }, opts || {})); }
  depthOpts() { return { colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 3 }; }
  mainU(extra) { return Object.assign({}, this.U, { uM: { value: M4.ident() }, uEmit: { value: 0 }, uEmitCol: { value: LAMP } }, extra || {}); }
  add(parent, bg, mat) { const m = new THREE.Mesh(bg, mat); m.frustumCulled = false; m.matrixAutoUpdate = false; parent.add(m); return m; }
  addStatic(geo) {
    if (!geo.a.length) return; const bg = toBG(geo); if (!this.mMain) this.mMain = this.mat(VS, FS_MAIN, this.mainU());
    this.add(this.g.world, bg, this.mMain); this.add(this.g.worldR, bg, this.mMain); this.add(this.g.occ, bg, this.mDepth); this.add(this.g.worldD, bg, this.mDepth);
  }
  addGlass(geo) { if (!geo.a.length) return; this.add(this.g.glass, toBG(geo), this.mat(VS, FS_GLASS, this.mainU(), Object.assign({ depthWrite: false }, PREMUL))); }
  addDyn(g, gg, extra) {
    const uM = { value: M4.ident() }, u = this.mainU(Object.assign({ uM }, extra || {}));
    if (g && g.a.length) { const bg = toBG(g), mm = this.mat(VS, FS_MAIN, u); this.add(this.g.world, bg, mm); this.add(this.g.worldR, bg, mm); this.add(this.g.worldD, bg, this.mat(VS_D, FS_D, { uVP: this.U.uVP, uM }, this.depthOpts())); }
    if (gg && gg.a.length) this.add(this.g.glass, toBG(gg), this.mat(VS, FS_GLASS, u, Object.assign({ depthWrite: false }, PREMUL)));
    const e = this; return { uM, set model(m) { uM.value = m; e.shadowDirty = true; } };
  }
  addGlow(geo, q) {
    const u = { uVP: this.U.uVP, uM: { value: M4.ident() }, uFog: this.U.uFog, uC: { value: q.c || [0, 0, 0] }, uS: { value: q.s || [0, 0, 0] }, uEmit: { value: 0 }, uEmitCol: { value: GLOW }, uGain: { value: q.gain || 1 } };
    this.add(this.g.glow, toBG(geo), this.mat(VS, FS_GLOW, u, ADD)); this.glows.push({ u, gain: q.gain || 1 }); return u;
  }
  setWater(geo, y) { this.add(this.g.water, toBG(geo), this.mat(VS, FS_W, this.mainU())); this.water = { y }; this.mkRefl(); }
  addTree(t) {
    const U = this.U, s = t.s, base = { uVP: U.uVP, uRight: U.uRight, uCam: U.uCam, uPage: U.uPage, uPage2: U.uPage2, uGrade: U.uGrade, uResY: U.uResY, uClipY: U.uClipY, uK: U.uK,
      uTex: { value: s.t }, uBase: { value: [t.x, t.y, t.z] }, uSize: { value: [t.w, t.h] }, uUV: { value: t.uv } };
    if (!this.quad) { this.quad = new THREE.BufferGeometry(); this.quad.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 0, 0, .5, 1, 0, -.5, 1, 0]), 3)); }
    const mm = this.mat(VS_B, FS_B, Object.assign({ uTint: { value: [t.sat, t.gain] }, uCut: { value: .3 }, uFade: { value: 1 } }, base), PREMUL);
    t.mat = mm; t.mesh = this.add(this.g.trees, this.quad, mm); t.meshR = this.add(this.g.treesR, this.quad, mm);
    if (t.cast) this.add(this.g.treesD, this.quad, this.mat(VS_B, FS_B, Object.assign({ uTint: { value: [1, 1] }, uCut: { value: .5 }, uFade: { value: 1 } }, base), this.depthOpts()));
    this.trees.push(t);
  }
  setRing(rad, y0, h, copies) {
    const a = [], uvs = [], n = 96;
    for (let i = 0; i < n; i++) {
      const t0 = i / n * 6.28318, t1 = (i + 1) / n * 6.28318, u0 = i / n * copies, u1 = (i + 1) / n * copies;
      const p = (t, y, u, vv) => { a.push(rad * Math.cos(t), y, rad * Math.sin(t)); uvs.push(u, vv); };
      p(t0, y0, u0, 1); p(t1, y0, u1, 1); p(t1, y0 + h, u1, 0); p(t0, y0, u0, 1); p(t1, y0 + h, u1, 0); p(t0, y0 + h, u0, 0);
    }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(a), 3)); bg.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2));
    const U = this.U, mm = this.mat(VS_R, FS_R, { uVP: U.uVP, uPano: U.uPano, uPage: U.uPage, uPage2: U.uPage2, uGrade: U.uGrade, uResY: U.uResY, uSkyRef: U.uSkyRef }, Object.assign({ depthTest: false, depthWrite: false }, PREMUL));
    this.add(this.g.ring, bg, mm); this.add(this.g.ringR, bg, mm); U.uRing.value = [rad, y0, h, copies];
  }
  reset() {
    for (const k of ['world', 'water', 'trees', 'glow', 'glass', 'worldR', 'treesR', 'occ', 'worldD', 'treesD']) {
      const g = this.g[k]; while (g.children.length) { const m = g.children.pop(); if (m.geometry !== this.quad) m.geometry.dispose(); if (m.material !== this.mDepth && m.material !== this.mMain) m.material.dispose(); }
    }
    this.trees = []; this.glows = []; this.water = null; this.shadowDirty = this.occDirty = true;
  }
  setPage(top, bottom) { this.U.uPage.value = top; this.U.uPage2.value = bottom || top; this.U.uGrade.value = bottom ? 1 : 0; }
  setNight(on) {
    this.night = on; const U = this.U;
    U.uSunCol.value = on ? [.16, .19, .3] : [1.75, 1.66, 1.5]; U.uSkyCol.value = on ? [.12, .15, .23] : [.75, .79, .85]; U.uGndCol.value = on ? [.05, .05, .05] : [.42, .42, .38];
    U.uGR.value = on ? [.06, .07, .06] : [.4, .44, .34];
    for (const t of this.trees) t.mat.uniforms.uTint.value = [t.sat, t.gain * (on ? .3 : 1)];
    for (const g of this.glows) g.u.uGain.value = g.gain * (on ? 1.7 : 1);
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
  /* Dynamic resolution: watch the frame interval and trade pixels for frame rate, 55% to 100% of device pixels. */
  adapt(ms) {
    if (this.fixed || ms > 120) return false;
    this.fa = this.fa == null ? ms : this.fa * .9 + ms * .1; this.fn = (this.fn || 0) + 1;
    if (this.fn < 45) return false;
    if (this.fa > 23 && this.q > .56) { this.q = Math.max(.55, this.q * .85); this.fn = 0; return this.resize(); }
    if (this.fa < 12.5 && this.q < 1) { this.q = Math.min(1, this.q / .88); this.fn = 0; return this.resize(); }
    return false;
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
    else { const dpr = Math.min(window.devicePixelRatio || 1, this.soft ? 1 : 2) * this.q; w = Math.max(2, Math.round(this.cv.clientWidth * dpr)); h = Math.max(2, Math.round(this.cv.clientHeight * dpr)); }
    if (w !== this.cv.width || h !== this.cv.height || (this.ao && !this.aoD)) { this.r.setSize(w, h, false); if (this.water) this.mkRefl(); this.mkAO(); return true; }
    return false;
  }
  render(cam) { this.lastView = cam;
    const r = this.r, U = this.U, W = this.cv.width, H = this.cv.height, e = this.ext, c = this.center, s = this.sun;
    U.uLVP.value = M4.mul(M4.ortho(-e, e, -e, e, 20, 170), M4.look([c[0] + s[0] * 90, c[1] + s[1] * 90, c[2] + s[2] * 90], c, [0, 1, 0]));
    U.uSVP.value = M4.mul(M4.ortho(-e, e, -e, e, 1, 80), M4.look([c[0], 70, c[2]], [c[0], 0, c[2]], [0, 0, -1]));
    if (this.occDirty) { U.uVP.value = U.uSVP.value; r.setRenderTarget(this.occRT); r.render(this.sOcc, this.cam3); this.occDirty = false; }
    if (this.shadowDirty) {
      const l = Math.hypot(s[0], s[2]) || 1; U.uVP.value = U.uLVP.value; U.uRight.value = [s[2] / l, 0, -s[0] / l]; U.uCam.value = [0, 0, 0]; U.uClipY.value = -1e4;
      r.setRenderTarget(this.shRT); r.render(this.sShadow, this.cam3); this.shadowDirty = false;
    }
    const view = M4.look(cam.eye, cam.tgt, [0, 1, 0]); let proj = M4.persp(cam.fov, W / H, .4, 700);
    const sh = M4.ident(); sh[12] = cam.sx || 0; sh[13] = cam.sy || 0; proj = M4.mul(sh, proj);
    this.vp = M4.mul(proj, view); this.eye = cam.eye; this.W = this.cv.clientWidth || W; this.H = this.cv.clientHeight || H;
    const fx = cam.tgt[0] - cam.eye[0], fz = cam.tgt[2] - cam.eye[2], fl = Math.hypot(fx, fz) || 1, fwd = [fx / fl, fz / fl], camR = fl;
    const rl = Math.hypot(view[0], view[8]) || 1; U.uRight.value = [view[0] / rl, 0, view[8] / rl];
    for (const t of this.trees) {
      let f = 1;
      if (t.h > 2.5) { const vx = t.x - cam.eye[0], vz = t.z - cam.eye[2], al = vx * fwd[0] + vz * fwd[1];
        if (al > 0 && al < camR * .9) { const d = Math.hypot(vx, vz) || 1, lat = Math.abs(vx * fwd[1] - vz * fwd[0]); f = 1 - ss(.9, .7, al / camR) * (1 - ss(.22, .36, (lat - t.w * .45) / d)) * ss(2.5, 5, t.h); } }
      t.mat.uniforms.uFade.value = f; t.mesh.visible = t.meshR.visible = f >= .02; t.d2 = (t.x - cam.eye[0]) ** 2 + (t.z - cam.eye[2]) ** 2;
    }
    if (this.trees.length) {
      const order = this.trees.slice().sort((a, b) => b.d2 - a.d2);
      this.g.trees.children = order.map(t => t.mesh); this.g.treesR.children = order.map(t => t.meshR);
    }
    if (this.ao && this.aoD) {
      U.uVP.value = this.vp; this.g.treesD.visible = false; r.setRenderTarget(this.aoD); r.clear(); r.render(this.sShadow, this.cam3); this.g.treesD.visible = true;
      const A = this.AOU; A.uInvP.value = M4.inv(proj); A.uPS.value = this.aoD.height / (2 * Math.tan(cam.fov / 2));
      this.quadMesh.material = this.mSAO; r.setRenderTarget(this.ao1); r.render(this.sQuad, this.cam3);
      A.uAOT.value = this.ao1.texture; this.quadMesh.material = this.mBlur; r.setRenderTarget(this.ao2); r.render(this.sQuad, this.cam3);
    }
    U.uAOOn.value = 0;
    if (this.water && this.reflRT) {
      const wy = this.water.y, mir = M4.mul(M4.trans(0, wy, 0), M4.mul(M4.scale(1, -1, 1), M4.trans(0, -wy, 0)));
      U.uVP.value = M4.mul(proj, M4.mul(view, mir)); U.uCam.value = [cam.eye[0], 2 * wy - cam.eye[1], cam.eye[2]]; U.uClipY.value = wy + .01; U.uResY.value = this.reflRT.height;
      r.setRenderTarget(this.reflRT); r.render(this.sRefl, this.cam3);
    }
    U.uVP.value = this.vp; U.uCam.value = cam.eye; U.uClipY.value = -1e4; U.uRes.value = [W, H]; U.uResY.value = H; U.uT.value = this.time; U.uAOOn.value = this.ao && this.aoD ? 1 : 0;
    r.setRenderTarget(null); r.render(this.sMain, this.cam3);
  }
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
      push(E.addDyn(g, null), t => M4.mul(M4.trans(xi0 + .006 + po, y0, -sb), M4.rotY(t * 1.42))); break; }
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
  E.addTree({ s, x, y: (o && o.y) || 0, z, h, w: h * s.asp, uv: flip ? [s.uv[2], s.uv[1], s.uv[0], s.uv[3]] : s.uv, sat: s.sat, gain: (o && o.gain) || s.gain, cast: !(o && o.cast === false) });
}
function farForest(E, rnd, n) {
  for (let i = 0; i < (n || 70); i++) { const a = rnd() * 6.283, r = 58 + rnd() * 74, k = rnd();
    planter(E, k < .72 ? 'spruce' : k < .88 ? 'birch' : 'broad', r * Math.sin(a), r * Math.cos(a), k < .72 ? 15 + rnd() * 10 : 10 + rnd() * 5, rnd() > .5, { cast: false }); }
}
function lawn(g) { g.quad([[-300, 0, 300], [300, 0, 300], [300, 0, -300], [-300, 0, -300]], [0, 1, 0], [1, 1, 1], 4); }

/* Gargoyle additions to the reference villa: the finishing a built house has. Aluminium copings and sills, a
   downpipe, gravel margins, the balustrade's shoe rail, linen curtains drawn to the sides, terrace furniture and
   a painting inside. Material ids: 3 metal, 5 gravel, 8 oak, 11 linen, 12 plain paint. */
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

/* ---------- The villa: the reference model, one to one ---------- */
function buildVilla(E) {
  const g = new Geo(), gs = new Geo();
  const PL = hex('#F1F0EB'), PL2 = hex('#ECEAE3'), CON = hex('#C2C0B9'), PAV = hex('#D2D0C9'), RIM = hex('#B3B1AA'), FR = hex('#2A2B29'), OAK = [1, 1, 1], OAKF = [.93, .91, .87],
    DK = hex('#3A3936'), SOFA = hex('#B4AEA2'), RUG = hex('#D6D2C8'), LIN = hex('#E8E5DD'), GL = [.62, .70, .68], GA = .1;
  const op = d => addOpening(E, g, gs, Object.assign({ frame: FR, glass: GL, ga: GA }, d));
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
    pd: [op({ type: 'pivot', x: 4.6, y: .15, z: 4.5, yaw: 0, w: 1.4, h: 2.7 })],
    tw: [op({ type: 'tilt', x: -8, y: y2 + .95, z: 5.6, yaw: 0, w: 6, h: 1.4, n: 4, modes: ['tilt', 'turn', 'turnR', 'tilt'] })],
    fd: [op({ type: 'fold', x: 2.4, y: y2, z: 4, yaw: PI / 2, w: 3.6, h: 2.4, n: 4 })]
  };
  op({ type: 'fixed', x: 8, y: 1.7, z: 1.3, yaw: PI / 2, w: 4, h: .9 });
  op({ type: 'fixed', x: 3, y: .15, z: -4.5, yaw: PI, w: 1.1, h: 2.4 }); op({ type: 'fixed', x: -1, y: .15, z: -4.5, yaw: PI, w: 5.4, h: 2.7 });
  op({ type: 'fixed', x: -8, y: 1.15, z: -3, yaw: -PI / 2, w: 2, h: 1.4 });
  op({ type: 'fixed', x: -.6, y: y2 + .95, z: -3.6, yaw: PI, w: 6, h: 1.4 }); op({ type: 'fixed', x: -9.6, y: y2 + .4, z: 1.8, yaw: -PI / 2, w: 2.6, h: 1.95 });
  g.box(3.25, .15, -4.18, 3.4, 3.05, 1.6, PL2, 0); g.box(-.6, .15, -4.18, 2.9, 3.05, -2.2, OAK, 1);
  g.box(-7.2, .165, -1.2, -3.2, .175, 2.4, RUG, 0);
  g.box(-6.9, .165, -.9, -4.1, .56, .2, SOFA, 0); g.box(-6.9, .56, -.9, -4.1, .88, -.62, SOFA, 0);
  g.box(-6.1, .165, .9, -4.9, .44, 1.6, DK, 0); g.box(-3.5, .165, .5, -2.7, .6, 1.3, DK, 0);
  g.box(-.9, .88, .6, 1.9, .93, 1.6, OAK, 8);
  for (const x of [-.8, 1.7]) for (const z of [.7, 1.4]) g.box(x, .165, z, x + .08, .88, z + .08, OAK, 8);
  for (let i = 0; i < 3; i++) for (const z of [.05, 1.75]) { const x = -.6 + i * .95; g.box(x, .165, z, x + .45, .62, z + .42, DK, 0); }
  g.box(-.6, 2.05, 1.07, 1.6, 2.09, 1.13, [1, .93, .78], 7);
  g.box(-.4, .165, -1.6, 2.4, 1.05, -.8, hex('#E4E2DC'), 0);
  g.box(-7.2, y2, -1.7, -5, 4.1, .5, LIN, 0); g.box(-7.2, y2, -1.9, -5, 4.75, -1.7, OAK, 8);
  g.box(-3.6, y2, -3.28, -3.45, 6.3, 3, PL2, 0); g.box(-9.2, y2, -3.2, -7.6, 6, -2.5, OAK, 8);
  g.box(-2.4, 4.38, -1.2, -.4, 4.42, -.4, OAK, 8); g.box(-1.6, y2, .9, -.7, 4.3, 1.8, DK, 0);
  g.box(-11.2, 0, 10.2, -1.4, .16, 10.45, RIM, 2); g.box(-11.2, 0, 13.35, -1.4, .16, 13.6, RIM, 2); g.box(-11.2, 0, 10.45, -10.95, .16, 13.35, RIM, 2); g.box(-1.65, 0, 10.45, -1.4, .16, 13.35, RIM, 2);
  villaDetail(E, g);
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
  return { open: st, view: { az: 28, r: 33, h: 3.6, tgt: [-1.6, 2.7, 2.2], fov: 30 * RAD, sy: -.16, k: .75 } };
}

/* ---------- Gargoyle's five systems on the villa ---------- */
export const DEVICES = {
  lights: { anchor: [-.5, 1.7, 4.5], n: [0, 0, 1], pref: 6 },
  shades: { anchor: [-5, 5.35, 5.6], n: [0, 0, 1], pref: 350 },
  door: { anchor: [5.3, 1.7, 4.5], n: [0, 0, 1], pref: 16 },
  cams: { anchor: [-9.45, 6.05, 5.45], n: [-.7, 0, .7], pref: 326 },
  garden: { anchor: [5.3, .9, 11], n: [0, .45, .89], pref: 20 }
};
function cone(g, len, rad) {
  const n = 12;
  for (let i = 0; i < n; i++) { const a0 = i / n * 6.283, a1 = (i + 1) / n * 6.283;
    g.v(0, 0, .08, 0, 1, 0, [1, 1, 1], 0); g.v(Math.cos(a0) * rad, Math.sin(a0) * rad, len, 0, 1, 0, [0, 0, 0], 0); g.v(Math.cos(a1) * rad, Math.sin(a1) * rad, len, 0, 1, 0, [0, 0, 0], 0); }
}
function addDevices(E, villa) {
  const FR = hex('#2A2B29'), OFF = [.2, .2, .19], LIN = hex('#E8E5DD'), D = {};
  { const a = new Geo(); a.quad([[-7.7, .2, 4.1], [2.1, .2, 4.1], [2.1, 2.98, 4.1], [-7.7, 2.98, 4.1]], [0, 0, 1], [1, 1, 1], 0);
    const g1 = E.addGlow(a, { c: [-2.8, 2.3, 4.1], s: [1 / 5.6, 1 / 2.6, 0], gain: .55 });
    const b = new Geo(); b.quad([[-7.62, .2, 1.4], [-7.62, .2, 4.1], [-7.62, 2.98, 4.1], [-7.62, 2.98, 1.4]], [1, 0, 0], [1, 1, 1], 0);
    const g2 = E.addGlow(b, { c: [-7.62, 2.3, 2.8], s: [0, 1 / 2.6, 1 / 2.2], gain: .45 });
    const s = new Geo(); s.box(-7, 2.96, .4, -4, 3.0, .5, OFF, 9); s.box(-7, 2.96, 2.6, -4, 3.0, 2.7, OFF, 9);
    const strip = { value: 0 }; E.addDyn(s, null, { uEmit: strip });
    D.lights = { set(t) { g1.uEmit.value = g2.uEmit.value = strip.value = t; } }; }
  { const top = 5.95, s = new Geo(); s.box(-7.9, 4.62, 5.22, -2.1, top, 5.25, LIN, 0); const p = E.addDyn(s, null);
    D.shades = { set(t) { const k = .12 + .88 * t; p.model = M4.mul(M4.trans(0, top, 0), M4.mul(M4.scale(1, k, 1), M4.trans(0, -top, 0))); } }; }
  { const pl = new Geo(); pl.box(4.9, 2.84, 5.1, 5.7, 2.88, 5.3, OFF, 9); const porchU = { value: 0 }; E.addDyn(pl, null, { uEmit: porchU });
    const q = new Geo(); q.quad([[3.4, .15, 4.55], [7.2, .15, 4.55], [7.2, .15, 7.6], [3.4, .15, 7.6]], [0, 1, 0], [1, 1, 1], 0);
    const pool = E.addGlow(q, { c: [5.3, .15, 5.4], s: [1 / 2, 0, 1 / 2], gain: .5 });
    D.door = { set(t) { villa.open.pd.forEach(i => i.set(t)); porchU.value = t; pool.uEmit.value = t; } }; }
  { const lens = [], cones = [];
    const mount = (p, yaw, tilt, len, rad) => {
      const M = M4.mul(M4.trans(p[0], p[1], p[2]), M4.mul(M4.rotY(yaw), M4.rotX(tilt)));
      const b = new Geo(), CW = hex('#E8E7E2'); b.m = M;
      b.box(-.075, -.065, -.22, .075, .065, .05, CW, 3); b.box(-.085, .065, -.25, .085, .085, .09, CW, 3);
      b.box(-.06, -.055, .05, .06, .055, .058, FR, 3); b.box(-.03, -.13, -.2, .03, -.065, -.12, CW, 3); E.addStatic(b);
      const l = new Geo(); l.m = M; l.box(-.05, -.05, .06, .05, .05, .075, OFF, 9); const lu = { value: 0 }; E.addDyn(l, null, { uEmit: lu }); lens.push(lu);
      const c = new Geo(); c.m = M; cone(c, len, rad); cones.push(E.addGlow(c, { gain: .045 }));
    };
    mount([-9.5, 6.12, 5.5], -PI / 4, 22 * RAD, 7, 2.8); mount([6.5, 2.78, 5.92], 17 * RAD, 26 * RAD, 6, 2.4);
    D.cams = { set(t) { lens.forEach(u => u.value = t); cones.forEach(u => u.uEmit.value = t); } }; }
  { const b = new Geo(), hd = new Geo(), pools = [];
    for (const z of [7.9, 10.4, 12.9, 15.4]) for (const x of [4.15, 6.45]) {
      b.box(x - .055, .06, z - .055, x + .055, .62, z + .055, FR, 3); hd.box(x - .065, .62, z - .065, x + .065, .72, z + .065, OFF, 9);
      const q = new Geo(); q.quad([[x - 1.6, .07, z - 1.6], [x + 1.6, .07, z - 1.6], [x + 1.6, .07, z + 1.6], [x - 1.6, .07, z + 1.6]], [0, 1, 0], [1, 1, 1], 0);
      pools.push(E.addGlow(q, { c: [x, .07, z], s: [1 / 1.6, 0, 1 / 1.6], gain: .42 }));
    }
    const dl = []; for (let x = -8.9; x < 2.2; x += 1.85) dl.push([x, 5.05]); for (let z = 3.2; z > 1; z -= 1.9) dl.push([-8.8, z]);
    for (const [x, z] of dl) { hd.box(x - .07, 3.335, z - .07, x + .07, 3.348, z + .07, OFF, 9);
      const q = new Geo(); q.quad([[x - 1.4, .145, z - 1.4], [x + 1.4, .145, z - 1.4], [x + 1.4, .145, z + 1.4], [x - 1.4, .145, z + 1.4]], [0, 1, 0], [1, 1, 1], 0);
      pools.push(E.addGlow(q, { c: [x, .145, z], s: [1 / 1.4, 0, 1 / 1.4], gain: .3 })); }
    E.addStatic(b); const headU = { value: 0 }; E.addDyn(hd, null, { uEmit: headU });
    D.garden = { set(t) { headU.value = t; pools.forEach(u => u.uEmit.value = t); } }; }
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

function deviceRig(E, villa, initial) {
  const D = addDevices(E, villa), st = {};
  for (const k in D) { const on = initial[k] ? 1 : 0; st[k] = { t: on, to: on }; D[k].set(smooth(on)); }
  return {
    D, st,
    set(map) { for (const k in map) if (st[k]) st[k].to = map[k] ? 1 : 0; },
    step(dt) { let moving = false; const sp = REDUCE() ? 1 / .3 : 1 / 1.5;
      for (const k in st) { const s = st[k]; if (s.t !== s.to) { s.t = s.to > s.t ? Math.min(s.to, s.t + dt * sp) : Math.max(s.to, s.t - dt * sp); D[k].set(smooth(s.t)); moving = true; } }
      if (moving) E.shadowDirty = true; return moving; }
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
  let last = 0, lastDraw = 0, drew = false, id = 0;
  if (L) L.add(() => cancelAnimationFrame(id));
  const f = now => {
    if (L && L.dead) return;
    const ms = last ? now - last : 16; last = now;
    const moving = step(Math.min(ms / 1000, E.soft ? .5 : .05), now);
    if (drew && moving && E.adapt(ms)) o.dirty = true;
    if (E.resize()) o.dirty = true;
    drew = false;
    const idleTick = o.ripple && !E.soft && now - lastDraw > 32;
    if (o.vis !== false && (moving || o.dirty || idleTick)) { E.time = now / 1000; draw(); o.dirty = false; lastDraw = now; drew = true; }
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

export { M4, Geo, MODELS };
