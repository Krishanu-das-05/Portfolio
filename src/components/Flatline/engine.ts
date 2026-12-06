import { clamp, smoothstep } from '@/lib/motion';

/** Ported from krishanu-concept-reel.html (drawFlat): 170 x 70 dots, drawn back to front. */
const FC = 170;
const FR = 70;
/** Frames of stillness before the name starts to form (~1.3 s at 60 fps after the energy decays). */
const STILL_FRAMES = 40;
const MAX_DPR = 1.5;
/** Without a pointer or tilt, phones follow the reel's scripted cursor on a loop. */
const IDLE_PERIOD = 8;
const IDLE_AFTER_S = 2;

const BG: Record<string, string> = { led: '#050505', acid: '#0A0210', ink: '#F2F1ED' };

const curX = (u: number) => 0.5 + 0.3 * Math.sin(u * 1.6) + 0.12 * Math.sin(u * 4.3);
const curE = (u: number) =>
  u < 0 ? 0 : u < 3.3 ? Math.min(1, 0.45 + 0.45 * Math.abs(Math.sin(u * 2.8))) : Math.max(0, 0.9 - (u - 3.3) * 1.4);

export type FlatlineCtl = {
  setDive(v: number): void;
  setActive(v: boolean): void;
  destroy(): void;
};

type Opts = { reduced: boolean; family: string; word: string };

