// Other alumni stories — only real stories published by TCF, each with its link.
// The text is a short paraphrase of the TCF article; quotes are copied exactly.

export interface Story {
  name: string;
  from: string;
  headline: string;
  text: string;
  quote?: string;
  url: string;
}

export const STORIES: Story[] = [
  {
    name: 'Kainat Ansari',
    from: 'Orangi Town, Karachi',
    headline: 'TCF alumna → Harvard Graduate School of Education',
    text: 'Kainat rose to the top of her class at TCF and was accepted to the Harvard Graduate School of Education.',
    quote: 'Getting in was beyond what my parents or I ever imagined.',
    url: 'https://www.tcf.org.pk/tcf-alumna-kainat-makes-it-to-harvard/',
  },
  {
    name: 'Asad',
    from: 'Khuda ki Basti, Karachi',
    headline: 'Fruit-seller’s son → GIKI graduate',
    text: 'Asad studied at a TCF school and college, graduated from GIKI and was set to start his first job at a software company.',
    url: 'https://www.tcf.org.pk/fruit-sellers-son-tcf-alumnus-graduates-from-giki/',
  },
  {
    name: 'Iram',
    from: 'Kalabagh, Punjab',
    headline: 'TCF alumna → Motorway Police officer',
    text: 'Iram studied at the TCF school near her home and became a junior patrol officer with the National Highways and Motorway Police.',
    url: 'https://www.tcf.org.pk/tcf-alumna-iram-a-policewoman-chosetochallenge/',
  },
];
