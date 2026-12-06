'use client';

import { useSyncExternalStore } from 'react';
import { drumPads, releases } from '@/content/releases';
import { pulse } from '@/gl/bus';
import { play, wake } from './audio';

/**
 * Pad state shared by the controller, the keyboard map and the now-playing pill.
 * Pads 0–7 are releases (chord, hue, notes); 8–15 are drums and FX.
 */
type PadState = { sel: number; lit: number; hits: number };
let state: PadState = { sel: 0, lit: -1, hits: 0 };
const subs = new Set<() => void>();
let unlit: ReturnType<typeof setTimeout> | undefined;
const LIT_MS = 220;

const set = (patch: Partial<PadState>) => {
  state = { ...state, ...patch };
  subs.forEach((f) => f());
};

export function hitPad(i: number) {
  wake();
  const r = releases[i];
  if (r) {
    play('chord', r.chord);
    pulse(r.hue);
    set({ sel: i, lit: i, hits: state.hits + 1 });
  } else {
    const d = drumPads[i - releases.length];
    if (!d) return;
    play(d.kind);
    pulse();
    set({ lit: i, hits: state.hits + 1 });
  }
  clearTimeout(unlit);
  unlit = setTimeout(() => set({ lit: -1 }), LIT_MS);
}

const snapshot = () => state;
const initial: PadState = { sel: 0, lit: -1, hits: 0 };

export function usePads() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => void subs.delete(cb);
    },
    snapshot,
    () => initial,
  );
}
