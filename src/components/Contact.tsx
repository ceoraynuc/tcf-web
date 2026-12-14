import { useState } from 'react';
import { CONTACT, SOURCES } from '../data/site';
import { play } from '../lib/sound';
import { ExtIcon, LOGO_LIGHT_SRC } from './Brand';

function CopyPill({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      t.remove();
    }
    setDone(true); play('pop');
    setTimeout(() => setDone(false), 1800);
  };
  return (
    <button type="button" className="pill pill--outline pill--sm" onClick={copy}>
      <span aria-live="polite">{done ? 'Copied ✓' : label}</span>
    </button>
  );
}

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <p className="kicker"><span className="mono">09</span> Contact</p>
        <h2 id="contact-title" className="h2">Say <em className="serif">hello.</em></h2>
        <a className="contact__big" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
        <div className="contact__copy">
          <CopyPill text={CONTACT.phone} label="Copy the number" />
          <CopyPill text={CONTACT.email} label="Copy the email" />
        </div>
        <div className="cols">
          <div><span className="col__label">Call</span><a href={CONTACT.phoneHref}>{CONTACT.phone}</a><span className="tiny muted">Toll-free · Mon–Fri</span></div>
          <div><span className="col__label">Email</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
          <div><span className="col__label">Website</span><a href={CONTACT.websiteUrl} target="_blank" rel="noopener noreferrer">{CONTACT.website} <ExtIcon /></a></div>
          <div><span className="col__label">City</span><span>{CONTACT.city}</span></div>
        </div>
        <a className="tiny muted" href={SOURCES.tcfContact.url} target="_blank" rel="noopener noreferrer">Source: tcf.org.pk/contact-us ↗</a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="footer__rule" aria-hidden="true"><span className="footer__dot" /><span className="footer__ring" /></div>
      <div className="container footer__top">
        <h2 id="footer-title" className="sr-only">About this site</h2>
        <img className="footer__logo" src={LOGO_LIGHT_SRC} alt="The Citizens Foundation" width={260} height={100} />
        <nav aria-label="Footer">
          <a href="#about">Story</a><a href="#five-cs">5Cs</a><a href="#aliph">ALIPH</a><a href="#campuses">Karachi</a>
          <a href="#stories">Stories</a><a href="#donate">Donate</a><a href="#contact">Contact</a><a href="#top">Top ↑</a>
        </nav>
        <details className="sources" id="sources">
          <summary>Sources</summary>
          <ul>
            {Object.values(SOURCES).map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
            <li><a href="https://www.youtube.com/@TheCitizensFoundation" target="_blank" rel="noopener noreferrer">TCF on YouTube (videos)</a></li>
            <li><a href="https://www.geoboundaries.org/" target="_blank" rel="noopener noreferrer">geoBoundaries (Pakistan districts, public domain)</a></li>
            <li><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors (Karachi map)</a></li>
          </ul>
        </details>
      </div>
      <div className="footer__giant" aria-hidden="true">The Citizens Foundation</div>
      <div className="container footer__bottom">
        <p className="footer__notice">Unofficial student concept by Rayyan Ahmed — not affiliated with The Citizens Foundation. Visit <a href="https://www.tcf.org.pk/" target="_blank" rel="noopener noreferrer">tcf.org.pk</a></p>
        <span>© 2026 · A student tribute</span>
      </div>
    </footer>
  );
}
