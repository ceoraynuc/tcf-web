// Where TCF works across Pakistan, by district. Checked 14 Dec 2026.
// Schools: the "City/District" filter on tcf.org.pk/our-schools, with its campus counts.
// Water plants and vocational training: the district lists on tcf.org.pk/community-programmes.
// Offices: tcf.org.pk/contact-us. College: TCF College, Karachi.
// District names are matched to geoBoundaries (public domain) district names in scripts/gen-pakmap.ts.

export const SCHOOL_DISTRICTS: Record<string, number> = {
  Karachi: 202, Chakwal: 68, Narowal: 66, Kasur: 53, Lahore: 53, Rawalpindi: 40, Faisalabad: 35, Attock: 31,
  Mansehra: 27, Thatta: 26, Lasbela: 25, Muzaffargarh: 23, Khanewal: 18, Khairpur: 17, Khushab: 16, Vehari: 14,
  'Kambar Shahdadkot': 13, Nowshera: 12, Mianwali: 12, Sheikhupura: 12, Tharparkar: 12, Hyderabad: 11, Dadu: 10,
  Badin: 9, Jacobabad: 9, Gwadar: 8, Jamshoro: 8, Gujranwala: 7, Quetta: 6, Bahawalpur: 6, Muzaffarabad: 5,
  Swabi: 5, Larkana: 5, Sukkur: 5, Islamabad: 5, Nasirabad: 4, Ghotki: 4, Batagram: 3, Sanghar: 3, Jhelum: 3,
  Lodhran: 3, Jaffarabad: 2, Bagh: 1, Poonch: 1, Peshawar: 1, Karak: 1, 'Umar Kot': 1,
};

export const WATER_DISTRICTS = ['Lahore', 'Sheikhupura', 'Kasur', 'Sargodha', 'Muzaffargarh', 'Narowal', 'Mianwali', 'Naushehro Feroze', 'Dadu', 'Lasbela', 'Karachi'];

// "Jaranwala" (listed by TCF) is a tehsil of Faisalabad district.
export const TRAINING_DISTRICTS = ['Muzaffarabad', 'Islamabad', 'Mianwali', 'Gujranwala', 'Khushab', 'Sargodha', 'Lahore', 'Kasur', 'Jhang', 'Jaranwala', 'Karachi'];

export const OFFICES: { name: string; lat: number; lng: number }[] = [
  { name: 'Head office · Karachi', lat: 24.8345, lng: 67.0996 },
  { name: 'Lahore office', lat: 31.47, lng: 74.45 },
  { name: 'Islamabad regional office · Rawalpindi', lat: 33.56, lng: 73.11 },
];
export const COLLEGE = { name: 'TCF College · Karachi', lat: 24.8361, lng: 67.0783 };

export const PK_SOURCES = {
  schools: 'https://www.tcf.org.pk/our-schools/',
  community: 'https://www.tcf.org.pk/community-programmes/',
  contact: 'https://www.tcf.org.pk/contact-us/',
};
