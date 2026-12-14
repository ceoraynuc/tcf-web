// Facts used on the site. Every number here has a source listed in SOURCES.md
// (the `src` keys point to the SOURCES list below so the page can link them).

export const SOURCES = {
  tcfHome: { label: 'tcf.org.pk (home page)', url: 'https://www.tcf.org.pk/' },
  tcfEducation: { label: 'tcf.org.pk — Education Programme', url: 'https://www.tcf.org.pk/education-programme/' },
  tcfCommunity: { label: 'tcf.org.pk — Community Programmes', url: 'https://www.tcf.org.pk/community-programmes/' },
  tcfContact: { label: 'tcf.org.pk — Contact Us', url: 'https://www.tcf.org.pk/contact-us/' },
  tcfSchools: { label: 'tcf.org.pk — Our Schools', url: 'https://www.tcf.org.pk/our-schools/' },
  tcfDonate: { label: 'tcf.org.pk — Donate', url: 'https://www.tcf.org.pk/donate/' },
  tcfVolunteer: { label: 'tcf.org.pk — Volunteer Programmes', url: 'https://www.tcf.org.pk/volunteer-programmes/' },
  tcfUsa: { label: 'tcfusa.org (home page)', url: 'https://www.tcfusa.org/' },
  tcfUk: { label: 'tcf-uk.org (home page)', url: 'https://www.tcf-uk.org/' },
  ssir: { label: 'Stanford Social Innovation Review — “The School System Rebuilding Civil Society”', url: 'https://ssir.org/articles/entry/the_school_system_rebuilding_civil_society' },
  rmaward: { label: 'Ramon Magsaysay Award Foundation — The Citizens Foundation (2014)', url: 'https://www.rmaward.asia/awardee/the-citizens-foundation' },
  wiki: { label: 'Wikipedia — The Citizens Foundation', url: 'https://en.wikipedia.org/wiki/The_Citizens_Foundation' },
  dawnCollege: { label: 'Dawn, 1 Feb 2018 — TCF College programme', url: 'https://dawn.com/news/1386507/programme-to-prepare-students-for-tertiary-education-jobs-launched' },
} as const;
export type SourceKey = keyof typeof SOURCES;

export const VISION = 'To remove barriers of class and privilege to make the citizens of Pakistan agents of positive change.';
export const MISSION = 'Through the power of quality education, enabling moral, spiritual and intellectual enlightenment.';

export const STATS: { value: number; suffix?: string; label: string; src: SourceKey }[] = [
  { value: 2342, label: 'school units across Pakistan', src: 'tcfHome' },
  { value: 343000, label: 'students enrolled', src: 'tcfHome' },
  { value: 17500, label: 'teachers — an all-female faculty', src: 'tcfUsa' },
  { value: 30, label: 'years since 1995', src: 'tcfHome' },
];

export const FIVE_CS: { name: string; word: string; note: string }[] = [
  { name: 'Creative & Critical Thinking', word: 'Think', note: 'Asking why, and finding more than one way to an answer.' },
  { name: 'Conceptual Knowledge', word: 'Know', note: 'Understanding ideas, not just memorising them.' },
  { name: 'Confidence', word: 'Believe', note: 'Standing up, speaking up, and trying again.' },
  { name: 'Core Values', word: 'Live', note: 'Character that carries beyond the classroom.' },
  { name: 'Communication Skills', word: 'Speak', note: 'Being heard and understood, in more than one language.' },
];
// The five names are TCF's own wording (tcf.org.pk/education-programme). The one-line
// notes and single words are this concept site's own short explanations, not TCF quotes.

// ALIPH: supplied by Rayyan Ahmed (TCF alumnus) from his own time at TCF.
// We could NOT find these on a public TCF web page, so the page labels them as
// "as remembered by an alumnus". Edit or remove if you find an official source.
export const ALIPH: { letter: string; name: string; note: string; icon: string }[] = [
  { letter: 'A', name: 'Ardour', note: 'Bring real passion to learning and to work.', icon: 'flame' },
  { letter: 'L', name: 'Leadership', note: 'Take the first step, and lift others with you.', icon: 'flag' },
  { letter: 'I', name: 'Integrity', note: 'Be the same person when no one is watching.', icon: 'shield' },
  { letter: 'P', name: 'Perseverance', note: 'Keep going when the road is long.', icon: 'mountain' },
  { letter: 'H', name: 'Humility', note: 'Stay grounded, however far you go.', icon: 'leaf' },
];

