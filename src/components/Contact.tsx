import { useState } from 'react';
import { CONTACT, SOURCES } from '../data/site';
import { play } from '../lib/sound';
import { Arrow, ExtIcon, Mark } from './Brand';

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
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('General question');
  const [msg, setMsg] = useState('');

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${topic}${name ? ` — from ${name}` : ''}`;
    const body = `${msg}\n\n${name ? `— ${name}` : ''}`;
    play('pop');
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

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
          <div><span className="col__label">Call</span><a href={CONTACT.phoneHref}>{CONTACT.phone}</a><span className="tiny muted">{CONTACT.phoneHours}</span></div>
          <div><span className="col__label">Email</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
          <div><span className="col__label">Website</span><a href={CONTACT.websiteUrl} target="_blank" rel="noopener noreferrer">{CONTACT.website} <ExtIcon /></a></div>
          <div><span className="col__label">City</span><span>{CONTACT.city}</span><span className="tiny muted">{CONTACT.address}</span></div>
        </div>
        <p className="tiny muted">TCF’s publicly listed contact details, from <a href={SOURCES.tcfContact.url} target="_blank" rel="noopener noreferrer">tcf.org.pk/contact-us</a>. This concept site doesn’t answer messages — TCF does.</p>

        <form className="cform" onSubmit={send} aria-labelledby="cform-title">
          <h3 id="cform-title" className="h3">Write to <em className="serif">TCF</em></h3>
          <p className="tiny muted">This form opens your own email app with a message to {CONTACT.email}. Nothing is sent from this site.</p>
          <div className="cform__row">
            <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label>Topic
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option>General question</option>
                <option>Volunteering</option>
                <option>Donations</option>
                <option>Alumni</option>
              </select>
            </label>
          </div>
          <label>Message<textarea required rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
          <button type="submit" className="pill pill--green pill--lg">Open in my email app <Arrow /></button>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="container">
        <div className="footer__top">
          <div>
            <h2 id="footer-title" className="sr-only">About this site</h2>
            <Mark size={40} />
            <p className="footer__notice">Unofficial student concept by Rayyan Ahmed — not affiliated with The Citizens Foundation. Visit <a href="https://www.tcf.org.pk/" target="_blank" rel="noopener noreferrer">tcf.org.pk</a>.</p>
            <a className="pill pill--sun" href="https://www.tcf.org.pk/donate/" target="_blank" rel="noopener noreferrer">Donate on tcf.org.pk <ExtIcon /></a>
          </div>
          <nav aria-label="Footer">
            <a href="#about">Our story</a><a href="#five-cs">5Cs</a><a href="#aliph">ALIPH</a><a href="#campuses">Campuses</a>
            <a href="#stories">Stories</a><a href="#involved">Get involved</a><a href="#donate">Donate</a><a href="#contact">Contact</a>
          </nav>
          <div>
            <details className="sources" id="sources">
              <summary>Sources</summary>
              <ul>
                {Object.values(SOURCES).map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
                <li><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth (map outlines, public domain)</a></li>
              </ul>
              <p className="tiny">Full list with every figure: SOURCES.md in the project repository.</p>
            </details>
          </div>
        </div>
        <div className="giant" aria-hidden="true">
          <span>T</span><span className="giant__c" /><span>F</span>
        </div>
        <div className="footer__bottom">
          <span>A student tribute · 2026</span>
          <span>Made by Rayyan Ahmed, TCF alumnus</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
