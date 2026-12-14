// TCF places shown on the map. Only places named on a public TCF page are listed.
// Coordinates are approximate (area or city level) — they place the pin on the
// stylised map and are NOT exact addresses. "Directions" opens a Google Maps search.
// To add a place: copy an entry, set type, lat/lng (approximate is fine) and source.

export type LocType = 'head' | 'regional' | 'college' | 'school';

export interface Place {
  id: string;
  name: string;
  area: string;
  city: string;
  type: LocType;
  lat: number;
  lng: number;
  detail?: string;
  source: string;
}

export const TYPE_LABEL: Record<LocType, string> = {
  head: 'Head office',
  regional: 'Regional office',
  college: 'College',
  school: 'School',
};

const CONTACT = 'https://www.tcf.org.pk/contact-us/';
const SCHOOLS = 'https://www.tcf.org.pk/our-schools/';

export const PLACES: Place[] = [
  {
    id: 'head', name: 'TCF Head Office', area: 'Korangi Industrial Area', city: 'Karachi', type: 'head',
    lat: 24.835, lng: 67.125,
    detail: 'Plot No. 20, Sector 14, near Brookes Chowrangi, Korangi Industrial Area, Karachi 74900. Toll-free 0800-00823.',
    source: CONTACT,
  },
  {
    id: 'lahore', name: 'TCF Lahore Office', area: 'DHA Phase VIII', city: 'Lahore', type: 'regional',
    lat: 31.49, lng: 74.44,
    detail: 'Plot #91, Block C, Broadway Road, Phase VIII, DHA, Lahore.',
    source: CONTACT,
  },
  {
    id: 'islamabad', name: 'TCF Islamabad Regional Office', area: 'Gangal West', city: 'Rawalpindi', type: 'regional',
    lat: 33.56, lng: 73.11,
    detail: 'Near Fazia Colony, Service Road, Gangal West, Rawalpindi.',
    source: CONTACT,
  },
  {
    id: 'college', name: 'TCF College', area: 'Karachi', city: 'Karachi', type: 'college',
    lat: 24.88, lng: 67.07,
    detail: 'TCF’s intermediate college in Karachi, piloted in May 2016. Pin shows the city only.',
    source: 'https://dawn.com/news/1386507/programme-to-prepare-students-for-tertiary-education-jobs-launched',
  },
  {
    id: 'fehmida', name: 'Fehmida Ajmal Memorial Campus', area: 'Primary · Morning', city: 'Karachi', type: 'school',
    lat: 24.93, lng: 67.03, source: SCHOOLS,
  },
  {
    id: 'virani', name: 'Yasmin and Shahabuddin Virani Campus', area: 'Virani Hope Foundation', city: 'Tando Muhammad Khan', type: 'school',
    lat: 25.12, lng: 68.54, source: SCHOOLS,
  },
  {
    id: 'gorano', name: 'TCF School TF-Gorano Secondary Campus', area: 'Secondary', city: 'Badin', type: 'school',
    lat: 24.66, lng: 68.84, source: SCHOOLS,
  },
  {
    id: 'thario', name: 'TCF School TF-Thario Halepoto Campus', area: 'Tharparkar', city: 'Tharparkar', type: 'school',
    lat: 24.75, lng: 69.9, source: SCHOOLS,
  },
  {
    id: 'khalida', name: 'Khalida and Ashfaq Campus', area: 'Secondary · Morning', city: 'Lahore', type: 'school',
    lat: 31.53, lng: 74.33, source: SCHOOLS,
  },
  {
    id: 'schaffhausen', name: 'Schaffhausen Campus', area: 'Primary · Morning', city: 'Gujranwala', type: 'school',
    lat: 32.16, lng: 74.19, source: SCHOOLS,
  },
];

export function directionsUrl(p: Place) {
  const q = p.type === 'school' || p.type === 'college' ? `TCF ${p.name} ${p.city}` : `${p.name} ${p.detail ?? p.city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q.replace(/^TCF TCF/, 'TCF'))}`;
}