export const PROGRAMS: { name: string; kicker: string; text: string; fact: string; src: SourceKey; url: string }[] = [
  {
    name: 'TCF Schools', kicker: 'Primary & secondary',
    text: 'Purpose-built schools in urban slums and rural communities, with a 50/50 balance of girls and boys.',
    fact: 'Sindh 1,128 · Punjab 998 · KP 102 · Balochistan 97 · AJK 17 school units',
    src: 'tcfSchools', url: 'https://www.tcf.org.pk/our-schools/',
  },
  {
    name: 'Aagahi', kicker: 'Adult literacy · since 2004–05',
    text: 'Literacy classes for out-of-school girls and women, run twice a year in TCF schools after hours.',
    fact: '336,720 learners taught · 4,801 centres · UNESCO Confucius Prize for Literacy 2017',
    src: 'tcfCommunity', url: 'https://www.tcf.org.pk/community-programmes/',
  },
  {
    name: 'Aab-e-Rehmat', kicker: 'Clean drinking water',
    text: 'Water filtration plants at TCF schools that serve the whole neighbourhood, not just students.',
    fact: '86 filtration plants · 123,940 beneficiaries per day',
    src: 'tcfCommunity', url: 'https://www.tcf.org.pk/community-programmes/',
  },
  {
    name: 'TCF College', kicker: 'Intermediate · since 2016',
    text: 'A Karachi college that bridges TCF school graduates to university, with most students on scholarships.',
    fact: 'Pilot launched May 2016 · over 90% of students on scholarships (2018)',
    src: 'dawnCollege', url: 'https://dawn.com/news/1386507/programme-to-prepare-students-for-tertiary-education-jobs-launched',
  },
  {
    name: 'Government Schools Program', kicker: 'Adoption · since 2016',
    text: 'TCF took over operations of government schools to raise their quality, mostly in Punjab.',
    fact: '274 adopted government schools, 256 of them in Punjab',
    src: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Citizens_Foundation',
  },
  {
    name: 'Vocational Training', kicker: 'Since 2015',
    text: 'A four-month fashion design course covering tailoring, embroidery and entrepreneurship for women.',
    fact: 'Over 5,270 women trained across 28 centres in 11 districts',
    src: 'tcfCommunity', url: 'https://www.tcf.org.pk/community-programmes/',
  },
];

export const CONTACT = {
  phone: '0800-00823',
  phoneHref: 'tel:080000823',
  phoneHours: 'Toll-free in Pakistan, Mon–Fri 9:00 AM–5:30 PM PKT',
  email: 'info@tcf.org.pk',
  website: 'tcf.org.pk',
  websiteUrl: 'https://www.tcf.org.pk/',
  city: 'Karachi, Pakistan',
  address: 'Plot No. 20, Sector 14, near Brookes Chowrangi, Korangi Industrial Area, Karachi 74900',
};

export const DONATE = {
  officialUrl: 'https://www.tcf.org.pk/donate/',
  // Causes, frequencies and preset amounts exactly as offered on tcf.org.pk/donate (checked Dec 2026).
  causes: [
    { id: 'general', name: 'General Education', note: 'Supports TCF’s general education fund.' },
    { id: 'classroom', name: 'Support a Classroom', note: 'Helps keep a whole classroom running.' },
    { id: 'child', name: 'Educate a Child', note: 'Helps a child stay in school.' },
    { id: 'k10', name: 'Support a Child: KG to Matric', note: 'Backs one child’s full school journey.' },
  ],
  presets: [2000, 5000, 10000, 15000, 20000],
  // TCF Pakistan does not publish PKR costs; TCF UK publishes these GBP figures on tcf-uk.org.
  ukReference: [
    { gbp: 120, text: 'educates one child for a year' },
    { gbp: 3200, text: 'supports a classroom for a year' },
    { gbp: 19000, text: 'keeps a school open all year' },
  ],
  chapters: [
    { name: 'TCF UK', url: 'https://www.tcf-uk.org/donate' },
    { name: 'TCF USA', url: 'https://www.tcfusa.org/donation-online/' },
    { name: 'TCF Canada', url: 'https://www.tcfcanada.org/donate' },
    { name: 'All chapters (contact page)', url: 'https://www.tcf.org.pk/contact-us/' },
  ],
};

export const INVOLVED: { name: string; text: string; url: string }[] = [
  { name: 'TCF Rahbar', text: 'Youth mentorship: volunteers (23+) mentor grade 8–9 TCF students over six Saturdays.', url: 'https://www.tcf.org.pk/volunteer-programmes/' },
  { name: 'Baghbaan Ambassadors', text: 'Raise awareness about out-of-school children and fundraise for TCF.', url: 'https://www.tcf.org.pk/volunteer-programmes/baghbaan-ambassador-programme/' },
  { name: 'Summer Internship (BSIP)', text: 'A 6–8 week awareness and fundraising internship for students aged 15–25.', url: 'https://www.tcf.org.pk/baghbaan-summer-internship-programme-bsip/' },
  { name: 'Fundraise for TCF', text: 'Start your own fundraising page on TCF’s official platform.', url: 'https://fundraise.tcfglobal.org/' },
  { name: 'Careers at TCF', text: 'Teaching and office roles across Pakistan.', url: 'https://careers.tcf.org.pk/' },
];

export const TIMELINE: { year: string; title: string; text: string; src: SourceKey }[] = [
  { year: '1995', title: 'Six citizens, one idea', text: 'Founded in Karachi by Mushtaq Chhapra, Ateed Riaz, Ahsan M. Saleem, Hamid Jafar, Rashid Abdulla and Arshad Abdulla.', src: 'ssir' },
  { year: '1996', title: 'The first five schools', text: 'Five schools open in Karachi’s katchi abadis, built with the founders’ own money. About 800 children enrol.', src: 'ssir' },
  { year: '2004–05', title: 'Aagahi begins', text: 'Adult literacy classes for out-of-school girls and women start in TCF schools.', src: 'tcfCommunity' },
  { year: '2014', title: 'Ramon Magsaysay Award', text: 'TCF is honoured with what is often called Asia’s Nobel Prize.', src: 'rmaward' },
  { year: '2016', title: 'TCF College & government schools', text: 'A college pilot launches in Karachi, and TCF starts running adopted government schools.', src: 'dawnCollege' },
  { year: '2017', title: 'UNESCO Confucius Prize', text: 'Aagahi wins the UNESCO Confucius Prize for Literacy.', src: 'tcfCommunity' },
  { year: 'Today', title: '2,342 school units', text: '343,000 students across Sindh, Punjab, KP, Balochistan and AJK.', src: 'tcfHome' },
];
