// UI sounds (Web Audio). Off by default.
// To use your own sounds: put audio files in public/sounds/ named tick, pop, swish and on
// (.mp3, .ogg or .wav; any you leave out keep the built-in synthesized sound). See
// public/sounds/README.md. Files are only fetched after the visitor turns sound on.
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
  if (on) loadFiles().then(() => play('on'));
}

type Kind = 'tick' | 'pop' | 'swish' | 'on';
const KINDS: Kind[] = ['tick', 'pop', 'swish', 'on'];
const EXTS = ['mp3', 'ogg', 'wav'];
const VOLUME: Record<Kind, number> = { tick: 0.35, pop: 0.5, swish: 0.4, on: 0.5 };
const buffers: Partial<Record<Kind, AudioBuffer>> = {};
let loading: Promise<void> | null = null;

function loadFiles() {
  if (loading || !ctx) return loading ?? Promise.resolve();
  const c = ctx;
  const base = import.meta.env.BASE_URL;
  loading = Promise.all(KINDS.map(async (k) => {
    for (const ext of EXTS) {
      try {
        const r = await fetch(`${base}sounds/${k}.${ext}`);
        if (!r.ok || !(r.headers.get('content-type') ?? '').startsWith('audio')) continue;
        buffers[k] = await c.decodeAudioData(await r.arrayBuffer());
        return;
      } catch { /* missing or unreadable file: keep the synthesized sound */ }
    }
  })).then(() => undefined);
  return loading;
}

export function useSound() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => enabled,
  );
}

export function play(kind: Kind) {
  if (!enabled || !ctx) return;
  const t = ctx.currentTime;
  const file = buffers[kind];
  if (file) {
    const src = ctx.createBufferSource();
    const vol = ctx.createGain();
    vol.gain.value = VOLUME[kind];
    src.buffer = file;
    src.connect(vol).connect(ctx.destination);
    src.start(t);
    return;
  }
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
