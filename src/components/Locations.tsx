import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { geoMercator } from 'd3-geo';
import { MAP_H, MAP_W, NEIGHBOURS, PAKISTAN, PROJ } from '../data/mapPaths';
import { PLACES, TYPE_LABEL, directionsUrl, type LocType, type Place } from '../data/locations';
import { play, prefersReducedMotion } from '../lib/sound';
import { Arrow, ExtIcon } from './Brand';

const proj = geoMercator().scale(PROJ.scale).translate(PROJ.translate);
const xy = (p: Place) => proj([p.lng, p.lat]) as [number, number];

const FILTERS: { id: 'all' | LocType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'head', label: 'Head office' },
  { id: 'regional', label: 'Regional offices' },
  { id: 'college', label: 'Colleges' },
  { id: 'school', label: 'Schools' },
];

const FULL = { x: 0, y: 0, w: MAP_W, h: MAP_H };

export default function Locations() {
  const [filter, setFilter] = useState<'all' | LocType>('all');
  const [sel, setSel] = useState<string>('head');
  const svg = useRef<SVGSVGElement>(null);
  const vb = useRef({ ...FULL });
  const route = useRef<SVGPathElement>(null);

  const list = useMemo(() => PLACES.filter((p) => filter === 'all' || p.type === filter), [filter]);
  const selected = PLACES.find((p) => p.id === sel) ?? PLACES[0];
  const head = PLACES[0];

  // fly the map to the selected place
  useEffect(() => {
    const [x, y] = xy(selected);
    const w = selected.type === 'school' || selected.type === 'college' ? 380 : 480;
    const target = {
      x: Math.max(-100, Math.min(MAP_W - w + 100, x - w / 2)),
      y: Math.max(-100, Math.min(MAP_H - w + 100, y - w / 2)),
      w, h: w,
    };
    const apply = () => {
      const v = vb.current;
      svg.current?.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.h}`);
      svg.current?.style.setProperty('--k', String(v.w / MAP_W));
    };
    const reduced = prefersReducedMotion();
    // zoom out a little first, then in — like a short flight
    const tl = gsap.timeline({ onUpdate: apply });
    if (reduced) { Object.assign(vb.current, target); apply(); }
    else {
      const mid = { x: (vb.current.x + target.x) / 2 - 80, y: (vb.current.y + target.y) / 2 - 80, w: Math.min(MAP_W, Math.max(vb.current.w, target.w) * 1.6) };
      tl.to(vb.current, { x: mid.x, y: mid.y, w: mid.w, h: mid.w, duration: 0.45, ease: 'power2.inOut' })
        .to(vb.current, { ...target, duration: 0.75, ease: 'power3.out' });
    }
    if (route.current) {
      gsap.fromTo(route.current, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: reduced ? 0 : 1.1, ease: 'power2.out', delay: reduced ? 0 : 0.3 });
    }
    return () => { tl.kill(); };
  }, [selected]);

  useEffect(() => {
    if (!list.find((p) => p.id === sel) && list[0]) setSel(list[0].id);
  }, [list, sel]);

  const [hx, hy] = xy(head);
  const [sx, sy] = xy(selected);
  const routeD = selected.id === head.id
    ? ''
    : `M${hx},${hy} Q${(hx + sx) / 2 - (sy - hy) * 0.25},${(hy + sy) / 2 + (sx - hx) * 0.25} ${sx},${sy}`;

  const choose = (id: string) => { setSel(id); play('pop'); };

  return (
    <section className="locations" id="campuses" aria-labelledby="loc-title">
      <div className="container locations__grid">
        <div className="locations__list">
          <p className="kicker"><span className="mono">05</span> Campuses & offices</p>
          <h2 id="loc-title" className="h2">Across <em className="serif">Pakistan.</em></h2>
          <div className="chips" role="group" aria-label="Filter places">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className={`chip ${filter === f.id ? 'is-active' : ''}`} aria-pressed={filter === f.id} onClick={() => { setFilter(f.id); play('tick'); }}>
                {f.label}
              </button>
            ))}
          </div>
          <ol className="places">
            {list.map((p) => {
              const i = PLACES.indexOf(p);
              const on = p.id === sel;
              return (
                <li key={p.id} className={`place ${on ? 'is-active' : ''}`}>
                  <button type="button" className="place__btn" aria-expanded={on} onClick={() => choose(p.id)}>
                    <span className="place__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="place__main">
                      <strong>{p.name}</strong>
                      <span className="place__meta">{TYPE_LABEL[p.type]} · {p.area !== p.city ? `${p.area}, ` : ''}{p.city}</span>
                    </span>
                    <span className="place__dot" aria-hidden="true" />
                  </button>
                  {on && (
                    <div className="place__more">
                      {p.detail && <p>{p.detail}</p>}
                      <p className="place__links">
                        <a href={directionsUrl(p)} target="_blank" rel="noopener noreferrer" className="link link--red">Directions <Arrow /></a>
                        <a href={p.source} target="_blank" rel="noopener noreferrer" className="link">Source <ExtIcon /></a>
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="tiny muted">Places as listed on <a href="https://www.tcf.org.pk/contact-us/" target="_blank" rel="noopener noreferrer">tcf.org.pk/contact-us</a>, <a href="https://www.tcf.org.pk/our-schools/" target="_blank" rel="noopener noreferrer">tcf.org.pk/our-schools</a> (2,342 school units — a few examples here) and Dawn. Pins are approximate.</p>
        </div>

        <div className="map" aria-label={`Map of Pakistan showing ${selected.name}`} role="img">
          <div className="map__now">
            <span className="mono now-label">Now showing</span>
            <strong>{selected.name}</strong>
            <span className="tiny muted">{selected.city} · {selected.lat.toFixed(2)}° N, {selected.lng.toFixed(2)}° E (approx.)</span>
          </div>
          <svg ref={svg} viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid slice" className="map__svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0V40" fill="none" stroke="var(--map-grid)" strokeWidth="1" />
              </pattern>
              <pattern id="waves" width="60" height="24" patternUnits="userSpaceOnUse">
                <path d="M0 12 Q15 4 30 12 T60 12" fill="none" stroke="var(--map-wave)" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect x="-2000" y="-2000" width="5000" height="5000" fill="var(--map-sea)" />
            <rect x="-2000" y="-2000" width="5000" height="5000" fill="url(#waves)" />
            {NEIGHBOURS.map((d, i) => <path key={i} d={d} className="map__nb" />)}
            <path d={PAKISTAN} className="map__pk" />
            <path d={PAKISTAN} className="map__pk-grid" fill="url(#grid)" />
            <text x="300" y="900" className="map__label">Arabian Sea</text>
            {routeD && <path ref={route} d={routeD} className="map__route" pathLength={1} strokeDasharray="1" />}
            {PLACES.map((p) => {
              const [x, y] = xy(p);
              const on = p.id === sel;
              const dim = filter !== 'all' && p.type !== filter;
              return (
                <g key={p.id} className={`pin pin--${p.type} ${on ? 'is-active' : ''} ${dim ? 'is-dim' : ''}`} transform={`translate(${x} ${y})`}>
                  <g className="pin__scale">
                    {on && <circle r="34" className="pin__halo" />}
                    <path d="M0 0 C -9 -12 -13 -18 -13 -25 A13 13 0 1 1 13 -25 C 13 -18 9 -12 0 0Z" className="pin__body" />
                    <circle cy="-25" r="5" className="pin__eye" />
                    {on && <text x="18" y="-22" className="pin__text">{p.city}</text>}
                  </g>
                </g>
              );
            })}
          </svg>
          <div className="map__dots" aria-hidden="true">
            {list.map((p) => <i key={p.id} className={p.id === sel ? 'is-active' : ''} />)}
          </div>
          <span className="map__credit">Borders illustrative · Natural Earth</span>
        </div>
      </div>
    </section>
  );
}
