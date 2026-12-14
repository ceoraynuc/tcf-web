import { useRef } from 'react';
import { RAYYAN } from '../data/story/rayyan';
import { STORIES } from '../data/stories';
import { play } from '../lib/sound';
import { Arrow, ExtIcon } from './Brand';

const ART = ['linear-gradient(140deg,#1d8a52,#0a3d26)', 'linear-gradient(140deg,#f2c230,#c9800f)', 'linear-gradient(140deg,#4fb3c7,#1b6c82)'];
const initials = (n: string) => n.split(' ').map((w) => w[0]).join('').slice(0, 2);

export default function Stories() {
  const rail = useRef<HTMLDivElement>(null);
  const move = (dir: number) => {
    const r = rail.current!;
    const card = r.querySelector('.qcard') as HTMLElement | null;
    r.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 16), behavior: 'smooth' });
    play('tick');
  };

  return (
    <section className="stories" id="stories" aria-labelledby="stories-title">
      <div className="container">
        <p className="kicker"><span className="mono">06</span> Stories</p>
        <h2 id="stories-title" className="h2">From TCF to <em className="serif">university.</em></h2>

        <article className="featured" aria-labelledby="featured-name">
          <div className="featured__top">
            <span className="featured__avatar serif" aria-hidden="true">RA</span>
            <div>
              <p className="mono dim">Featured alumnus</p>
              <h3 id="featured-name" className="h3">{RAYYAN.name}</h3>
              <p className="dim">{RAYYAN.role}</p>
            </div>
          </div>
          <p className="featured__summary">{RAYYAN.summary}</p>
          {RAYYAN.quote && <blockquote className="serif">“{RAYYAN.quote}”</blockquote>}
          <ol className="journey">
            {RAYYAN.journey.map((j, i) => (
              <li key={j.step}>
                <span className="journey__dot" aria-hidden="true" />
                <span className="mono dim">Step 0{i + 1}</span>
                <strong>{j.step}</strong>
                <span className="dim">{j.detail}</span>
              </li>
            ))}
          </ol>
          <p className="chips-row chips-row--label"><span className="mono dim">University offers</span>{RAYYAN.offers.map((o) => <span className="chip-static" key={o}>{o}</span>)}</p>
        </article>

        <div className="rail-head">
          <p className="mono dim">Published by TCF</p>
          <div className="rail-btns">
            <button type="button" className="circle" onClick={() => move(-1)} aria-label="Previous story">←</button>
            <button type="button" className="circle" onClick={() => move(1)} aria-label="Next story">→</button>
          </div>
        </div>
        <div className="rail" ref={rail} tabIndex={0} aria-label="Alumni stories">
          {STORIES.map((s, i) => (
            <article className="qcard" key={s.name}>
              <span className="qcard__mark serif" aria-hidden="true">“</span>
              <p className="qcard__headline">{s.headline}</p>
              <p className="dim">{s.text}</p>
              {s.quote && <blockquote className="serif">“{s.quote}”</blockquote>}
              <div className="qcard__who">
                <span className="qcard__avatar" style={{ background: ART[i % ART.length] }} aria-hidden="true">{initials(s.name)}</span>
                <span><strong>{s.name}</strong><span className="tiny dim">{s.from}</span></span>
              </div>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">Read on tcf.org.pk <ExtIcon /></a>
            </article>
          ))}
          <a className="qcard qcard--more" href="https://www.tcf.org.pk/success-stories/" target="_blank" rel="noopener noreferrer">
            <span className="h3">More <em className="serif">stories</em></span>
            <span className="pill pill--green">tcf.org.pk <Arrow /></span>
          </a>
        </div>
        <p className="tiny dim">Short summaries of stories published on tcf.org.pk. Illustrations are original; no photos are used.</p>
      </div>
    </section>
  );
}
