import VS from '@/gl/fullscreen.vert';
import POST from '@/gl/tunnel.post.frag';
import SCENE from '@/gl/tunnel.scene.frag';
import { MOTION } from './motion';

export type TunnelInput = { mode: number; hue: number; moving: boolean };

/**
 * The reel's two-pass tunnel, driven calmly: half resolution, capped frame rate, slowed time,
 * no pulses, fixed segment count (S = 0, so a view change never jumps the geometry), pointer
 * steering damped. Pauses while the tab is hidden; draws one still frame when motion is off.
 */
export function startTunnel(cv: HTMLCanvasElement, read: () => TunnelInput) {
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return null;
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
  if (!p1 || !p2) return null;
  const u = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
  const U1 = { G: u(p1, 'G'), T: u(p1, 'T'), S: u(p1, 'S'), K: u(p1, 'K'), HUE: u(p1, 'HUE'), M: u(p1, 'M') };
  const U2 = { X: u(p2, 'X'), G: u(p2, 'G'), CS: u(p2, 'CS'), MODE: u(p2, 'MODE'), T: u(p2, 'T') };
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture();
  const fb = gl.createFramebuffer();

  let gw = 0;
  let gh = 0;
  let raf = 0;
  let last = 0;
  let T = MOTION.stillT;
  let hue = read().hue;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  let frames = 0;
  let fpsT0 = performance.now();
  let fps = 0;

  const size = () => {
    const w = Math.max(1, Math.ceil(window.innerWidth * MOTION.scale));
    const h = Math.max(1, Math.ceil(window.innerHeight * MOTION.scale));
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
  };

  const draw = () => {
    const { mode } = read();
    const w = cv.width;
    const h = cv.height;
    const cs = MOTION.cells[mode as 0 | 1 | 2] ?? 4;
    const nw = Math.ceil(w / cs);
    const nh = Math.ceil(h / cs);
    if (nw !== gw || nh !== gh) {
      gw = nw;
      gh = nh;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gw, gh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.viewport(0, 0, gw, gh);
    gl.useProgram(p1);
    gl.uniform2f(U1.G, gw, gh);
    gl.uniform1f(U1.T, T);
    gl.uniform1f(U1.S, 0);
    gl.uniform1f(U1.K, MOTION.calmK);
    gl.uniform1f(U1.HUE, hue);
    gl.uniform2f(U1.M, ptr.x, ptr.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(p2);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(U2.X, 0);
    gl.uniform2f(U2.G, gw, gh);
    gl.uniform1f(U2.CS, cs);
    gl.uniform1f(U2.MODE, mode);
    gl.uniform1f(U2.T, T);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = now - last;
    if (dt < 1000 / MOTION.fps - 1) return;
    last = now;
    T += Math.min(dt, 100) / 1000 * MOTION.speed;
    hue += (read().hue - hue) * MOTION.hueEase;
    ptr.x += (ptr.tx - ptr.x) * 0.06;
    ptr.y += (ptr.ty - ptr.y) * 0.06;
    draw();
    frames++;
    if (now - fpsT0 >= 1000) {
      fps = (frames * 1000) / (now - fpsT0);
      frames = 0;
      fpsT0 = now;
    }
  };

  const sync = () => {
    const run = read().moving && !document.hidden;
    if (run && !raf) {
      last = performance.now();
      fpsT0 = last;
      frames = 0;
      raf = requestAnimationFrame(frame);
    } else if (!run && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (!read().moving) {
      hue = read().hue;
      draw();
    }
  };

  const onPointer = (e: PointerEvent) => {
    ptr.tx = (e.clientX / window.innerWidth - 0.5) * MOTION.steer;
    ptr.ty = (e.clientY / window.innerHeight - 0.5) * MOTION.steer;
  };
  const onResize = () => {
    size();
    if (!raf) draw();
  };

  size();
  draw();
  window.addEventListener('resize', onResize);
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', sync);
  sync();

  return {
    /** Re-read mode/hue/motion (call after any of them change). */
    sync,
    fps: () => fps,
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', sync);
    },
  };
}
