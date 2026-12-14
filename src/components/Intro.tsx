import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../lib/sound';

// "Education" flashing in languages spoken across TCF's provinces, then the page appears.
const WORDS = [
  { t: 'تعلیم', lang: 'ur', dir: 'rtl' },
  { t: 'Education', lang: 'en', dir: 'ltr' },
  { t: 'تعليم', lang: 'sd', dir: 'rtl' },
  { t: 'Taleem', lang: 'en', dir: 'ltr' },
  { t: 'زده کړه', lang: 'ps', dir: 'rtl' },
  { t: 'Ilm', lang: 'en', dir: 'ltr' },
];

export default function Intro() {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(() => prefersReducedMotion());
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (done) return;
    document.body.classList.add('intro-on');
    const step = window.setInterval(() => setI((n) => n + 1), 260);
    const leave = window.setTimeout(() => { window.clearInterval(step); setLeaving(true); }, 260 * WORDS.length);
    const end = window.setTimeout(() => setDone(true), 260 * WORDS.length + 700);
    const skip = () => setDone(true);
    window.addEventListener('keydown', skip, { once: true });
    return () => { window.clearInterval(step); window.clearTimeout(leave); window.clearTimeout(end); window.removeEventListener('keydown', skip); };
  }, [done]);

  useEffect(() => { if (done) document.body.classList.remove('intro-on'); }, [done]);

  if (done) return null;
  const w = WORDS[Math.min(i, WORDS.length - 1)];
  return (
    <div className={`intro ${leaving ? 'is-leaving' : ''}`} aria-hidden="true" onClick={() => setDone(true)}>
      <span key={i} className="intro__word" lang={w.lang} dir={w.dir}>{w.t}</span>
      <span className="intro__bars"><i /><i /><i /></span>
      <span className="intro__skip mono">Tap to skip</span>
    </div>
  );
}
