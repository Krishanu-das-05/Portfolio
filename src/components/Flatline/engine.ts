import { clamp } from '@/lib/motion';

/**
 * Drawing ported from krishanu-concept-reel.html (drawFlat); input model from
 * design/reference-source/site.src.html; per-mode palette from design/prototypes/Flatline.dc.html.
 */
const FC = 170;
const FR = 70;
const MAX_DPR = 1.5;
/** The history advances one row every 33 ms. */
const ROW_MS = 33;
/** Pointer still for this long forms the word. */
const STILL_MS = 1100;
/** Scripted cursor at load, so the landscape moves before anyone touches it. */
const AUTO_S = 2.6;
/** Touch devices without tilt replay the scripted cursor on this period. */
const IDLE_PERIOD_S = 8;

const BG: Record<Mode, string> = { led: '#050505', acid: '#0A0210', ink: '#F2F1ED' };
type Mode = 'led' | 'acid' | 'ink';

export type FlatlineCtl = {
  setDive(v: number): void;
  setActive(v: boolean): void;
  destroy(): void;
};

type Opts = { reduced: boolean; family: string; word: string; onForm?: (formed: boolean) => void };

export function startFlatline(cv: HTMLCanvasElement, { reduced, family, word, onForm }: Opts): FlatlineCtl {
  const g = cv.getContext('2d', { alpha: false });
  if (!g) return { setDive() {}, setActive() {}, destroy() {} };

  const html = document.documentElement;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const mask = new Float32Array(FC * FR);
  const hist = Array.from({ length: FR }, () => ({ x: 0.5, e: 0 }));
  const styles = new Map<string, string>();
  const t0 = performance.now();
  const fs = { px: 0.5, lx: 0.5, e: 0, form: reduced ? 1 : 0, lastMove: t0, auto: true, acc: 0, tilt: false };

  let W = 0;
  let H = 0;
  let dive = 0;
  let active = true;
  let raf = 0;
  let last = t0;
  let formed = false;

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

  /** Cached fill styles, quantised so ~12k dots a frame don't allocate ~12k strings. */
  const style = (mode: Mode, x: number, h: number, lit: number, lt: number, fade: number) => {
    const a = Math.round(clamp(fade) * 40);
    let key: string;
    let make: () => string;
    if (mode === 'acid') {
      const hue = Math.round((((x * 220 + h * 160 + lt * 30) % 360) + 360) % 360 / 3) * 3;
      const l = Math.round(50 + h * 22 + lit * 30);
      key = `a${hue}|${l}|${a}`;
      make = () => `hsla(${hue},100%,${l}%,${a / 40})`;
    } else if (mode === 'led') {
      const q = Math.round(clamp(h) * 20) / 20;
      const w = Math.round(lit * 10) / 10;
      key = `l${q}|${w}|${a}`;
      make = () => `rgba(255,${Math.round(197 - q * 150 + w * 58)},${Math.round(61 + q * 75 + w * 150)},${a / 40})`;
    } else {
      key = `i${a}`;
      make = () => `rgba(10,10,10,${a / 40})`;
    }
    let s = styles.get(key);
    if (!s) styles.set(key, (s = make()));
    return s;
  };

  const draw = (lt: number) => {
    const mode: Mode = html.classList.contains('ink') ? 'ink' : html.classList.contains('led') ? 'led' : 'acid';
    g.fillStyle = BG[mode];
    g.fillRect(0, 0, W, H);
    const form = fs.form;
    const f = W * 2 * (1 + dive * 1.8);
    const horizon = H * (0.33 - form * 0.25 - dive * 0.1);
    const camY = 0.58 + form * 0.62;
    let prev = '';
    for (let r = FR - 1; r >= 0; r--) {
      const z = 1.2 + r * 0.065;
      const { x: hx, e: he } = hist[r]!;
      const depth = 1 - r / FR;
      const sz = Math.max(0.8, 4.2 * (1.6 / (z + 0.4)));
      const k = (f / (z + 1.6)) * 0.5;
      const row = (FR - 1 - r) * FC;
      for (let c = 0; c < FC; c++) {
        const x = (c / (FC - 1) - 0.5) * 3.2;
        const sx = W / 2 + x * k;
        if (sx < -6 || sx > W + 6) continue;
        const wave = Math.sin(c * 0.17 + lt * 2.4 + r * 0.33) * 0.05 * (0.3 + he) + Math.exp(-Math.pow((c / FC - hx) * 9, 2)) * he * 0.55;
        const m = mask[row + c]!;
        const hgt = wave * (1 - form * 0.85) + m * 0.14 * form + Math.sin(lt * 3 + c * 0.3) * 0.01 * m * form;
        const sy = horizon + (camY - hgt) * k;
        if (sy > H + 6) continue;
        const hh = Math.min(1, hgt * 2.2);
        const lit = m * form;
        const s = style(mode, c / FC, hh, lit, lt, (0.2 + 0.8 * depth) * (1 - form * 0.75 + lit * 0.75));
        if (s !== prev) {
          g.fillStyle = s;
          prev = s;
        }
        g.fillRect(sx, sy, sz, sz);
      }
    }
  };

  const step = (ms: number) => {
    const u = (ms - t0) / 1000;
    const scripted = fs.auto && (u < AUTO_S || (coarse && !fs.tilt && u % IDLE_PERIOD_S < AUTO_S));
    if (scripted) {
      const v = u % IDLE_PERIOD_S;
      fs.px = 0.5 + 0.3 * Math.sin(v * 2.2) + 0.12 * Math.sin(v * 5.1);
      fs.lastMove = ms;
    }
    const speed = Math.abs(fs.px - fs.lx) * 60;
    fs.lx = fs.px;
    fs.e += (clamp(speed * 3.2) - fs.e) * 0.2;
    fs.acc += ms - last;
    last = ms;
    while (fs.acc > ROW_MS) {
      hist.pop();
      hist.unshift({ x: fs.px, e: fs.e });
      fs.acc -= ROW_MS;
    }
    if (fs.acc > ROW_MS * 10) fs.acc = 0;
    const still = ms - fs.lastMove > STILL_MS;
    fs.form += ((still ? 1 : 0) - fs.form) * (still ? 0.035 : 0.2);
    const nowFormed = fs.form > 0.5;
    if (nowFormed !== formed) onForm?.((formed = nowFormed));
  };

  const frame = (ms: number) => {
    raf = 0;
    if (!active || document.hidden) return;
    step(ms);
    draw((ms - t0) / 1000);
    raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (reduced) return draw(4);
    if (!raf && active && !document.hidden) {
      last = performance.now();
      fs.acc = 0;
      raf = requestAnimationFrame(frame);
    }
  };

  const poke = (x: number, auto = false) => {
    fs.px = x;
    fs.auto = auto;
    fs.lastMove = performance.now();
  };
  const onPointer = (e: PointerEvent) => poke(e.clientX / window.innerWidth);
  const onTilt = (e: DeviceOrientationEvent) => {
    if (e.gamma == null) return;
    const x = 0.5 + clamp(e.gamma / 45, -1, 1) * 0.5;
    // Ignore sensor jitter so holding the phone still still forms the word.
    if (Math.abs(x - fs.px) < 0.004) return;
    fs.tilt = true;
    poke(x);
  };
  const onTouchEnd = (e: TouchEvent) => {
    const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
    if (!(e.target instanceof Element) || !e.target.closest('#top') || !DOE?.requestPermission) return;
    document.removeEventListener('touchend', onTouchEnd);
    DOE.requestPermission().catch(() => {});
  };
  const onResize = () => {
    size();
    if (reduced) draw(4);
  };
  const mo = new MutationObserver(() => reduced && draw(4));

  size();
  if (reduced) onForm?.((formed = true));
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
  document.fonts
    .load(`900 44px ${family}`)
    .catch(() => {})
    .finally(() => {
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
