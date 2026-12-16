// Karachi places on the map. Checked 14 Dec 2026.
// Campuses: every Karachi campus listed on tcf.org.pk/our-schools, with the coordinates from
// each campus page's map link (see karachiCampuses.ts).
// Head office: address from tcf.org.pk/contact-us, pinned at Brookes Chowrangi (OpenStreetMap).
// TCF College: OpenStreetMap's "TCF School & college - Qayyumabad", TCF School Road, Defence View.

import { KARACHI_CAMPUSES } from './karachiCampuses';

export type LocType = 'head' | 'office' | 'college' | 'campus';

export interface Place {
  id: string;
  name: string;
  area: string;
  type: LocType;
  lat: number;
  lng: number;
  query: string; // Google Maps search text (or "lat,lng")
  source: string;
}

export const TYPE_LABEL: Record<LocType, string> = {
  head: 'Head office',
  office: 'Office',
  college: 'College',
  campus: 'Campus',
};

const FIXED: Place[] = [
  {
    id: 'head', name: 'TCF Head Office', area: 'Plot 20, Sector 14, Korangi Industrial Area', type: 'head',
    lat: 24.83453, lng: 67.09956,
    query: 'The Citizens Foundation Head Office, Plot 20 Sector 14, near Brookes Chowrangi, Korangi Industrial Area, Karachi',
    source: 'https://www.tcf.org.pk/contact-us/',
  },
  {
    id: 'college', name: 'TCF College', area: 'Qayyumabad · TCF School Road', type: 'college',
    lat: 24.83613, lng: 67.07832,
    query: 'TCF School & college Qayyumabad, TCF School Road, Defence View, Karachi',
    source: 'https://www.openstreetmap.org/search?query=TCF%20School%20%26%20college%20Qayyumabad',
  },
];

export const PLACES: Place[] = [
  ...FIXED,
  ...KARACHI_CAMPUSES.map(([name, slug, region, start, lat, lng]) => ({
    id: slug,
    name,
    area: [region && `${region} region`, start && `since ${start}`].filter(Boolean).join(' · ') || 'Karachi',
    type: 'campus' as const,
    lat, lng,
    query: `${lat},${lng}`,
    source: `https://www.tcf.org.pk/schools/province${slug}/`,
  })),
];

// Real turn-by-turn directions from wherever the visitor is, to the exact pin.
export const directionsUrl = (p: Place) =>
  `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
