import { useEffect, useRef, useState } from 'react';
import { Arrow, Wordmark } from './Brand';
import { play, setSound, useSound } from '../lib/sound';

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'five-cs', label: '5Cs' },
  { id: 'aliph', label: 'ALIPH' },
  { id: 'campuses', label: 'Campuses' },
  { id: 'stories', label: 'Stories' },
  { id: 'donate', label: 'Donate' },
];

function SoundPill() {
  const on = useSound();
  return (
    <button type="button" className={`pill pill--sound ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => setSound(!on)}>
      <span className="bars" aria-hidden="true"><i /><i /><i /><i /></span>
      Sound <span className="dim">{on ? 'on' : 'off'}</span>
    </button>
  );
}

export default function TopBar() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); menuBtn.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="topbar__inner">
        <a href="#top" className="topbar__brand" aria-label="TCF student concept — back to top"><Wordmark /></a>
        <nav className="topbar__nav" aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined} onClick={() => play('tick')}>{n.label}</a>
          ))}
        </nav>
        <div className="topbar__actions">
          <SoundPill />
          <a href="#donate" className="pill pill--green" onClick={() => play('pop')}>Donate <Arrow /></a>
          <button
            ref={menuBtn}
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => { setOpen(!open); play('tick'); }}
          >
            <span /><span />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          {[...NAV, { id: 'contact', label: 'Contact' }].map((n, i) => (
            <a key={n.id} ref={i === 0 ? firstLink : undefined} href={`#${n.id}`} onClick={() => setOpen(false)}>
              <span className="mono">0{i + 1}</span>{n.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <SoundPill />
          <p className="tiny dim">Unofficial student concept — not affiliated with TCF.</p>
        </div>
      </div>
    </header>
  );
}
