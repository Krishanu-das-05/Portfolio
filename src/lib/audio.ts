'use client';

import { useSyncExternalStore } from 'react';

/**
 * Live Web Audio synth, ported from design/reference-source/site.src.html (no samples, no
 * library). The context is created on the first user gesture, as autoplay rules require.
 * Sound switches itself on at the first interaction unless the visitor set it by hand.
 */
type AU = { ac: AudioContext | null; out: GainNode | null; on: boolean; manual: boolean; nb: AudioBuffer | null; chord: OscillatorNode[] };
/** One AudioContext, one shared noise buffer, one chord sounding at a time. */
const au: AU = { ac: null, out: null, on: false, manual: false, nb: null, chord: [] };
const VOLUME = 0.35;
const subs = new Set<() => void>();

export type Voice = 'kick' | 'clap' | 'hat' | 'open' | 'sub' | 'stab' | 'vox' | 'riser' | 'chord';

function ctx() {
  if (!au.ac) {
    const A = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!A) return null;
    au.ac = new A();
    au.out = au.ac.createGain();
    au.out.gain.value = au.on ? VOLUME : 0;
    au.out.connect(au.ac.destination);
  }
  if (au.ac.state === 'suspended') void au.ac.resume();
  return au.ac;
}

function noise(a: AudioContext) {
  if (!au.nb) {
    au.nb = a.createBuffer(1, a.sampleRate * 2, a.sampleRate);
    const d = au.nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = a.createBufferSource();
  s.buffer = au.nb;
  return s;
}

export function play(kind: Voice | string, notes?: number[]) {
  if (!au.on) return;
  const a = ctx();
  if (!a || !au.out) return;
  const t = a.currentTime;
  const gn = a.createGain();
  gn.connect(au.out);
  if (kind === 'kick') {
    const o = a.createOscillator();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 0.25);
    gn.gain.setValueAtTime(1, t);
    gn.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    o.connect(gn);
    o.start(t);
    o.stop(t + 0.5);
  } else if (kind === 'clap' || kind === 'hat' || kind === 'open') {
    const n = noise(a);
    const f = a.createBiquadFilter();
    f.type = kind === 'clap' ? 'bandpass' : 'highpass';
    f.frequency.value = kind === 'clap' ? 1500 : 7000;
    const len = kind === 'open' ? 0.35 : kind === 'clap' ? 0.2 : 0.06;
    gn.gain.setValueAtTime(kind === 'clap' ? 0.8 : 0.4, t);
    gn.gain.exponentialRampToValueAtTime(0.001, t + len);
    n.connect(f);
    f.connect(gn);
    n.start(t);
    n.stop(t + len + 0.05);
  } else if (kind === 'sub') {
    const o = a.createOscillator();
    o.frequency.value = 55;
    gn.gain.setValueAtTime(0.0001, t);
    gn.gain.exponentialRampToValueAtTime(0.9, t + 0.03);
    gn.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    o.connect(gn);
    o.start(t);
    o.stop(t + 1.3);
  } else if (kind === 'riser') {
    const n = noise(a);
    const f = a.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 6;
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(8000, t + 1.8);
    gn.gain.setValueAtTime(0.05, t);
    gn.gain.linearRampToValueAtTime(0.6, t + 1.8);
    gn.gain.linearRampToValueAtTime(0, t + 1.9);
    n.connect(f);
    f.connect(gn);
    n.start(t);
    n.stop(t + 2);
  } else if (kind === 'vox') {
    const o = a.createOscillator();
    const f1 = a.createBiquadFilter();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(220, t);
    o.frequency.linearRampToValueAtTime(330, t + 0.3);
    f1.type = 'bandpass';
    f1.Q.value = 8;
    f1.frequency.setValueAtTime(700, t);
    f1.frequency.linearRampToValueAtTime(1200, t + 0.3);
    gn.gain.setValueAtTime(0.0001, t);
    gn.gain.exponentialRampToValueAtTime(0.5, t + 0.02);
    gn.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    o.connect(f1);
    f1.connect(gn);
    o.start(t);
    o.stop(t + 0.5);
  } else if (kind === 'stab') {
    play('chord', [196, 247, 294, 370]);
  } else if (kind === 'chord') {
    au.chord.forEach((o) => {
      try {
        o.stop(t + 0.03);
      } catch {}
    });
    au.chord = [];
    const f = a.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(3200, t);
    f.frequency.exponentialRampToValueAtTime(500, t + 1.4);
    f.connect(gn);
    gn.gain.setValueAtTime(0.0001, t);
    gn.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
    gn.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
    (notes ?? []).forEach((hz, i) =>
      [-6, 6].forEach((det) => {
        const o = a.createOscillator();
        o.type = i === 0 ? 'triangle' : 'sawtooth';
        o.frequency.value = hz;
        o.detune.value = det;
        const og = a.createGain();
        og.gain.value = 0.18;
        o.connect(og);
        og.connect(f);
        o.start(t);
        o.stop(t + 1.9);
        au.chord.push(o);
      }),
    );
  }
}

export function setSound(on: boolean, manual = false) {
  au.on = on;
  if (manual) au.manual = true;
  ctx();
  if (au.out) au.out.gain.value = on ? VOLUME : 0;
  subs.forEach((f) => f());
}

/** First interaction turns sound on, unless the visitor has used the toggle. */
export function wake() {
  if (!au.on && !au.manual) setSound(true);
}

export const soundOn = () => au.on;

export function useSound() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => void subs.delete(cb);
    },
    soundOn,
    () => false,
  );
}
