'use client';
import { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';

const TAU = Math.PI * 2;
const rnd = (a = 1) => (Math.random() - 0.5) * 2 * a;
type P = [number, number, number];

const load = async (src: string) => { const img = new Image(); img.src = src; await img.decode(); return img; };
const pixels = (img: HTMLImageElement, w: number, h: number) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(img, 0, 0, w, h); return g.getImageData(0, 0, w, h).data;
};
/** Relief grid for the photograph: each vertex is (u, v, nearness), nearness read from the depth map. */
const GW = 240, GH = 147;
function relief(depth: HTMLImageElement) {
  const d = pixels(depth, GW, GH), v = new Float32Array(GW * GH * 3), ix = new Uint16Array((GW - 1) * (GH - 1) * 6);
  for (let y = 0, i = 0; y < GH; y++) for (let x = 0; x < GW; x++, i++) v.set([x / (GW - 1), y / (GH - 1), d[i * 4] / 255], i * 3);
  for (let y = 0, i = 0; y < GH - 1; y++) for (let x = 0; x < GW - 1; x++, i += 6) { const a = y * GW + x; ix.set([a, a + GW, a + 1, a + 1, a + GW, a + GW + 1], i); }
  return { v, ix };
}
/** Points of light resting on the photo, gathered where it is brightest. */
function sparks(n: number, photo: HTMLImageElement, grid: Float32Array) {
  const c = pixels(photo, GW, GH), out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let k = 0;
    for (let t = 0; t < 12; t++) { k = Math.floor(Math.random() * GW * GH); if (Math.random() < Math.pow((c[k * 4] * 0.6 + c[k * 4 + 1] * 0.4) / 255, 2.5)) break; }
    out.set([grid[k * 3], grid[k * 3 + 1], grid[k * 3 + 2]], i * 3);
  }
  return out;
}
/** Serving cloche on its plate, with steam. */
function cloche(): P {
  const k = Math.random(), a = Math.random() * TAU;
  if (k < 0.6) {
    const line = Math.random() < 0.55, t = (line ? Math.floor(Math.random() * 13) / 13 : Math.random()) * Math.PI / 2;
    const b = line ? a : (Math.floor(Math.random() * 36) / 36) * TAU;
    return [Math.cos(b) * Math.cos(t) * 1.6, -0.75 + Math.sin(t) * 1.35, Math.sin(b) * Math.cos(t) * 1.6];
  }
  if (k < 0.66) { const t = Math.acos(rnd()); return [Math.sin(t) * Math.cos(a) * 0.13, 0.76 + Math.cos(t) * 0.13, Math.sin(t) * Math.sin(a) * 0.13]; }
  if (k < 0.78) { const b = Math.random() * TAU, r = 1.64 + Math.cos(b) * 0.05; return [Math.cos(a) * r, -0.77 + Math.sin(b) * 0.05, Math.sin(a) * r]; }
  if (k < 0.93) { const r = 1.65 + Math.floor(Math.random() * 5) * 0.1; return [Math.cos(a) * r, -0.9 + (r - 1.65) * 0.16, Math.sin(a) * r]; }
  const u = Math.random(), s = Math.floor(Math.random() * 3); return [(s - 1) * 0.35 + Math.sin(u * 7 + s) * 0.12, 0.95 + u * 0.95, Math.cos(u * 5 + s) * 0.12];
}
/** The brand flame, sampled from the logo itself. */
async function flame(count: number) {
  const img = new Image(); img.src = '/logo-mark.png'; await img.decode();
  const w = 163, h = 218, c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(img, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h).data, on = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 128;
  const all: number[] = [], edge: number[] = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (on(x, y)) { all.push(x, y); if (!on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1)) edge.push(x, y); }
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const s = Math.random() < 0.45 && edge.length ? edge : all, j = Math.floor(Math.random() * (s.length / 2)) * 2;
    out[i * 3] = ((s[j] + Math.random()) / h - w / h / 2) * 3.2; out[i * 3 + 1] = (0.5 - (s[j + 1] + Math.random()) / h) * 3.2; out[i * 3 + 2] = rnd(0.16);
  }
  return out;
}
const fill = (n: number, f: () => P) => { const o = new Float32Array(n * 3); for (let i = 0; i < n; i++) o.set(f(), i * 3); return o; };