export function startFlatline(cv: HTMLCanvasElement, { reduced, family, word }: Opts): FlatlineCtl {
  const g = cv.getContext('2d', { alpha: false });
  if (!g) return { setDive() {}, setActive() {}, destroy() {} };

  const html = document.documentElement;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const mask = new Float32Array(FC * FR);
  const hx = new Float32Array(FR).fill(0.5);
  const he = new Float32Array(FR);
  const styles = new Map<number, string>();

  let W = 0;
  let H = 0;
  let dive = 0;
  let active = true;
  let raf = 0;
  let last = 0;
  let t0 = performance.now();
  let px = 0.5;
  let lastPx = 0.5;
  let curHx = 0.5;
  let energy = 0;
  let still = STILL_FRAMES + 1;
  let formRaw = reduced ? 1 : 0;
  let lastInput = -1e9;
  let tilt = false;

  const buildMask = () => {
    const o = document.createElement('canvas');
    o.width = FC;
    o.height = FR;
    const c = o.getContext('2d', { willReadFrequently: true });
    if (!c) return;
    c.fillStyle = '#000';
    c.fillRect(0, 0, FC, FR);
    c.fillStyle = '#fff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `900 ${Math.floor(FR * 0.64)}px ${family}`;
    c.fillText(word, FC / 2, FR * 0.54, FC * 0.92);
    const d = c.getImageData(0, 0, FC, FR).data;
    for (let i = 0; i < FC * FR; i++) mask[i] = (d[i * 4] ?? 0) / 255;
  };

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = Math.max(1, Math.round(W * dpr));
    cv.height = Math.max(1, Math.round(H * dpr));
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const style = (hue: number, light: number, alpha: number) => {
    const hq = Math.round((((hue % 360) + 360) % 360) / 2);
    const l = Math.round(clamp(light, 0, 100));
    const aq = Math.round(clamp(alpha) * 50);
    const key = (hq * 101 + l) * 51 + aq;
    let s = styles.get(key);
    if (!s) {
      s = `hsla(${hq * 2},100%,${l}%,${aq / 50})`;
      styles.set(key, s);
    }
    return s;
  };

  const draw = (lt: number) => {
    const ink = html.classList.contains('ink');
    const mode = ink ? 'ink' : html.classList.contains('led') ? 'led' : 'acid';
    g.fillStyle = BG[mode]!;
    g.fillRect(0, 0, W, H);
    const form = smoothstep(0, 1, formRaw);
    const f = W * 2 * (1 + dive * 1.8);
    const horizon = H * (0.33 - form * 0.25 - dive * 0.1);
    const camY = 0.58 + form * 0.62;
    let prev = '';
    for (let r = FR - 1; r >= 0; r--) {
      const z = 1.2 + r * 0.065;
      const rx = hx[r]!;
      const re = he[r]!;
      const depth = 1 - r / FR;
      const sz = Math.max(0.8, 4.2 * (1.6 / (z + 0.4)));
      const k = (f / (z + 1.6)) * 0.5;
      const row = (FR - 1 - r) * FC;
      for (let c = 0; c < FC; c++) {
        const x = (c / (FC - 1) - 0.5) * 3.2;
        const sx = W / 2 + x * k;
        if (sx < -6 || sx > W + 6) continue;
        const wave =
          Math.sin(c * 0.17 + lt * 2.4 + r * 0.33) * 0.05 * (0.3 + re) + Math.exp(-Math.pow((c / FC - rx) * 9, 2)) * re * 0.55;
        const m = mask[row + c]!;
        const hgt = wave * (1 - form * 0.85) + m * 0.14 * form + Math.sin(lt * 3 + c * 0.3) * 0.01 * m * form;
        const sy = horizon + (camY - hgt) * k;
        if (sy > H + 6) continue;
        const hh = Math.min(1, hgt * 2.2);
        const lit = m * form;
        const light = ink ? 42 - hh * 14 - lit * 38 : 50 + hh * 22 + lit * 30;
        const s = style(c / FC * 220 + hh * 160 + lt * 30, light, (0.2 + 0.8 * depth) * (1 - form * 0.75 + lit * 0.75));
        if (s !== prev) {
          g.fillStyle = s;
          prev = s;
        }
        g.fillRect(sx, sy, sz, sz);
      }
    }
  };

  const step = (dt: number, t: number) => {
    const k = Math.min(3, dt * 60);
    let x: number;
    let e: number;
    let moving: boolean;
    if (coarse && !tilt && t - lastInput > IDLE_AFTER_S) {
      const u = t % IDLE_PERIOD;
      x = curX(u);
      e = curE(u);
      moving = u < 3.3;
    } else {
      const d = Math.abs(px - lastPx);
      lastPx = px;
      moving = d > (tilt ? 0.004 : 0.0008);
      curHx += (px - curHx) * Math.min(1, 0.25 * k);
      energy = moving ? energy + (clamp(0.45 + d * 30, 0.45, 0.9) - energy) * Math.min(1, 0.3 * k) : Math.max(0, energy - (1.4 / 60) * k);
      x = curHx;
      e = energy;
    }
    still = moving ? 0 : still + k;
    formRaw = clamp(formRaw + (still > STILL_FRAMES ? 1 / 90 : -1 / 24) * k);
    hx.copyWithin(1, 0);
    he.copyWithin(1, 0);
    hx[0] = x;
    he[0] = e;
  };

  const frame = (ms: number) => {
    raf = 0;
    if (!active || document.hidden) return;
    const dt = Math.min(0.1, (ms - last) / 1000);
    last = ms;
    const t = (ms - t0) / 1000;
    step(dt, t);
    draw(t);
    raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (reduced) return draw(0);
    if (!raf && active && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  const onPointer = (e: PointerEvent) => {
    px = e.clientX / window.innerWidth;
    lastInput = (performance.now() - t0) / 1000;
  };
  const onTilt = (e: DeviceOrientationEvent) => {
    if (e.gamma == null) return;
    tilt = true;
    px = 0.5 + clamp(e.gamma / 45, -1, 1) * 0.5;
    lastInput = (performance.now() - t0) / 1000;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
    if (!(e.target instanceof Element) || !e.target.closest('#top') || !DOE?.requestPermission) return;
    document.removeEventListener('touchend', onTouchEnd);
    DOE.requestPermission().catch(() => {});
  };
  const onResize = () => {
    size();
    if (reduced) draw(0);
  };
  const mo = new MutationObserver(() => reduced && draw(0));

  size();
  t0 = performance.now();
  if (reduced) draw(0);
  else {
    window.addEventListener('pointermove', onPointer, { passive: true });
    if (coarse) {
      window.addEventListener('deviceorientation', onTilt, { passive: true });
      document.addEventListener('touchend', onTouchEnd, { passive: true });
    }
  }
  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', wake);
  mo.observe(html, { attributes: true, attributeFilter: ['class'] });
  document.fonts.load(`900 44px ${family}`).catch(() => {}).finally(() => {
    buildMask();
    wake();
  });

  return {
    setDive(v) {
      dive = v;
    },
    setActive(v) {
      if (v === active) return;
      active = v;
      if (v) wake();
    },
    destroy() {
      cancelAnimationFrame(raf);
      active = false;
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onTilt);
      document.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', wake);
      mo.disconnect();
    },
  };
}
