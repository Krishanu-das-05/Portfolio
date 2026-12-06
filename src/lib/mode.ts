'use client';

import { useSyncExternalStore } from 'react';
import { setTunnel } from '@/gl/bus';
import { DEFAULT_MODE, MODE_KEY, MODES, type Mode } from './modes';

const subs = new Set<() => void>();

export function getMode(): Mode {
  const cl = document.documentElement.classList;
  return MODES.find((m) => cl.contains(m)) ?? DEFAULT_MODE;
}

export function setMode(m: Mode) {
  const cl = document.documentElement.classList;
  cl.remove(...MODES);
  cl.add(m);
  try {
    localStorage.setItem(MODE_KEY, m);
  } catch {}
  setTunnel({ mode: MODES.indexOf(m) });
  subs.forEach((f) => f());
}

function subscribe(cb: () => void) {
  subs.add(cb);
  return () => void subs.delete(cb);
}

export function useMode() {
  return useSyncExternalStore(subscribe, getMode, () => DEFAULT_MODE);
}