// Places a (u, v, nearness) point along its own camera ray, so the untouched view is exactly the photograph,
// then turns it about the middle of the scene to reveal the depth.
const place = `
uniform vec2 uView, uTilt; uniform vec4 uFrame; uniform float uCam;
vec3 place(vec3 q){
  float z = (q.z - .45) * 1.6;
  vec3 p = vec3((uFrame.xy + (q.xy - .5) * vec2(2., -2.) * uFrame.zw) * (uCam - z) / uCam, z);
  p.xy -= uFrame.xy; float c = cos(uTilt.y), s = sin(uTilt.y);
  p = vec3(c*p.x + s*p.z, p.y, c*p.z - s*p.x); c = cos(uTilt.x); s = sin(uTilt.x);
  p = vec3(p.x, c*p.y - s*p.z, s*p.y + c*p.z); p.xy += uFrame.xy;
  return p - vec3(0., 0., uCam);
}`;
const photoVert = `precision highp float;${place}
attribute vec3 position; varying vec2 vUv;
void main(){ vUv = position.xy; vec3 mv = place(position); gl_Position = vec4(mv.xy * uView, (-mv.z - 6.) * .1 * -mv.z, -mv.z); }`;
const photoFrag = `precision highp float;
uniform sampler2D uPhoto; uniform float uShow; uniform vec4 uFade; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1.,0.)), f.x), mix(h(i+vec2(0.,1.)), h(i+1.), f.x), f.y); }
void main(){
  vec3 c = texture2D(uPhoto, vUv).rgb;
  float edge = smoothstep(0., uFade.x, vUv.x) * smoothstep(0., uFade.y, 1. - vUv.x) * smoothstep(0., uFade.z, vUv.y) * smoothstep(0., uFade.w, 1. - vUv.y);
  float g = n(vUv * vec2(7., 4.5)) * .4 + n(vUv * vec2(60., 38.)) * .2 + h(floor(vUv * vec2(560., 348.))) * .4;
  float t = uShow * 1.4 - .2, a = smoothstep(g - .18, g + .18, t);
  c = c * .9 + vec3(1., .78, .42) * (a * (1. - a) * 1.1);
  a *= edge; gl_FragColor = vec4(c * a, a);
}`;
const vert = `precision highp float;${place}
uniform vec2 uRot, uOff; attribute vec3 position;
uniform float uTime, uMorph, uIntro, uPx; uniform vec2 uPointer;
attribute vec3 aB, aC; attribute vec4 aR; varying float vA; varying float vTone;
vec3 spin(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x+s*p.z, p.y, c*p.z-s*p.x); }
void main(){
  float d = aR.x * .45;
  float m1 = smoothstep(d, d + .55, uMorph), m2 = smoothstep(d, d + .55, uMorph - 1.);
  float turn = uTime * .09;
  vec3 b = spin(aB, turn), c = spin(aC, sin(uTime * .35) * .38);
  vec3 p = mix(b, c, m2);
  float fly = sin(m1 * 3.14159) + sin(m2 * 3.14159);
  vec3 drift = vec3(sin(aR.y*40. + p.y*2. + uTime*.6), cos(aR.z*40. + p.x*2. + uTime*.5), sin(aR.w*40. + uTime*.4));
  p += drift * .012;
  float i = smoothstep(aR.x * .5, aR.x * .5 + .5, uIntro);
  p = spin(p, uRot.y); float rc = cos(uRot.x), rs = sin(uRot.x);
  p = vec3(p.x, rc*p.y - rs*p.z, rs*p.y + rc*p.z);
  vec3 rest = mix((aR.yzw - .5) * vec3(12., 8., 6.) - vec3(0., 0., uCam), place(position), i);
  vec3 mv = mix(rest, p + vec3(uOff, -uCam), m1) + drift * fly * .55;
  vec2 q = mv.xy / -mv.z - uPointer; float near = exp(-dot(q, q) * 90.);
  mv.xy += normalize(q + 1e-4) * near * .32;
  gl_Position = vec4(mv.xy * uView, 0., -mv.z);
  float tw = .65 + .35 * sin(uTime * (1. + aR.y * 2.) + aR.z * 50.);
  gl_PointSize = uPx * (aR.w > .985 ? 3.2 : .8 + aR.w * .8) * (5. / -mv.z);
  vA = tw * (.3 + .7 * i) * (.75 - fly * .2) + near * .6; vTone = aR.y;
  // Once settled on the photo only a few glints stay lit.
  vA *= mix(1., aR.w > .985 ? .8 : 0., smoothstep(.75, 1., i) * (1. - smoothstep(0., .25, m1)));
}`;
const frag = `precision mediump float;
varying float vA; varying float vTone;
void main(){
  float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .0, d); 
  vec3 col = mix(vec3(.77,.53,.22), vec3(1.,.88,.66), vTone);
  gl_FragColor = vec4(col, min(1., a * a * vA * 1.35));
}`;

