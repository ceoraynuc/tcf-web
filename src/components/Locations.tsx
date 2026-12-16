import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PLACES, TYPE_LABEL, directionsUrl, type LocType, type Place } from '../data/locations';
import { play, prefersReducedMotion } from '../lib/sound';
import { ExtIcon } from './Brand';

type Filter = 'all' | 'head' | 'offices' | 'college' | 'campus';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'head', label: 'Head office' },
  { id: 'offices', label: 'Offices' },
  { id: 'college', label: 'College' },
  { id: 'campus', label: 'Campuses' },
];
const match = (f: Filter, t: LocType) =>
  f === 'all' || (f === 'head' && t === 'head') || (f === 'offices' && (t === 'head' || t === 'office')) || f === t;

const HEAD = PLACES.find((p) => p.type === 'head')!;
const STYLE: Record<LocType, L.CircleMarkerOptions> = {
  head: { radius: 9, color: '#0a2c1e', weight: 3, fillColor: '#f2c230', fillOpacity: 1 },
  office: { radius: 8, color: '#0a2c1e', weight: 3, fillColor: '#f2c230', fillOpacity: 1 },
  college: { radius: 8, color: '#0a2c1e', weight: 3, fillColor: '#8fd0a9', fillOpacity: 1 },
  campus: { radius: 5, color: '#fff', weight: 1.5, fillColor: '#12804a', fillOpacity: 0.95 },
};

// Several campuses share one pin on TCF's pages (often one building or compound with
// morning and afternoon schools). They get one marker that names all of them, instead of
// markers stacked on top of each other where only the top one could be clicked.
const keyOf = (p: Place) => `${p.lat.toFixed(5)},${p.lng.toFixed(5)}`;
const SITES = new Map<string, Place[]>();
PLACES.forEach((p) => { const k = keyOf(p); const a = SITES.get(k); if (a) a.push(p); else SITES.set(k, [p]); });
const siteOf = (p: Place) => SITES.get(keyOf(p))!;
const siteType = (ps: Place[]): LocType => (ps.find((p) => p.type !== 'campus') ?? ps[0]).type;
const ALL_BOUNDS = L.latLngBounds(PLACES.map((p) => [p.lat, p.lng] as [number, number]));

