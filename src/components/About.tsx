import { MISSION, SOURCES, TIMELINE, VISION } from '../data/site';

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__intro">
          <p className="kicker"><span className="mono">01</span> Our story</p>
          <h2 id="about-title" className="h2">Six citizens, <em className="serif">one idea.</em></h2>
          <div className="vm">
            <div className="vm__card">
              <span className="mono dim">Vision</span>
              <p>{VISION}</p>
            </div>
            <div className="vm__card vm__card--green">
              <span className="mono">Mission</span>
              <p>{MISSION}</p>
            </div>
          </div>
          <p className="tiny dim">Vision and mission from <a href={SOURCES.tcfHome.url} target="_blank" rel="noopener noreferrer">tcf.org.pk</a>.</p>
        </div>
        <ol className="timeline">
          {TIMELINE.map((t) => (
            <li key={t.year} className="timeline__item">
              <span className="timeline__year mono">{t.year}</span>
              <strong>{t.title}</strong>
              <p>{t.text}</p>
              <a className="tiny dim" href={SOURCES[t.src].url} target="_blank" rel="noopener noreferrer">Source: {SOURCES[t.src].label.split(' — ')[0].split(',')[0]}</a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
