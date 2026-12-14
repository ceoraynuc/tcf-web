import { useEffect, useRef, useState } from 'react';
import { ALIPH, STATS, SOURCES } from '../data/site';
import { prefersReducedMotion } from '../lib/sound';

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
  return (
    <span className="roll" ref={ref} aria-hidden="true">
      {fmt(value).split('').map((c, i) => /\d/.test(c) ? (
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
              <a className="stat__src mono" href={SOURCES[s.src].url} target="_blank" rel="noopener noreferrer" aria-label={`Source: ${SOURCES[s.src].label}`}>source ↗</a>
            </div>
          ))}
        </div>

        <div className="aliph__head">
          <p className="kicker kicker--light"><span className="mono">04</span> ALIPH</p>
          <h2 id="aliph-title" className="h2">Five <em className="serif">values.</em></h2>
        </div>
        <ul className="letters">
          {ALIPH.map((v) => (
            <li key={v.name} className="letter" tabIndex={0}>
              <span className="letter__big serif" aria-hidden="true">{v.letter}</span>
              <strong className="letter__word">{v.name}</strong>
              <span className="letter__note">{v.note}</span>
            </li>
          ))}
        </ul>
        <p className="tiny aliph__note">As remembered by Rayyan, a TCF alumnus.</p>
      </div>
    </section>
  );
}