const usePageSize = () => {
  const q = '(max-width: 999px)';
  const [small, setSmall] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setSmall(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return small ? 5 : 8;
};

export default function Locations() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(HEAD.id);
  const [page, setPage] = useState(0);
  const per = usePageSize();
  const mapEl = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef(new Map<string, L.CircleMarker>());
  const pulse = useRef<L.Marker | null>(null);
  const fly = useRef(false);

  const active = PLACES.find((p) => p.id === activeId) ?? HEAD;
  const site = siteOf(active);
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLACES.filter((p) => match(filter, p.type) && (!q || `${p.name} ${p.area}`.toLowerCase().includes(q)));
  }, [filter, query]);
  const pages = Math.max(1, Math.ceil(list.length / per));
  const pg = Math.min(page, pages - 1);
  const shown = list.slice(pg * per, pg * per + per);

  // create the map once
  useEffect(() => {
    const m = L.map(mapEl.current!, {
      scrollWheelZoom: false, dragging: true, touchZoom: true, doubleClickZoom: true, zoomControl: false, attributionControl: true,
    }).fitBounds(ALL_BOUNDS, { padding: [16, 16] });
    L.control.zoom({ position: 'bottomright' }).addTo(m);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(m);
    SITES.forEach((ps) => {
      const t = siteType(ps);
      const label = ps.length > 1 ? `${ps[0].name} + ${ps.length - 1} more at this site` : ps[0].name;
      const mk = L.circleMarker([ps[0].lat, ps[0].lng], { ...STYLE[t], radius: (STYLE[t].radius ?? 5) + (ps.length > 1 ? 1.5 : 0), className: `kmark kmark--${t}` })
        .bindTooltip(label, { direction: 'top', offset: [0, -6] })
        .on('click', () => { fly.current = true; setActiveId(ps[0].id); play('tick'); })
        .addTo(m);
      if (t !== 'campus') mk.bringToFront();
      ps.forEach((p) => markers.current.set(p.id, mk));
    });
    m.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
    // wheel zoom only once the map has been clicked, so the page still scrolls past it
    m.on('click focus', () => m.scrollWheelZoom.enable());
    m.on('mouseout blur', () => m.scrollWheelZoom.disable());
    map.current = m;
    // the map is laid out before fonts and the sticky sections settle: refit once it is on screen
    let fitted = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || fitted) return;
      fitted = true; m.invalidateSize(); m.fitBounds(ALL_BOUNDS, { padding: [16, 16] });
    }, { threshold: 0.2 });
    io.observe(mapEl.current!);
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(mapEl.current!);
    return () => { io.disconnect(); ro.disconnect(); m.remove(); map.current = null; markers.current.clear(); };
  }, []);

  // filter → dim markers
  useEffect(() => {
    SITES.forEach((ps) => {
      const mk = markers.current.get(ps[0].id)!;
      const vis = ps.some((p) => match(filter, p.type));
      const t = siteType(ps);
      mk.setStyle({ opacity: vis ? 1 : 0.15, fillOpacity: vis ? (STYLE[t].fillOpacity ?? 1) : 0.12 });
    });
  }, [filter]);

  // keep the picked place on the visible page of the list
  useEffect(() => {
    const i = list.findIndex((p) => p.id === active.id);
    if (i >= 0) setPage(Math.floor(i / per));
  }, [active, per]); // eslint-disable-line react-hooks/exhaustive-deps

  // selection → pulse, and fly there when the user picked it
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    pulse.current?.remove();
    pulse.current = L.marker([active.lat, active.lng], {
      icon: L.divIcon({ className: 'kpulse', html: '<span></span>', iconSize: [44, 44] }), interactive: false, keyboard: false,
    }).addTo(m);
    markers.current.get(active.id)?.bringToFront();
    if (!fly.current) return;
    fly.current = false;
    const target = L.latLng(active.lat, active.lng);
    const z = Math.max(m.getZoom(), 14);
    if (prefersReducedMotion()) m.setView(target, z);
    else m.flyTo(target, z, { duration: 1.1 });
  }, [active]);

  const pick = (p: Place) => { fly.current = true; setActiveId(p.id); play('tick'); };
  const pickFilter = (f: Filter) => {
    setFilter(f); setPage(0); play('tick');
    const firstOf = PLACES.find((p) => match(f, p.type));
    if (firstOf && !match(f, active.type)) setActiveId(firstOf.id);
  };
  const showAll = () => {
    const m = map.current;
    if (!m) return;
    if (prefersReducedMotion()) m.fitBounds(ALL_BOUNDS, { padding: [16, 16] });
    else m.flyToBounds(ALL_BOUNDS, { padding: [16, 16], duration: 1 });
  };
  const others = site.filter((p) => p.id !== active.id);

  return (
    <section className="locations" id="campuses" aria-labelledby="loc-title">
      <div className="container">
        <p className="kicker"><span className="mono">05</span> Karachi</p>
        <h2 id="loc-title" className="h2">Live across <em className="serif">Karachi.</em></h2>
        <div className="loc-tools">
          <div className="chips" role="group" aria-label="Filter places">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className={`chip ${filter === f.id ? 'is-active' : ''}`} aria-pressed={filter === f.id} onClick={() => pickFilter(f.id)}>{f.label}</button>
            ))}
          </div>
          <input className="loc-search" type="search" placeholder="Search campuses" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} aria-label="Search places" />
        </div>
        <div className="locations__grid">
          <div className="places-wrap">
            <ol className="places" aria-label="Places" style={{ ['--rows' as string]: per }}>
              {shown.map((p) => {
                const n = PLACES.indexOf(p) + 1;
                const on = p.id === active.id;
                return (
                  <li key={p.id} className={`place ${on ? 'is-active' : ''}`}>
                    <button type="button" className="place__btn" aria-current={on || undefined} onClick={() => pick(p)}>
                      <span className="place__num mono">{String(n).padStart(3, '0')}</span>
                      <span className="place__main"><strong>{p.name}</strong><span className="place__meta">{p.area} · {TYPE_LABEL[p.type]}</span></span>
                      <span className="place__dot" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
              {list.length === 0 && <li className="tiny dim place__empty">No place matches “{query}”.</li>}
              {filter === 'offices' && <li className="tiny dim place__empty">TCF lists no other Karachi office.</li>}
            </ol>
            <div className="pager">
              <button type="button" className="circle pager__btn" onClick={() => setPage(pg - 1)} disabled={pg === 0} aria-label="Previous places">←</button>
              <span className="mono dim pager__count" aria-live="polite">{list.length ? `${pg * per + 1}–${Math.min(list.length, pg * per + per)} of ${list.length}` : '0 places'}</span>
              <button type="button" className="circle pager__btn" onClick={() => setPage(pg + 1)} disabled={pg >= pages - 1} aria-label="More places">→</button>
            </div>
          </div>

          <div className="map" data-lenis-prevent>
            <div ref={mapEl} className="map__leaflet" role="region" aria-label={`Map of Karachi. Now showing ${active.name}. Drag to move, pinch or use the buttons to zoom.`} />
            <div className="map__now" aria-live="polite">
              <span className="mono now-label">Now showing</span>
              <strong>{active.name}</strong>
              <span className="map__place">{active.area}</span>
              {others.length > 0 && <span className="map__same">Same site as {others.map((p) => p.name).join(', ')}</span>}
              <span className="map__links">
                <a className="link" href={directionsUrl(active)} target="_blank" rel="noopener noreferrer">Directions <ExtIcon /></a>
                <a className="link link--dim" href={active.source} target="_blank" rel="noopener noreferrer">Source <ExtIcon /></a>
              </span>
            </div>
            <button type="button" className="pill pill--sm map__all" onClick={showAll}>Show all Karachi</button>
            <p className="map__hint" aria-hidden="true">Drag to move · pinch to zoom</p>
          </div>
        </div>
      </div>
    </section>
  );
}
