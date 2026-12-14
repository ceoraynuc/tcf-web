import { useEffect, useRef, useState } from 'react';
import { ALIPH, STATS, SOURCES } from '../data/site';
import { prefersReducedMotion } from '../lib/sound';

const ICONS: Record<string, JSX.Element> = {
  flame: <path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5" />,
  flag: <path d="M6 21V4m0 0h10l-2 4 2 4H6" />,
  shield: <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z" />,
  mountain: <path d="M3 19l6-10 4 6 2-3 6 7H3z" />,
  leaf: <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14zm0 0l8-8" />,
};

const fmt = (n: number) => n.toLocaleString('en-US');

/** Digits roll into place like an odometer when the number scrolls into view. */
function Rolling({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [go, setGo] = useState(prefersReducedMotion());
  useEffect(() => {
    if (go) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [go]);
  const chars = fmt(value).split('');
  return (
    <span className="roll" ref={ref} aria-hidden="true">
      {chars.map((c, i) => /\d/.test(c) ? (
        <span className="roll__col" key={i}>
          <span className="roll__strip" style={{ transform: `translateY(${go ? -Number(c) * 10 : 0}%)`, transitionDelay: `${i * 70}ms` }}>
            {Array.from({ length: 10 }, (_, d) => <span key={d}>{d}</span>)}
          </span>
        </span>
      ) : <span key={i}>{c}</span>)}
    </span>
  );
}

export default function Aliph() {
  return (
    <section className="dark aliph" id="aliph" aria-labelledby="aliph-title">
      <div className="container">
        <div className="stats" role="list" aria-label="TCF in numbers">
          {STATS.map((s) => (
            <div className="stat" role="listitem" key={s.label}>
              <span className="stat__num"><Rolling value={s.value} /><span className="sr-only">{fmt(s.value)}</span></span>
              <span className="stat__label">{s.label}</span>
              <a className="stat__src mono" href={SOURCES[s.src].url} target="_blank" rel="noopener noreferrer" aria-label={`Source for ${s.label}: ${SOURCES[s.src].label}`}>source ↗</a>
            </div>
          ))}
        </div>

        <div className="aliph__head">
          <div>
            <p className="kicker kicker--light"><span className="mono">04</span> Values · ALIPH</p>
            <h2 id="aliph-title" className="h2">Five letters, <em className="serif">one character.</em></h2>
          </div>
          <p className="aliph__note tiny">Shared by Rayyan Ahmed, a TCF alumnus. Not found on a public TCF page, so read it as an alumnus’s memory, not an official statement.</p>
        </div>

        <ul className="bento">
          {ALIPH.map((v, i) => (
            <li key={v.name} className={`bento__card bento__card--${i}`} tabIndex={0}>
              <span className="bento__letter serif" aria-hidden="true">{v.letter}</span>
              <svg viewBox="0 0 24 24" className="bento__icon" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{ICONS[v.icon]}</svg>
              <span className="mono bento__tag">0{i + 1} / {v.letter}</span>
              <strong>{v.name}</strong>
              <span className="bento__note">{v.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
