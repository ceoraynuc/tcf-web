import { useMemo, useRef, useState } from 'react';
import { DISTRICTS, DOTS, OUTLINE, PK_H, PK_W, PROJ, PROVINCES } from '../data/pakMap';
import { COLLEGE, OFFICES, PK_SOURCES } from '../data/tcfPakistan';

type Layer = 'schools' | 'training' | 'water' | 'offices';
const LAYERS: { id: Layer; label: string }[] = [
  { id: 'schools', label: 'Schools' },
  { id: 'training', label: 'Training centres' },
  { id: 'water', label: 'Water plants' },
  { id: 'offices', label: 'Offices & college' },
];

const D = Math.PI / 180;
// same Mercator as scripts/gen-pakmap.ts
const project = (lng: number, lat: number): [number, number] => [
  PROJ.translate[0] + PROJ.scale * lng * D,
  PROJ.translate[1] - PROJ.scale * Math.log(Math.tan(Math.PI / 4 + (lat * D) / 2)),
];

const CELL = 11; // dot spacing in scripts/gen-pakmap.ts
const REACH = 16; // how far from a dot still counts as that district (covers small gaps between districts)

const shade = (n: number) => (n >= 50 ? 'var(--pk-s3)' : n >= 10 ? 'var(--pk-s2)' : n > 0 ? 'var(--pk-s1)' : 'var(--pk-none)');

export default function PakistanMap() {
  const [on, setOn] = useState<Record<Layer, boolean>>({ schools: true, training: true, water: true, offices: true });
  const [hover, setHover] = useState<number | null>(null);

  const dots = useMemo(() => {
    const out: JSX.Element[] = [];
    for (let i = 0; i < DOTS.length; i += 3) {
      const d = DISTRICTS[DOTS[i + 2]];
      out.push(<circle key={i} cx={DOTS[i]} cy={DOTS[i + 1]} r={3.6} data-d={DOTS[i + 2]} fill={shade(d.schools)} style={{ animationDelay: `${(DOTS[i + 1] / PK_H) * 0.9}s` }} />);
    }
    return out;
  }, []);

  const hd = hover != null ? DISTRICTS[hover] : null;
  const hoverDots = useMemo(() => {
    if (hover == null) return null;
    const out: JSX.Element[] = [];
    for (let i = 0; i < DOTS.length; i += 3) if (DOTS[i + 2] === hover) out.push(<circle key={i} cx={DOTS[i]} cy={DOTS[i + 1]} r={4.4} />);
    return out;
  }, [hover]);

  // Hover by nearest dot, not by the element under the pointer: the gaps between dots used to
  // clear the hover on every move, which made the highlight and the tooltip blink.
  const grid = useMemo(() => {
    const g = new Map<string, number[]>();
    for (let i = 0; i < DOTS.length; i += 3) {
      const k = `${Math.floor(DOTS[i] / CELL)},${Math.floor(DOTS[i + 1] / CELL)}`;
      let a = g.get(k); if (!a) g.set(k, (a = [])); a.push(i);
    }
    return g;
  }, []);
  const svgRef = useRef<SVGSVGElement>(null);
  const frame = useRef(0);
  const lastPt = useRef<{ x: number; y: number } | null>(null);
  const nearest = (x: number, y: number) => {
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
    let best = -1, bd = REACH * REACH;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      for (const k of grid.get(`${cx + i},${cy + j}`) ?? []) {
        const dx = DOTS[k] - x, dy = DOTS[k + 1] - y, d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = k; }
      }
    }
    return best < 0 ? null : DOTS[best + 2];
  };
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const m = svgRef.current?.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    lastPt.current = { x: p.x, y: p.y };
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const pt = lastPt.current;
      if (!pt) return;
      const d = nearest(pt.x, pt.y);
      setHover((h) => (h === d ? h : d));
    });
  };
  const onLeave = () => { lastPt.current = null; cancelAnimationFrame(frame.current); frame.current = 0; setHover(null); };

  return (
    <figure className={`pkmap ${on.schools ? '' : 'no-schools'}`}>
      <svg ref={svgRef} viewBox={`0 0 ${PK_W} ${PK_H}`} className="pkmap__svg" role="img" aria-label="Dotted map of Pakistan. Districts with TCF schools are green; markers show TCF training centres, water plants, offices and the college." onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={onLeave}>
        <path d={OUTLINE} className="pkmap__outline" />
        <path d={PROVINCES} className="pkmap__prov" />
        <g className="pkmap__dots">{dots}</g>
        {hoverDots && <g className="pkmap__hover">{hoverDots}</g>}
        {on.water && DISTRICTS.filter((d) => d.water).map((d) => (
          <circle key={`w${d.name}`} cx={d.x + 9} cy={d.y + 9} r={8.5} className="pkmark pkmark--water" />
        ))}
        {on.training && DISTRICTS.filter((d) => d.training).map((d) => (
          <rect key={`t${d.name}`} x={d.x - 19} y={d.y - 19} width={15} height={15} rx={3.5} className="pkmark pkmark--training" />
        ))}
        {on.offices && OFFICES.map((o) => { const [x, y] = project(o.lng, o.lat); return <rect key={o.name} x={x - 10} y={y - 10} width={20} height={20} transform={`rotate(45 ${x} ${y})`} className="pkmark pkmark--office"><title>{o.name}</title></rect>; })}
        {on.offices && (() => { const [x, y] = project(COLLEGE.lng, COLLEGE.lat); return <circle cx={x - 18} cy={y + 4} r={10} className="pkmark pkmark--college"><title>{COLLEGE.name}</title></circle>; })()}
      </svg>
      <div className={`pkmap__tip ${hd ? 'is-on' : ''}`} aria-live="polite">
        {hd ? (
          <>
            <strong>{hd.name}</strong>
            <span className="pkmap__tags">
              {hd.schools > 0 && <i className="t-schools">Schools</i>}
              {hd.training && <i className="t-training">Training</i>}
              {hd.water && <i className="t-water">Water plant</i>}
              {!hd.schools && !hd.training && !hd.water && <i className="t-none">No TCF work listed</i>}
            </span>
          </>
        ) : <span className="dim">Point at a district</span>}
      </div>
      <figcaption className="pkmap__legend">
        {LAYERS.map((l) => (
          <button key={l.id} type="button" className={`pklg pklg--${l.id} ${on[l.id] ? 'is-on' : ''}`} aria-pressed={on[l.id]} onClick={() => setOn((s) => ({ ...s, [l.id]: !s[l.id] }))}>
            <i aria-hidden="true" />{l.label}
          </button>
        ))}
        <a className="pklg__src" href={PK_SOURCES.schools} target="_blank" rel="noopener noreferrer">tcf.org.pk ↗</a>
      </figcaption>
    </figure>
  );
}
