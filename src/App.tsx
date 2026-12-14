import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TopBar from './components/TopBar';
import Hero from './components/Hero';
import Ring from './components/Ring';
import Aliph from './components/Aliph';
import About from './components/About';
import Intro from './components/Intro';
import Marquee from './components/Marquee';
import Programs from './components/Programs';
import Wipe from './components/Wipe';
import Locations from './components/Locations';
import Stories from './components/Stories';
import Donate, { GetInvolved } from './components/Donate';
import Contact, { Footer } from './components/Contact';
import { setLenis, scrollToEl } from './lib/scroll';
import { prefersReducedMotion } from './lib/sound';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.12 });
      setLenis(lenis);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // in-page links: smooth scroll + move focus for keyboard / screen reader users
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href')!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      if (id === 'top') { lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }); }
      else scrollToEl(el);
      history.replaceState(null, '', `#${id}`);
      el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);

    const ctx = gsap.context(() => {
      if (reduced) return;
      const d0 = document.body.classList.contains('intro-on') ? 1.8 : 0;
      gsap.from('.hero__title .line > span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.09, delay: d0 + 0.1 });
      gsap.from('.hero .reveal', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: d0 + 0.4 });
      gsap.from('.hero__object', { scale: 0.9, opacity: 0, duration: 1.4, ease: 'power3.out', delay: d0 + 0.2 });
      gsap.utils.toArray<HTMLElement>('main section:not(.hero) .h2').forEach((h) => {
        gsap.from(h, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
      });
      gsap.utils.toArray<HTMLElement>('.icard, .bento__card, .place, .cols > div, .timeline__item, .vm__card, .stat').forEach((el) => {
        gsap.from(el, { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
      });
      gsap.fromTo('.timeline', { '--line': 0 }, { '--line': 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true } });
      gsap.to('.giant', { scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true }, letterSpacing: '0.02em', yPercent: -6 });
    });

    // honour a #hash on first load
    if (location.hash.length > 1) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => scrollToEl(el), 300);
    }
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    // when content above changes height (map filters, donate steps), recompute trigger positions
    let lastH = document.body.scrollHeight;
    let t: number | undefined;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h;
      clearTimeout(t);
      t = window.setTimeout(() => { ScrollTrigger.refresh(); lastH = document.body.scrollHeight; }, 150);
    });
    ro.observe(document.body);

    return () => {
      ro.disconnect();
      clearTimeout(t);
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', refresh);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <>
      <Intro />
      <a className="skip" href="#main">Skip to content</a>
      <div className="concept-strip" role="note">
        Unofficial student concept by Rayyan Ahmed — not affiliated with The Citizens Foundation. Visit <a href="https://www.tcf.org.pk/" target="_blank" rel="noopener noreferrer">tcf.org.pk</a>
      </div>
      <TopBar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Wipe />
        <Programs />
        <Ring />
        <Aliph />
        <Locations />
        <Stories />
        <GetInvolved />
        <Donate />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
