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

/** A gentle arc from a to b, as lat/lng points. */
function arc(a: Place, b: Place, n = 40): L.LatLngExpression[] {
  const dx = b.lng - a.lng, dy = b.lat - a.lat;
  const cx = (a.lng + b.lng) / 2 - dy * 0.3, cy = (a.lat + b.lat) / 2 + dx * 0.3;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return [u * u * a.lat + 2 * u * t * cy + t * t * b.lat, u * u * a.lng + 2 * u * t * cx + t * t * b.lng];
  });
}

export default function Locations() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(HEAD.id);
  const mapEl = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef(new Map<string, L.CircleMarker>());
  const route = useRef<L.Polyline | null>(null);
  const pulse = useRef<L.Marker | null>(null);
  const listEl = useRef<HTMLOListElement>(null);

  const active = PLACES.find((p) => p.id === activeId) ?? HEAD;
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLACES.filter((p) => match(filter, p.type) && (!q || `${p.name} ${p.area}`.toLowerCase().includes(q)));
  }, [filter, query]);

  // create the map once
  useEffect(() => {
    const m = L.map(mapEl.current!, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView([HEAD.lat, HEAD.lng], 11);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(m);
    PLACES.forEach((p) => {
      const mk = L.circleMarker([p.lat, p.lng], { ...STYLE[p.type], className: `kmark kmark--${p.type}` })
        .bindTooltip(p.name, { direction: 'top', offset: [0, -6] })
        .on('click', () => { setActiveId(p.id); play('tick'); })
        .addTo(m);
      if (p.type !== 'campus') mk.bringToFront();
      markers.current.set(p.id, mk);
    });
    m.fitBounds(L.latLngBounds(PLACES.map((p) => [p.lat, p.lng] as [number, number])), { padding: [30, 30] });
    m.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
    map.current = m;
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(mapEl.current!);
    return () => { ro.disconnect(); m.remove(); map.current = null; markers.current.clear(); };
  }, []);

  // filter → dim markers
  useEffect(() => {
    markers.current.forEach((mk, id) => {
      const p = PLACES.find((x) => x.id === id)!;
      const vis = match(filter, p.type);
      mk.setStyle({ opacity: vis ? 1 : 0.15, fillOpacity: vis ? (STYLE[p.type].fillOpacity ?? 1) : 0.12 });
    });
  }, [filter]);

  // selection → fly, route, pulse
  const first = useRef(true);
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    route.current?.remove(); pulse.current?.remove();
    if (active.id !== HEAD.id) {
      route.current = L.polyline(arc(HEAD, active), { color: '#12804a', weight: 3, className: 'kroute', interactive: false }).addTo(m);
    }
    pulse.current = L.marker([active.lat, active.lng], {
      icon: L.divIcon({ className: 'kpulse', html: '<span></span>', iconSize: [44, 44] }), interactive: false, keyboard: false,
    }).addTo(m);
    markers.current.get(active.id)?.bringToFront();
    if (first.current) { first.current = false; return; }
    const target = L.latLng(active.lat, active.lng);
    if (prefersReducedMotion()) m.setView(target, 15);
    else m.flyTo(target, 15, { duration: 1.3 });
    listEl.current?.querySelector('.place.is-active')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const pick = (p: Place) => { setActiveId(p.id); play('tick'); };
  const pickFilter = (f: Filter) => {
    setFilter(f); play('tick');
    const firstOf = PLACES.find((p) => match(f, p.type));
    if (firstOf && !match(f, active.type)) setActiveId(firstOf.id);
  };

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
          <input className="loc-search" type="search" placeholder="Search campuses" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search places" />
        </div>
        <div className="locations__grid">
          <div className="places-wrap">
            <p className="mono dim places__count">{list.length} places</p>
            <ol className="places" ref={listEl} aria-label="Places">
              {list.map((p) => {
                const n = PLACES.indexOf(p) + 1;
                const on = p.id === active.id;
                return (
                  <li key={p.id} className={`place ${on ? 'is-active' : ''}`}>
                    <button type="button" className="place__btn" aria-expanded={on} onClick={() => pick(p)}>
                      <span className="place__num mono">{String(n).padStart(3, '0')}</span>
                      <span className="place__main"><strong>{p.name}</strong><span className="place__meta">{p.area} · {TYPE_LABEL[p.type]}</span></span>
                      <span className="place__dot" aria-hidden="true" />
                    </button>
                    {on && (
                      <div className="place__links">
                        <a className="link" href={directionsUrl(p)} target="_blank" rel="noopener noreferrer">Directions <ExtIcon /></a>
                        <a className="link link--dim" href={p.source} target="_blank" rel="noopener noreferrer">Source <ExtIcon /></a>
                      </div>
                    )}
                  </li>
                );
              })}
              {filter === 'offices' && <li className="tiny dim place__empty">TCF lists no other Karachi office.</li>}
            </ol>
          </div>

          <div className="map">
            <div ref={mapEl} className="map__leaflet" role="region" aria-label={`Map of Karachi. Now showing ${active.name}.`} />
            <div className="map__now" aria-live="polite">
              <span className="mono now-label">Now showing</span>
              <strong>{active.name}</strong>
              <span className="mono dim">{active.lat.toFixed(4)}° N, {active.lng.toFixed(4)}° E</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
