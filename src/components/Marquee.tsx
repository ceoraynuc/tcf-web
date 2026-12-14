import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FIVE_CS, ALIPH } from '../data/site';
import { prefersReducedMotion } from '../lib/sound';

const CHIPS = [
  ...FIVE_CS.map((c) => c.name),
  ...ALIPH.map((a) => a.name),
  'Girls & boys, 50/50', 'All-female faculty', 'Since 1995',
];

/** Two marquees run in opposite directions, then burst into scattered chips on scroll. */
export default function Marquee() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.to('.mq__track--a', { xPercent: -50, ease: 'none', duration: 30, repeat: -1 });
      gsap.fromTo('.mq__track--b', { xPercent: -50 }, { xPercent: 0, ease: 'none', duration: 30, repeat: -1 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 40%', scrub: true } });
      tl.to('.mq__lines', { opacity: 0, filter: 'blur(8px)', scale: 0.96, duration: 0.5 })
        .from('.mq__chip', {
          opacity: 0, scale: 0.4, duration: 0.5, stagger: 0.03,
          x: () => gsap.utils.random(-120, 120), y: () => gsap.utils.random(-80, 80), rotate: () => gsap.utils.random(-30, 30),
        }, 0.2);
    }, el);
    return () => ctx.revert();
  }, []);

  const line = (items: string[]) => [...items, ...items].map((t, i) => <span key={i}>{t}<b aria-hidden="true">✦</b></span>);

  return (
    <section className="mq" ref={root} aria-label="What a TCF education stands for">
      <div className="mq__lines" aria-hidden="true">
        <div className="mq__track mq__track--a">{line(FIVE_CS.map((c) => c.name))}</div>
        <div className="mq__track mq__track--b">{line(ALIPH.map((a) => a.name).concat(['Taleem', 'Since 1995']))}</div>
      </div>
      <ul className="mq__chips">
        {CHIPS.map((c, i) => (
          <li key={c} className={`mq__chip mq__chip--${i % 4}`} style={{ ['--r' as string]: `${((i * 47) % 13) - 6}deg` }}>{c}</li>
        ))}
      </ul>
    </section>
  );
}
