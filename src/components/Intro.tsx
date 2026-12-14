import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../lib/sound';

// Dark green screen, one word fades in, a thin line fills, then the page is revealed (~1.5 s).
export default function Intro() {
  const [done, setDone] = useState(() => prefersReducedMotion());
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (done) return;
    document.body.classList.add('intro-on');
    const leave = window.setTimeout(() => setLeaving(true), 1100);
    const end = window.setTimeout(() => setDone(true), 1650);
    const skip = () => setDone(true);
    window.addEventListener('keydown', skip, { once: true });
    return () => { window.clearTimeout(leave); window.clearTimeout(end); window.removeEventListener('keydown', skip); };
  }, [done]);

  useEffect(() => { if (done) document.body.classList.remove('intro-on'); }, [done]);

  if (done) return null;
  return (
    <div className={`intro ${leaving ? 'is-leaving' : ''}`} aria-hidden="true" onClick={() => setDone(true)}>
      <span className="intro__word">Taleem</span>
      <span className="intro__line"><i /></span>
    </div>
  );
}
