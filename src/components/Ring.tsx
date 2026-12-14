import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FIVE_CS, SOURCES } from '../data/site';
import { play } from '../lib/sound';
import { scrollToY } from '../lib/scroll';

const R = 150;
const CX = 200, CY = 200;
// step angles: start at top, clockwise
const angle = (i: number) => -Math.PI / 2 + (i / FIVE_CS.length) * Math.PI * 2;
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
      st.current = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: () => `+=${window.innerHeight * 2.2}`,
        pin: el.querySelector('.ring__pin') as HTMLElement,
        scrub: true,
        onUpdate: (self) => {
          setProg(self.progress);
          const s = Math.min(FIVE_CS.length - 1, Math.floor(self.progress * FIVE_CS.length * 0.999));
          if (s !== last.current) { last.current = s; setStep(s); play('tick'); }
        },
      });
    });
    return () => mm.revert();
  }, []);

  const goTo = (i: number) => {
    const t = st.current;
    if (!t) return setStep(i);
    const y = t.start + ((i + 0.5) / FIVE_CS.length) * (t.end - t.start);
    scrollToY(y);
  };

  const dotA = angle(0) + prog * Math.PI * 2 * ((FIVE_CS.length - 0.001) / FIVE_CS.length);
  const dot = pt(dotA);
  const arcLen = 2 * Math.PI * R;
  const c = FIVE_CS[step];

  return (
    <section className="ring" id="five-cs" ref={section} aria-labelledby="ring-title">
      <div className="ring__pin">
        <div className="ring__copy">
          <p className="kicker"><span className="mono">03</span> The 5Cs</p>
          <h2 id="ring-title" className="h2">The 5Cs of <em className="serif">quality education.</em></h2>
          <p className="muted ring__intro">TCF defines quality education through five Cs. Scroll — or pick one — to walk the circle.</p>
          <div className="ring__step" aria-live="polite">
            <span className="ring__count">0{step + 1} / 0{FIVE_CS.length}</span>
            <span className="ring__big" key={c.word}>{c.word}</span>
            <strong className="ring__name">{c.name}</strong>
            <p className="muted">{c.note}</p>
          </div>
          <p className="tiny note-pill">Names from <a href={SOURCES.tcfEducation.url} target="_blank" rel="noopener noreferrer">tcf.org.pk</a>; short notes are this concept’s own words.</p>
        </div>
        <div className="ring__visual">
          <svg viewBox="0 0 400 400" className="ring__svg" aria-hidden="true">
            <circle cx={CX} cy={CY} r={R} className="ring__track" />
            <circle
              cx={CX} cy={CY} r={R} className="ring__progress"
              strokeDasharray={arcLen}
              strokeDashoffset={arcLen * (1 - prog)}
              transform={`rotate(-90 ${CX} ${CY})`}
            />
            <circle cx={CX} cy={CY} r="62" className="ring__halo" />
            <circle cx={dot.x} cy={dot.y} r="9" className="ring__dot" />
          </svg>
          <div className="ring__center" aria-hidden="true"><span key={step}>{step + 1}</span></div>
          {FIVE_CS.map((s, i) => {
            const p = pt(angle(i), R);
            return (
              <button
                key={s.name}
                type="button"
                className={`ring__label ${i === step ? 'is-active' : ''} ${i < step ? 'is-done' : ''}`}
                style={{ left: `${(p.x / 400) * 100}%`, top: `${(p.y / 400) * 100}%` }}
                onClick={() => goTo(i)}
                aria-label={`Step ${i + 1}: ${s.name}`}
              >
                {s.name.replace(' & ', ' & ').replace('Creative & Critical Thinking', 'Creative & Critical')}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
