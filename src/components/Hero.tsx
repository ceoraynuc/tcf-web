import { Arrow } from './Brand';
import { play } from '../lib/sound';

import PakistanMap from './PakistanMap';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="kicker reveal"><span className="kicker__dot" />Pakistan · Since 1995</p>
        <h1 id="hero-title" className="hero__title">
          <span className="line"><span>Agents of</span></span>
          <span className="line"><span>positive <em className="serif">change.</em></span></span>
        </h1>
        <p className="hero__lead reveal">A tribute to The Citizens Foundation, by one of its students.</p>
        <div className="hero__ctas reveal">
          <a className="pill pill--green pill--lg" href="#donate" onClick={() => play('pop')}>Donate <Arrow /></a>
          <a className="pill pill--ghost pill--lg" href="#campuses" onClick={() => play('tick')}>Karachi map <Arrow /></a>
        </div>
      </div>
      <div className="hero__object">
        <PakistanMap />
      </div>
    </section>
  );
}