/** `progress` runs 0 → 1 across the hero and carries the light through its three scenes: a photograph in relief, a cloche, the brand flame. */
export default function LightField({ progress, onFail }: { progress: MotionValue<number>; onFail: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current; if (!el) return;
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { antialias: false, alpha: true, depth: true, powerPreference: 'high-performance' });
    if (!gl) { onFail(); return; }
    const small = innerWidth < 768, n = small ? 13000 : 26000, dpr = Math.min(devicePixelRatio, small ? 2 : 1.75);
    cv.style.cssText = 'width:100%;height:100%;display:block'; el.appendChild(cv);
    const sh = (t: number, src: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const link = (v: string, f: string) => { const o = gl.createProgram()!; gl.attachShader(o, sh(gl.VERTEX_SHADER, v)); gl.attachShader(o, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(o, 0, 'position'); gl.linkProgram(o); return o; };
    const pr = link(vert, frag), pp = link(photoVert, photoFrag);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS) || !gl.getProgramParameter(pp, gl.LINK_STATUS)) { cv.remove(); onFail(); return; }
    gl.enable(gl.BLEND); gl.depthFunc(gl.LEQUAL); gl.clearColor(0, 0, 0, 0);
    const attr = (name: string, size: number, data: Float32Array) => {
      const loc = gl.getAttribLocation(pr, name), buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); return buf;
    };
    const second = fill(n, cloche);
    const first = gl.createBuffer(), mesh = gl.createBuffer(), index = gl.createBuffer(); gl.enableVertexAttribArray(0);
    attr('aB', 3, second); const third = attr('aC', 3, second); attr('aR', 4, new Float32Array(n * 4).map(() => Math.random()));
    let dead = false, ready = false, wake = () => {};
    Promise.all([load(small ? '/img/hero-buffet-sm.webp' : '/img/hero-buffet.webp'), load('/img/hero-buffet-depth.webp')]).then(([photo, depth]) => {
      if (dead) return;
      const { v, ix } = relief(depth);
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, first); gl.bufferData(gl.ARRAY_BUFFER, sparks(n, photo, v), gl.STATIC_DRAW);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
      for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
      ready = true; wake();
    }).catch(() => { if (!dead) onFail(); });
    flame(n).then((f) => { if (!dead) { gl.bindBuffer(gl.ARRAY_BUFFER, third); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW); } }).catch(() => {});
    const locs = (o: WebGLProgram, names: string[]) => Object.fromEntries(names.map((k) => [k, gl.getUniformLocation(o, k)]));
    const u = locs(pr, ['uTime', 'uMorph', 'uIntro', 'uPx', 'uPointer', 'uRot', 'uOff', 'uView', 'uCam', 'uTilt', 'uFrame']), w = locs(pp, ['uView', 'uCam', 'uTilt', 'uFrame', 'uShow', 'uFade']);
    const f = 1 / Math.tan((18 * Math.PI) / 180);
    let aspect = 1, time = 0, morph = 0, intro = 0, rx = 0, ry = 0, tx = 0, ty = 0, px = 9, py = 9, gx = 9, gy = 9;
    const size = () => {
      const cw = el.clientWidth, h = el.clientHeight; if (!cw || !h) return;
      cv.width = Math.round(cw * dpr); cv.height = Math.round(h * dpr); gl.viewport(0, 0, cv.width, cv.height); aspect = cw / h;
      const wide = aspect > 1.05, cam = wide ? 7 : Math.max(8.5, 6.2 / aspect);
      // Photo frame in scene units (centre, half size): right of the copy on wide screens, above it on tall ones.
      const vh = cam / f, vw = vh * aspect, half = wide ? Math.max(vw * 0.4, vh * 0.8 * 1.612) : vh * 0.52 * 1.612;
      const frame = [wide ? vw - half * 0.94 : half * 0.12, wide ? 0 : vh * 0.42, half, half / 1.612] as const;
      gl.useProgram(pp); gl.uniform2f(w.uView, f / aspect, f); gl.uniform1f(w.uCam, cam); gl.uniform4f(w.uFrame, ...frame);
      if (wide) gl.uniform4f(w.uFade, 0.56, 0.16, 0.24, 0.24); else gl.uniform4f(w.uFade, 0.05, 0.05, 0.42, 0.5);
      gl.useProgram(pr); gl.uniform4f(u.uFrame, ...frame);
      gl.uniform2f(u.uView, f / aspect, f); gl.uniform1f(u.uCam, cam);
      gl.uniform2f(u.uOff, wide ? Math.min(1.75, aspect * 0.98) : 0, wide ? 0 : cam * 0.115);
      gl.uniform1f(u.uPx, ((dpr * h) / 260) * (wide ? 0.95 : 1.35));
    };
    size(); const ro = new ResizeObserver(size); ro.observe(el);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const b = el.getBoundingClientRect(); tx = ((e.clientX - b.left) / b.width) * 2 - 1; ty = 1 - ((e.clientY - b.top) / b.height) * 2;
      gx = (tx * aspect) / f; gy = ty / f; if (px > 8) { px = gx; py = gy; }
    };
    addEventListener('pointermove', move, { passive: true });
    let id = 0, last = 0, on = false;
    const span = (p: number, a: number, z: number) => Math.min(1, Math.max(0, (p - a) / (z - a)));
    const frame = (t: number) => {
      const dt = Math.min((t - last) / 1000 || 0, 0.05), p = progress.get(); last = t;
      time += dt; intro = Math.min(1, intro + dt / 2.8);
      // Hold each form, travel between them.
      morph += (span(p, 0.16, 0.42) + span(p, 0.58, 0.84) - morph) * (1 - Math.exp(-dt * 7));
      const k = 1 - Math.exp(-dt * 8); px += (gx - px) * k; py += (gy - py) * k;
      rx += (0.13 - ty * 0.07 - rx) * 0.04; ry += (tx * 0.14 - ry) * 0.04;
      gl.uniform1f(u.uTime, time); gl.uniform1f(u.uMorph, morph); gl.uniform1f(u.uIntro, intro); gl.uniform2f(u.uPointer, px, py); gl.uniform2f(u.uRot, rx, ry);
      
      const sx = (rx - 0.13) * 0.7 + Math.sin(time * 0.31) * 0.012, sy = ry * 0.42 + 0.015 + Math.sin(time * 0.42) * 0.03;
      gl.uniform2f(u.uTilt, sx, sy); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const show = span(intro, 0.45, 1) * (1 - span(morph, 0.02, 0.5));
      if (show > 0) {
        gl.useProgram(pp); gl.uniform2f(w.uTilt, sx, sy); gl.uniform1f(w.uShow, show);
        gl.enable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.bindBuffer(gl.ARRAY_BUFFER, mesh); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.drawElements(gl.TRIANGLES, (GW - 1) * (GH - 1) * 6, gl.UNSIGNED_SHORT, 0);
        gl.disable(gl.DEPTH_TEST); gl.useProgram(pr);
      }
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);
      gl.bindBuffer(gl.ARRAY_BUFFER, first); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.POINTS, 0, n); id = requestAnimationFrame(frame);
    };
    let seen = false;
    wake = () => { if (seen && ready && !on) { on = true; last = performance.now(); id = requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); else { on = false; cancelAnimationFrame(id); } });
    io.observe(el);
    const lost = (e: Event) => { e.preventDefault(); onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { dead = true; cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', move); cv.removeEventListener('webglcontextlost', lost); gl.getExtension('WEBGL_lose_context')?.loseContext(); cv.remove(); };
  }, [progress, onFail]);
  return <div ref={host} className="absolute inset-0" aria-hidden="true" />;
}
