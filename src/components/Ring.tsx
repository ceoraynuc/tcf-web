import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FIVE_CS, SOURCES } from '../data/site';
import { play } from '../lib/sound';
import { scrollToY } from '../lib/scroll';

const R = 160, CX = 200, CY = 200, N = FIVE_CS.length;
const angle = (i: number) => -Math.PI / 2 + (i / N) * Math.PI * 2;
const pt = (a: number, r = R) => ({ x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r });

export default function Ring() {
  const section = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [prog, setProg] = useState(0);
  const st = useRef<ScrollTrigger | null>(null);
  const last = useRef(0);

  useEffect(() => {
    const el = section.current!;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 0px)', () => {
      // The panel stays put with CSS position: sticky (no GSAP pin), so nothing jumps up or down
      // while scrolling; the trigger only reads progress through the tall section.
      st.current = ScrollTrigger.create({
        trigger: el, start: 'top top', end: 'bottom bottom',
        onUpdate: (self) => {
          setProg(self.progress);
          const s = Math.min(N - 1, Math.floor(self.progress * N * 0.999));
          if (s !== last.current) { last.current = s; setStep(s); play('tick'); }
        },
      });
    });
    return () => mm.revert();
  }, []);

  const goTo = (i: number) => {
    const t = st.current;
    if (!t) return setStep(i);
    scrollToY(t.start + ((i + 0.5) / N) * (t.end - t.start));
  };

  const dot = pt(angle(0) + prog * Math.PI * 2 * ((N - 0.001) / N));
  const arc = 2 * Math.PI * R;
  const c = FIVE_CS[step];

  return (
    <section className="ring" id="five-cs" ref={section} aria-labelledby="ring-title">
      <div className="ring__pin">
        <div className="ring__copy">
          <p className="kicker"><span className="mono">03</span> The 5Cs</p>
          <h2 id="ring-title" className="h2">Full <em className="serif">circle.</em></h2>
          <span className="ring__big" aria-hidden="true" key={c.word}>{c.word}</span>
          <p className="ring__name" aria-live="polite">{c.name}</p>
          <a className="tiny dim ring__src" href={SOURCES.tcfEducation.url} target="_blank" rel="noopener noreferrer">tcf.org.pk ↗</a>
        </div>
        <div className="ring__visual">
          <svg viewBox="0 0 400 400" className="ring__svg" aria-hidden="true">
            <circle cx={CX} cy={CY} r={R} className="ring__track" />
            <circle cx={CX} cy={CY} r={R} className="ring__progress" strokeDasharray={arc} strokeDashoffset={arc * (1 - prog)} transform={`rotate(-90 ${CX} ${CY})`} />
            <circle cx={dot.x} cy={dot.y} r="8" className="ring__dot" />
          </svg>
          <div className="ring__center" aria-hidden="true"><span key={step}>{step + 1}</span></div>
          {FIVE_CS.map((s, i) => {
            const p = pt(angle(i));
            return (
              <button key={s.name} type="button"
                className={`ring__label ${i === step ? 'is-active' : ''}`}
                style={{ left: `${(p.x / 400) * 100}%`, top: `${(p.y / 400) * 100}%` }}
                onClick={() => goTo(i)} aria-label={`Step ${i + 1}: ${s.name}`}>
                {s.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
