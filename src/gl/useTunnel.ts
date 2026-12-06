import { useEffect, type RefObject } from 'react';
import VS from './fullscreen.vert';
import SCENE from './tunnel.scene.frag';
import POST from './tunnel.post.frag';
import { BEAT, now, onTunnel, tunnel } from './bus';
import { whenIdle } from '@/lib/motion';

/** Post-pass cell size in CSS px per mode: LED dots, ASCII glyphs, ink halftone. */
const CELL = [14, 8, 7] as const;
const MAX_DPR = 1.5;
/** A frame slower than this counts as a miss; 30 misses in a row raise the cell size one step. */
const BUDGET_MS = 25;
const MISS_LIMIT = 30;
const STEP_PX = 2;
const MAX_STEPS = 3;
/** The single frame rendered under prefers-reduced-motion. */
const STILL_T = 11.3;
/** Freeze the still frame just after a beat, when the walls are lit. */
const STILL_K = 0.1;
const LERP = 0.06;
const IDLE_POINTER_S = 3;

export function useTunnel(ref: RefObject<HTMLCanvasElement | null>, reduced: boolean) {
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let stop: (() => void) | undefined;
    const cancel = whenIdle(() => {
      stop = start(cv, reduced);
    });
    return () => {
      cancel();
      stop?.();
    };
  }, [ref, reduced]);
}

const setGl = (v: 'on' | 'off') => (document.documentElement.dataset.gl = v);

function start(cv: HTMLCanvasElement, reduced: boolean): () => void {
  const gl = cv.getContext('webgl', {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
    powerPreference: 'high-performance',
  });
  if (!gl) {
    setGl('off');
    return () => {};
  }

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const program = (fs: string) => {
    const v = shader(gl.VERTEX_SHADER, VS);
    const f = shader(gl.FRAGMENT_SHADER, fs);
    if (!v || !f) return null;
    const p = gl.createProgram()!;
    gl.attachShader(p, v);
    gl.attachShader(p, f);
    gl.bindAttribLocation(p, 0, 'a');
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  };
  const p1 = program(SCENE);
  const p2 = program(POST);
  if (!p1 || !p2) {
    setGl('off');
    return () => {};
  }
  const loc = <K extends string>(p: WebGLProgram, names: readonly K[]) =>
    Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(p, n)])) as Record<K, WebGLUniformLocation | null>;
  const u1 = loc(p1, ['G', 'T', 'S', 'K', 'HUE', 'M'] as const);
  const u2 = loc(p2, ['X', 'G', 'CS', 'MODE', 'T'] as const);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture();
  const fb = gl.createFramebuffer();
  setGl('on');

  const t0 = now();
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, at: -1e9 };
  let gw = 0;
  let gh = 0;
  let dpr = 1;
  let steps = 0;
  let misses = 0;
  let last = 0;
  let raf = 0;
  let lost = false;
  let drawnMode = -1;

  const size = () => {
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const w = Math.max(1, Math.round(cv.clientWidth * dpr));
    const h = Math.max(1, Math.round(cv.clientHeight * dpr));
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
  };

  const draw = (T: number, still: boolean) => {
    const w = cv.width;
    const h = cv.height;
    const mode = tunnel.mode;
    const cs = Math.round((CELL[mode as 0 | 1 | 2] + steps * STEP_PX) * dpr);
    const nw = Math.ceil(w / cs);
    const nh = Math.ceil(h / cs);
    if (nw !== gw || nh !== gh) {
      gw = nw;
      gh = nh;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gw, gh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    }
    // K: seconds since the last pulse, either the beat on the 120 BPM grid (as in the reel) or an explicit one.
    const t = now();
    const since = t - tunnel.pulseAt;
    const K = still ? STILL_K : Math.min(t % BEAT, since >= 0 ? since : Infinity);

    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.viewport(0, 0, gw, gh);
    gl.useProgram(p1);
    gl.uniform2f(u1.G, gw, gh);
    gl.uniform1f(u1.T, T);
    gl.uniform1f(u1.S, still ? 0 : tunnel.scroll);
    gl.uniform1f(u1.K, K);
    gl.uniform1f(u1.HUE, tunnel.hue + T * 0.01);
    gl.uniform2f(u1.M, ptr.x, ptr.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(p2);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(u2.X, 0);
    gl.uniform2f(u2.G, gw, gh);
    gl.uniform1f(u2.CS, cs);
    gl.uniform1f(u2.MODE, mode);
    gl.uniform1f(u2.T, T);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    drawnMode = mode;
  };

  const running = () => !lost && !document.hidden && tunnel.visible;

  const frame = (ms: number) => {
    raf = 0;
    if (!running()) return;
    const dt = ms - last;
    last = ms;
    if (dt > BUDGET_MS && dt < 250) {
      if (++misses >= MISS_LIMIT && steps < MAX_STEPS) {
        steps++;
        misses = 0;
      }
    } else misses = 0;
    const T = now() - t0;
    if (now() - ptr.at > IDLE_POINTER_S) {
      ptr.tx = Math.sin(T * 0.4) * 0.3;
      ptr.ty = Math.cos(T * 0.33) * 0.18;
    }
    ptr.x += (ptr.tx - ptr.x) * LERP;
    ptr.y += (ptr.ty - ptr.y) * LERP;
    draw(T, false);
    raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (lost) return;
    if (reduced) {
      if (drawnMode !== tunnel.mode) draw(STILL_T, true);
      return;
    }
    if (!raf && running()) {
      last = performance.now();
      misses = 0;
      raf = requestAnimationFrame(frame);
    }
  };

  const onResize = () => {
    size();
    if (reduced && !lost) draw(STILL_T, true);
  };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    ptr.tx = (e.clientX / window.innerWidth - 0.5) * 0.6;
    ptr.ty = (e.clientY / window.innerHeight - 0.5) * 0.36;
    ptr.at = now();
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
    cancelAnimationFrame(raf);
    raf = 0;
    setGl('off');
  };

  size();
  const unsub = onTunnel(wake);
  window.addEventListener('resize', onResize);
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', wake);
  cv.addEventListener('webglcontextlost', onLost);
  if (reduced) draw(STILL_T, true);
  wake();

  return () => {
    cancelAnimationFrame(raf);
    unsub();
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', wake);
    cv.removeEventListener('webglcontextlost', onLost);
    gl.deleteTexture(tex);
    gl.deleteFramebuffer(fb);
    gl.deleteBuffer(buf);
    gl.deleteProgram(p1);
    gl.deleteProgram(p2);
  };
}
