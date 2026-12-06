/**
 * Shared, render-loop-friendly state for the tunnel. Components write here
 * (mode switch, scroll, pads, desk) and the GL loop reads it every frame, so
 * nothing re-renders React to move the shader.
 */
export const BEAT = 0.5;
export const BAR = 2;

export type TunnelState = {
  mode: number;
  hue: number;
  /** Seconds (performance clock) of the last explicit pulse, beat-quantised. */
  pulseAt: number;
  /** 0..1 page progress after the hero. */
  scroll: number;
  /** True while the tunnel is (or is about to be) on screen. */
  visible: boolean;
};

export const tunnel: TunnelState = { mode: 1, hue: 0.62, pulseAt: -1e9, scroll: 0, visible: false };

const subs = new Set<() => void>();

export function setTunnel(patch: Partial<TunnelState>) {
  Object.assign(tunnel, patch);
  subs.forEach((f) => f());
}

export function onTunnel(f: () => void) {
  subs.add(f);
  return () => void subs.delete(f);
}

export const now = () => performance.now() / 1000;

/** Fire a pulse that lands on the next beat of the 120 BPM grid. */
export function pulse(hue?: number) {
  const t = now();
  setTunnel({ pulseAt: Math.ceil(t / BEAT) * BEAT, ...(hue === undefined ? {} : { hue }) });
}
