import { lazy, Suspense } from 'react';
import { Arrow } from './Brand';
import { VISION } from '../data/site';
import { play } from '../lib/sound';

const HeroBook = lazy(() => import('./HeroBook'));

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="kicker reveal"><span className="kicker__dot" />Pakistan · Since 1995</p>
        <h1 id="hero-title" className="hero__title">
          <span className="line"><span>Agents of</span></span>
          <span className="line"><span>positive <em className="serif">change.</em></span></span>
        </h1>
        <p className="mono-row reveal"><span>Schools</span><i /><span>Colleges</span><i /><span>Literacy</span><i /><span>Clean water</span></p>
        <p className="hero__lead reveal">
          The Citizens Foundation’s vision is <q>{VISION}</q> This tribute is made by one of its students.
        </p>
        <div className="hero__ctas reveal">
          <a className="pill pill--green pill--lg" href="#donate" onClick={() => play('pop')}>Donate <Arrow /></a>
          <a className="pill pill--ghost pill--lg" href="#campuses" onClick={() => play('tick')}>Find a campus <Arrow /></a>
        </div>
      </div>
      <div className="hero__object">
        <Suspense fallback={<div className="book"><div className="book__plate" /></div>}><HeroBook /></Suspense>
      </div>
      <p className="hero__scroll mono" aria-hidden="true">Scroll to explore</p>
    </section>
  );
}
