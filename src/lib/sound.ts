// Tiny synthesized UI sounds (Web Audio). Off by default; nothing is downloaded.
import { useSyncExternalStore } from 'react';

let enabled = false;
let ctx: AudioContext | null = null;
const listeners = new Set<() => void>();

export function setSound(on: boolean) {
  enabled = on;
  if (on && !ctx) {
    try { ctx = new AudioContext(); } catch { ctx = null; }
  }
  listeners.forEach((l) => l());
  if (on) play('on');
}

export function useSound() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => enabled,
  );
}

type Kind = 'tick' | 'pop' | 'swish' | 'on';

export function play(kind: Kind) {
  if (!enabled || !ctx) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.connect(g).connect(ctx.destination);
  const cfg = {
    tick: { f: 1400, f2: 900, d: 0.05, v: 0.05, type: 'sine' },
    pop: { f: 520, f2: 880, d: 0.12, v: 0.08, type: 'triangle' },
    swish: { f: 260, f2: 120, d: 0.25, v: 0.04, type: 'sine' },
    on: { f: 660, f2: 990, d: 0.15, v: 0.07, type: 'triangle' },
  }[kind];
  o.type = cfg.type as OscillatorType;
  o.frequency.setValueAtTime(cfg.f, t);
  o.frequency.exponentialRampToValueAtTime(cfg.f2, t + cfg.d);
  g.gain.setValueAtTime(cfg.v, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + cfg.d);
  o.start(t);
  o.stop(t + cfg.d + 0.02);
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
