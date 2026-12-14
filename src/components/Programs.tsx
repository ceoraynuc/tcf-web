import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROGRAMS, SOURCES } from '../data/site';
import { play } from '../lib/sound';
import { scrollToY } from '../lib/scroll';
import { ExtIcon } from './Brand';

// Original illustrations for each programme card (no photos).
const ART: { bg: string; icon: JSX.Element }[] = [
  { bg: 'linear-gradient(150deg,#1d8a52,#0a3d26)', icon: <path d="M10 44V22l22-12 22 12v22M18 44V28h28v16M28 44v-9h8v9" /> },
  { bg: 'linear-gradient(150deg,#f2c230,#d18a12)', icon: <path d="M12 16h18a6 6 0 0 1 6 6v26a5 5 0 0 0-5-5H12zM52 16H38a6 6 0 0 0-6 6v26a5 5 0 0 1 5-5h15z" /> },
  { bg: 'linear-gradient(150deg,#4fb3c7,#1b6c82)', icon: <path d="M32 8c8 12 14 19 14 27a14 14 0 0 1-28 0c0-8 6-15 14-27z" /> },
  { bg: 'linear-gradient(150deg,#0f5a36,#082b1b)', icon: <path d="M6 24l26-12 26 12-26 12zM16 29v11c10 6 22 6 32 0V29M58 24v14" /> },
  { bg: 'linear-gradient(150deg,#8cc26a,#3d7a2a)', icon: <path d="M10 50V26l10-6 10 6v24M34 50V18l10-6 10 6v32M6 50h52" /> },
  { bg: 'linear-gradient(150deg,#e46f4a,#a83a1e)', icon: <path d="M16 12l16 16 16-16M32 28v24M20 52h24M12 36c6-4 14-4 20 0s14 4 20 0" /> },
];

export default function Programs() {
  const section = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const st = useRef<ScrollTrigger | null>(null);
  const last = useRef(0);
  const n = PROGRAMS.length;

  useEffect(() => {
    const el = section.current!;
    st.current = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: () => `+=${window.innerHeight * (n - 0.5) * 0.7}`,
      pin: el.querySelector('.carousel__pin') as HTMLElement,
      scrub: 0.6,
      onUpdate: (self) => {
        const v = self.progress * (n - 1);
        setP(v);
        const r = Math.round(v);
        if (r !== last.current) { last.current = r; play('tick'); }
      },
    });
    return () => { st.current?.kill(); };
  }, [n]);

  const goTo = (i: number) => {
    const t = st.current;
    if (!t) return;
    scrollToY(t.start + (i / (n - 1)) * (t.end - t.start));
  };

  const active = Math.round(p);
  const prog = PROGRAMS[active];

  return (
    <section className="carousel" id="programmes" ref={section} aria-labelledby="prog-title">
      <div className="carousel__pin">
        <div className="carousel__head">
          <p className="kicker"><span className="mono">02</span> What TCF runs</p>
          <h2 id="prog-title" className="h2 h2--center">More than <em className="serif">schools.</em></h2>
        </div>

        <ol className="carousel__dots" aria-label="Programmes">
          {PROGRAMS.map((x, i) => (
            <li key={x.name}>
              <button type="button" className={i === active ? 'is-active' : ''} aria-label={x.name} aria-current={i === active ? 'true' : undefined} onClick={() => goTo(i)} />
            </li>
          ))}
        </ol>

        <div className="carousel__stage" aria-hidden="true">
          {PROGRAMS.map((x, i) => {
            const d = i - p;
            const ad = Math.abs(d);
            return (
              <div
                key={x.name}
                className="pcard"
                style={{
                  background: ART[i].bg,
                  transform: `translate(-50%,-50%) translateX(${d * 62}%) translateY(${d * -8}%) translateZ(${-ad * 260}px) rotateY(${-d * 22}deg) rotateZ(${d * 4}deg)`,
                  filter: `blur(${Math.min(ad * 3, 8)}px)`,
                  opacity: ad > 2.4 ? 0 : 1 - ad * 0.25,
                  zIndex: 10 - Math.round(ad * 2),
                }}
              >
                <svg viewBox="0 0 64 64" className="pcard__icon" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{ART[i].icon}</svg>
                <span className="pcard__num mono">0{i + 1}</span>
                <span className="pcard__name">{x.name}</span>
              </div>
            );
          })}
        </div>

        <div className="carousel__info" aria-live="polite">
          <p className="mono dim">0{active + 1} / 0{n} · {prog.kicker}</p>
          <h3 className="h3">{prog.name}</h3>
          <p className="carousel__text">{prog.text}</p>
          <ul className="chips-row">
            {prog.fact.split(' · ').map((f) => <li key={f}>{f}</li>)}
          </ul>
          <a className="pill pill--dot" href={prog.url} target="_blank" rel="noopener noreferrer">
            Source: {SOURCES[prog.src].label.split(' — ')[0]} <span className="dot-sun" aria-hidden="true"><ExtIcon /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
