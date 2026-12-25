'use client';
import { useEffect, useRef } from 'react';
const vs = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
const fs = `precision highp float;
uniform vec2 uR; uniform float uT, uS; uniform vec2 uM;
float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for(int i = 0; i < 4; i++){ v += a * n(p); p = mat2(1.6,1.2,-1.2,1.6) * p; a *= .5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / uR, p = (gl_FragCoord.xy - .5 * uR) / min(uR.x, uR.y);
  p.y -= uS * .22; p += (uM - .5) * .12;
  float t = uT * .035;
  vec2 q = vec2(fbm(p * 1.1 + t), fbm(p * 1.1 + vec2(5.2, 1.3) - t));
  float f = fbm(p * 1.3 + q * 2.1 + vec2(t, -t));
  vec3 c = vec3(.032, .078, .055);
  c = mix(c, vec3(.075, .215, .15), smoothstep(.35, .8, f));
  c += vec3(.34, .18, .05) * pow(smoothstep(.45, .85, q.x * f * 2.), 2.) * .55;
  float silk = abs(sin((f * 2.2 + q.y * 1.4) * 26.)); 
  c += vec3(.85, .68, .4) * smoothstep(.09, .0, silk) * smoothstep(.36, .7, f) * .14;
  c *= .62 + .38 * smoothstep(1.25, .2, length(uv - .5) * 1.5);
  c += (h(gl_FragCoord.xy + fract(uT)) - .5) * .012;
  gl_FragColor = vec4(c, 1.);
}`;
/** Slow silk of green and gold light behind every page. Rendered small and scaled up, at 30fps. */
export default function Aurora() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return;
    const sh = (t: number, s: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = (k: string) => gl.getUniformLocation(pr, k), R = u('uR'), T = u('uT'), S = u('uS'), M = u('uM');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let id = 0, last = 0, mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5, sc = scrollY / innerHeight;
    const draw = (t: number) => {
      sc += (scrollY / innerHeight - sc) * 0.12; mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      gl.uniform2f(R, cv.width, cv.height); gl.uniform1f(T, still ? 40 : 40 + t / 1000); gl.uniform1f(S, still ? 0 : sc); gl.uniform2f(M, mx, my); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const size = () => { const k = innerWidth < 768 ? 0.6 : 0.5; cv.width = Math.round(innerWidth * k); cv.height = Math.round(innerHeight * k); gl.viewport(0, 0, cv.width, cv.height); if (still) draw(0); };
    const loop = (t: number) => { id = requestAnimationFrame(loop); if (t - last < 32) return; last = t; draw(t); };
    const move = (e: PointerEvent) => { tx = e.clientX / innerWidth; ty = 1 - e.clientY / innerHeight; };
    size(); addEventListener('resize', size); if (!still) { addEventListener('pointermove', move, { passive: true }); id = requestAnimationFrame(loop); }
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size); removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
