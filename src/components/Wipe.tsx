import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/sound';

const SHAPES = [
  { x: '-34vw', y: '-24vh', rot: 20, el: <svg width="70" height="70" viewBox="0 0 70 70"><path d="M35 4 66 64H4z" fill="#f2c230" /></svg> },
  { x: '30vw', y: '-28vh', rot: 0, el: <svg width="46" height="46"><circle cx="23" cy="23" r="23" fill="#fff" /></svg> },
  { x: '34vw', y: '22vh', rot: 14, el: <svg width="56" height="56"><rect width="56" height="56" rx="8" fill="#0a2c1e" /></svg> },
  { x: '-30vw', y: '26vh', rot: -12, el: <svg width="60" height="60" viewBox="0 0 60 60"><path d="M30 2 37 23H58L41 36 47 57 30 44 13 57 19 36 2 23H23z" fill="#f2c230" /></svg> },
];

/** A green circle grows from the centre to fill the screen as you scroll, with floating shapes. */
export default function Wipe() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const st = ScrollTrigger.create({
      trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true,
      onUpdate: (s) => {
        const p = s.progress;
        el.style.setProperty('--s', String(0.15 + Math.min(1, p / 0.6) * 5));
        el.style.setProperty('--o', String(Math.max(0, Math.min(1, (p - 0.25) * 4))));
        el.style.setProperty('--t', String(Math.max(0, Math.min(1, (p - 0.5) * 3.5))));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section className="wipe" ref={root} aria-labelledby="wipe-title">
      <div className="wipe__pin">
        <div className="wipe__circle" aria-hidden="true" />
        {SHAPES.map((s, i) => (
          <span key={i} className="wipe__shape" aria-hidden="true" style={{ ['--x' as string]: s.x, ['--y' as string]: s.y, ['--rot' as string]: `${s.rot}deg` }}>{s.el}</span>
        ))}
        <div className="wipe__text">
          <h2 id="wipe-title" className="h2">Taleem for <em className="serif">every child.</em></h2>
          <p>Since 1995, TCF has built schools where children from the poorest neighbourhoods learn side by side, girls and boys alike.</p>
        </div>
      </div>
    </section>
  );
}
