// Official TCF videos about students and alumni, from TCF's YouTube channel
// (youtube.com/@TheCitizensFoundation, linked from tcf.org.pk). Checked 9 Dec 2026.
// No Instagram reel from @tcfpak could be confirmed, so these are YouTube videos.
// Embeds use youtube-nocookie.com and only load after a click.

export interface Video {
  id: string; // YouTube video ID
  title: string;
  tag: string;
}

export const VIDEOS: Video[] = [
  { id: 'MkG9Mc5yCXA', title: 'Different Faces of Success', tag: 'TCF alumni' },
  { id: 'mPAQ_M6LHuI', title: 'From Orangi Town to Whitman College & Oxford', tag: 'Kainat Ansari' },
  { id: '0Ncd8MOS7Ko', title: 'The Bridge to Tertiary Education', tag: 'TCF College' },
];

export const CHANNEL_URL = 'https://www.youtube.com/@TheCitizensFoundation';
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
