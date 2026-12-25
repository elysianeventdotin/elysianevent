'use client';
import { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';

const TAU = Math.PI * 2;
const rnd = (a = 1) => (Math.random() - 0.5) * 2 * a;
type P = [number, number, number];

/** Ringed flower dome, hanging garlands, four wound pillars and a floor of light. */
function mandap(): P {
  const k = Math.random();
  if (k < 0.34) {
    const t = Math.floor(Math.random() * 8) / 7, a = Math.random() * TAU, r = 1.55 * Math.cos(t * 1.32);
    return [Math.cos(a) * r + rnd(0.012), 0.5 + 0.85 * Math.sin(t * 1.32) + rnd(0.012), Math.sin(a) * r + rnd(0.012)];
  }
  if (k < 0.56) {
    const n = Math.floor(Math.random() * 56), a = (n / 56) * TAU, len = 0.3 + 0.16 * Math.sin(n * 2.4);
    return [Math.cos(a) * 1.55 + rnd(0.01), 0.5 - Math.random() * len, Math.sin(a) * 1.55 + rnd(0.01)];
  }
  if (k < 0.8) {
    const a = (Math.floor(Math.random() * 4) / 4) * TAU + TAU / 8, u = Math.random(), h = u * TAU * 5 + (Math.random() < 0.5 ? Math.PI : 0), w = 0.09 + rnd(0.02);
    return [Math.cos(a) * 1.3 + Math.cos(h) * w, -1.3 + u * 1.85, Math.sin(a) * 1.3 + Math.sin(h) * w];
  }
  const a = Math.random() * TAU, r = Math.round(Math.pow(Math.random(), 0.7) * 16) / 16 * 2.9 + rnd(0.02);
  return [Math.cos(a) * r, -1.32 + rnd(0.01), Math.sin(a) * r];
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

const vert = `precision highp float;
uniform vec2 uRot, uOff, uView; uniform float uCam; attribute vec3 position;
uniform float uTime, uMorph, uIntro, uPx; uniform vec2 uPointer;
attribute vec3 aB, aC; attribute vec4 aR; varying float vA; varying float vTone;
vec3 spin(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x+s*p.z, p.y, c*p.z-s*p.x); }
void main(){
  float d = aR.x * .45;
  float m1 = smoothstep(d, d + .55, uMorph), m2 = smoothstep(d, d + .55, uMorph - 1.);
  float turn = uTime * .09;
  vec3 a = spin(position, turn), b = spin(aB, turn), c = spin(aC, sin(uTime * .35) * .38);
  vec3 p = mix(mix(a, b, m1), c, m2);
  float fly = sin(m1 * 3.14159) + sin(m2 * 3.14159);
  vec3 drift = vec3(sin(aR.y*40. + p.y*2. + uTime*.6), cos(aR.z*40. + p.x*2. + uTime*.5), sin(aR.w*40. + uTime*.4));
  p += drift * (fly * .55 + .012);
  float i = smoothstep(aR.x * .5, aR.x * .5 + .5, uIntro);
  p = mix((aR.yzw - .5) * vec3(12., 8., 8.), p, i);
  p = spin(p, uRot.y); float rc = cos(uRot.x), rs = sin(uRot.x);
  p = vec3(p.x, rc*p.y - rs*p.z, rs*p.y + rc*p.z);
  vec3 mv = p + vec3(uOff, -uCam);
  vec2 q = mv.xy / -mv.z - uPointer; float near = exp(-dot(q, q) * 90.);
  mv.xy += normalize(q + 1e-4) * near * .32;
  gl_Position = vec4(mv.xy * uView, 0., -mv.z);
  float tw = .65 + .35 * sin(uTime * (1. + aR.y * 2.) + aR.z * 50.);
  gl_PointSize = uPx * (aR.w > .985 ? 3.2 : .8 + aR.w * .8) * (5. / -mv.z);
  vA = tw * (.3 + .7 * i) * (.75 - fly * .2) + near * .6; vTone = aR.y;
}`;
const frag = `precision mediump float;
varying float vA; varying float vTone;
void main(){
  float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .0, d); 
  vec3 col = mix(vec3(.77,.53,.22), vec3(1.,.88,.66), vTone);
  gl_FragColor = vec4(col, min(1., a * a * vA * 1.35));
}`;

/** `progress` runs 0 → 1 across the hero and carries the light through its three forms. */
export default function LightField({ progress, onFail }: { progress: MotionValue<number>; onFail: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current; if (!el) return;
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { antialias: false, alpha: true, depth: false, powerPreference: 'high-performance' });
    if (!gl) { onFail(); return; }
    const small = innerWidth < 768, n = small ? 13000 : 26000, dpr = Math.min(devicePixelRatio, small ? 2 : 1.75);
    cv.style.cssText = 'width:100%;height:100%;display:block'; el.appendChild(cv);
    const sh = (t: number, src: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, vert)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); onFail(); return; }
    gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
    const attr = (name: string, size: number, data: Float32Array) => {
      const loc = gl.getAttribLocation(pr, name), buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); return buf;
    };
    const second = fill(n, cloche);
    attr('position', 3, fill(n, mandap)); attr('aB', 3, second); const third = attr('aC', 3, second); attr('aR', 4, new Float32Array(n * 4).map(() => Math.random()));
    let dead = false;
    flame(n).then((f) => { if (!dead) { gl.bindBuffer(gl.ARRAY_BUFFER, third); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW); } }).catch(() => {});
    const u = Object.fromEntries(['uTime', 'uMorph', 'uIntro', 'uPx', 'uPointer', 'uRot', 'uOff', 'uView', 'uCam'].map((k) => [k, gl.getUniformLocation(pr, k)]));
    const f = 1 / Math.tan((18 * Math.PI) / 180);
    let aspect = 1, time = 0, morph = 0, intro = 0, rx = 0, ry = 0, tx = 0, ty = 0, px = 9, py = 9, gx = 9, gy = 9;
    const size = () => {
      const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); gl.viewport(0, 0, cv.width, cv.height); aspect = w / h;
      const wide = aspect > 1.05, cam = wide ? 7 : Math.max(8.5, 6.2 / aspect);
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
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, n); id = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; last = performance.now(); id = requestAnimationFrame(frame); } else if (!e.isIntersecting) { on = false; cancelAnimationFrame(id); } });
    io.observe(el);
    const lost = (e: Event) => { e.preventDefault(); onFail(); };
    cv.addEventListener('webglcontextlost', lost);
    return () => { dead = true; cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', move); cv.removeEventListener('webglcontextlost', lost); gl.getExtension('WEBGL_lose_context')?.loseContext(); cv.remove(); };
  }, [progress, onFail]);
  return <div ref={host} className="absolute inset-0" aria-hidden="true" />;
}
