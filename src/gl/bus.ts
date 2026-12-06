/**
 * Shared, render-loop-friendly state for the tunnel. Components write here
 * (mode switch, scroll, desk, tracks, pads) and the GL loop reads it every frame,
 * so nothing re-renders React to move the shader.
 */
export const BEAT = 0.5;
/** Seconds after the last hit before the hue drifts with scroll again. */
export const HUE_IDLE = 6;
export const HUE_BASE = 0.62;

export type TunnelState = {
  mode: number;
  /** Target hue; the loop eases the shader's HUE toward it. */
  hueT: number;
  /** Seconds (performance clock) of the last pulse. */
  hit: number;
  /** 0..1 page progress. */
  scroll: number;
  /** True while the tunnel is (or is about to be) on screen. */
  visible: boolean;
};

export const tunnel: TunnelState = { mode: 1, hueT: HUE_BASE, hit: -1e9, scroll: 0, visible: false };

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

/** Fire a pulse now; optionally retarget the hue (rule solo, pad hit). */
export function pulse(hue?: number) {
  setTunnel({ hit: now(), ...(hue === undefined ? {} : { hueT: hue }) });
}
