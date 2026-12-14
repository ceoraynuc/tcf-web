import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RAYYAN } from '../data/story/rayyan';
import { STORIES } from '../data/stories';
import { CHANNEL_URL, VIDEOS, watchUrl, type Video } from '../data/videos';
import { play, prefersReducedMotion } from '../lib/sound';
import { ExtIcon } from './Brand';

function VideoCard({ v, dragged }: { v: Video; dragged: () => boolean }) {
  const [on, setOn] = useState(false);
  return (
    <article className="reel reel--video">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
          title={v.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="reel__poster" onClick={() => { if (!dragged()) { setOn(true); play('pop'); } }} aria-label={`Play video: ${v.title}`}>
          <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" draggable={false} onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          <span className="reel__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
        </button>
      )}
      <div className="reel__foot">
        <span className="mono reel__tag">{v.tag}</span>
        <strong>{v.title}</strong>
        <a className="link link--light" href={watchUrl(v.id)} target="_blank" rel="noopener noreferrer">YouTube <ExtIcon /></a>
      </div>
    </article>
  );
}

export default function Stories() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, down: false, startX: 0, startOff: 0, moved: 0 });
  const scrollX = useRef(0);

  useEffect(() => {
    const sec = section.current!, tr = track.current!;
    const reduced = prefersReducedMotion();
    const range = () => Math.max(0, tr.scrollWidth - sec.clientWidth + 48);
    const st = ScrollTrigger.create({
      trigger: sec, start: 'top bottom', end: 'bottom top',
      onUpdate: (s) => { scrollX.current = reduced ? 0 : -s.progress * range() * 0.55; },
    });
    let raf = 0, cur = 0, visible = false;
    const cards = () => Array.from(tr.children) as HTMLElement[];
    const tick = () => {
      const target = Math.max(-range(), Math.min(40, scrollX.current + drag.current.x));
      cur += (target - cur) * (reduced ? 1 : 0.12);
      tr.style.transform = `translate3d(${cur.toFixed(1)}px,0,0)`;
      if (!reduced) {
        const mid = window.innerWidth / 2;
        cards().forEach((c, i) => {
          const r = c.getBoundingClientRect();
          const d = (r.left + r.width / 2 - mid) / window.innerWidth; // -1..1
          const tilt = i % 2 ? 1 : -1;
          c.style.transform = `perspective(1100px) rotateY(${(-d * 28).toFixed(2)}deg) rotateZ(${(tilt * 3 + d * 4).toFixed(2)}deg) translateY(${(Math.abs(d) * 46).toFixed(1)}px) translateZ(${(-Math.abs(d) * 120).toFixed(1)}px)`;
        });
      }
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(tick); });
    io.observe(sec);
    return () => { st.kill(); io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const down = (e: React.PointerEvent) => {
    const d = drag.current;
    d.down = true; d.startX = e.clientX; d.startOff = d.x; d.moved = 0;
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.startX;
    d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved > 6) (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    d.x = d.startOff + dx * 1.2;
  };
  const up = () => { drag.current.down = false; };
  const dragged = () => drag.current.moved > 6;
  const nudge = (dir: number) => { drag.current.x -= dir * 320; play('tick'); };

  const textCards = STORIES.map((s) => (
    <article className="reel reel--text" key={s.name}>
      <span className="mono reel__tag">{s.from}</span>
      <p className="reel__headline">{s.headline}</p>
      <strong>{s.name}</strong>
      <a className="link link--light" href={s.url} target="_blank" rel="noopener noreferrer" onClick={(e) => dragged() && e.preventDefault()}>tcf.org.pk <ExtIcon /></a>
    </article>
  ));
  const videoCards = VIDEOS.map((v) => <VideoCard key={v.id} v={v} dragged={dragged} />);
  const mixed: JSX.Element[] = [];
  for (let i = 0; i < Math.max(videoCards.length, textCards.length); i++) {
    if (videoCards[i]) mixed.push(videoCards[i]);
    if (textCards[i]) mixed.push(textCards[i]);
  }

  return (
    <section className="dark stories" id="stories" ref={section} aria-labelledby="stories-title">
      <div className="container stories__head">
        <div>
          <p className="kicker kicker--light"><span className="mono">06</span> Stories</p>
          <h2 id="stories-title" className="h2">Stay in the <em className="serif">story.</em></h2>
        </div>
        <div className="stories__actions">
          <button type="button" className="circle circle--dark" onClick={() => nudge(-1)} aria-label="Previous">←</button>
          <button type="button" className="circle circle--dark" onClick={() => nudge(1)} aria-label="Next">→</button>
          <a className="pill pill--sun" href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">TCF on YouTube <ExtIcon /></a>
        </div>
      </div>
      <div className="reels" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}>
        <div className="reels__track" ref={track}>
          <article className="reel reel--rayyan" aria-labelledby="rayyan-name">
            <span className="mono reel__tag">Featured · alumnus</span>
            <span className="reel__mono serif" aria-hidden="true">RA</span>
            <strong id="rayyan-name" className="reel__name">{RAYYAN.name}</strong>
            <ol className="reel__journey">
              {RAYYAN.journey.map((j) => <li key={j.step}><b>{j.step}</b><span>{j.detail.split(' — ')[0]}</span></li>)}
            </ol>
            {RAYYAN.quote && <blockquote className="serif">“{RAYYAN.quote}”</blockquote>}
          </article>
          {mixed}
        </div>
      </div>
      <p className="container tiny stories__note">Official TCF YouTube videos (no Instagram reel could be confirmed). Videos load only when you press play.</p>
    </section>
  );
}
