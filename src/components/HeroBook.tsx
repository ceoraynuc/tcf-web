import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { play, prefersReducedMotion } from '../lib/sound';

/**
 * A top-down "open book" whose ink is made of particles. Moving across it
 * swirls the ink; after a moment the particles drift back and re-form the word.
 */
const WORD = 'taleem';

function sampleWord(count: number): Float32Array {
  const c = document.createElement('canvas');
  const W = 600, H = 300;
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = '#000';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = 'italic 190px "Instrument Serif", Georgia, serif';
  g.fillText(WORD, W / 2, H / 2 + 10);
  const data = g.getImageData(0, 0, W, H).data;
  const pts: number[] = [];
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (data[(y * W + x) * 4 + 3] > 128) pts.push(x, y);
  const out = new Float32Array(count * 2);
  const n = pts.length / 2;
  for (let i = 0; i < count; i++) {
    const k = Math.floor(Math.random() * n) * 2;
    // map to [-0.62, 0.62] x [-0.31, 0.31] (scene units, square view of 2x2)
    out[i * 2] = ((pts[k] + Math.random() * 2) / W - 0.5) * 1.24;
    out[i * 2 + 1] = -((pts[k + 1] + Math.random() * 2) / H - 0.5) * 0.62;
  }
  return out;
}

export default function HeroBook() {
  const wrap = useRef<HTMLDivElement>(null);
  const api = useRef<{ reset: () => void } | null>(null);
  const [stirred, setStirred] = useState(false);

  useEffect(() => {
    const el = wrap.current!;
    let disposed = false;
    let raf = 0;
    const reduced = prefersReducedMotion();

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10);
    camera.position.z = 1;

    const COUNT = window.innerWidth < 600 ? 1400 : 2200;
    const pos = new Float32Array(COUNT * 3);
    const vel = new Float32Array(COUNT * 2);
    const col = new Float32Array(COUNT * 3);
    const size = new Float32Array(COUNT);
    let target: Float32Array = new Float32Array(COUNT * 2);
    const ink = new THREE.Color('#0f5a36');
    const red = new THREE.Color('#e9b52f');
    for (let i = 0; i < COUNT; i++) {
      const a = Math.random() * Math.PI * 2, r = 0.2 + Math.random() * 0.6;
      pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.sin(a) * r;
      const c = Math.random() < 0.16 ? red : ink;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      size[i] = 1.6 + Math.random() * 1.8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(size, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: { uScale: { value: 1 } },
      vertexShader: `attribute float size; attribute vec3 color; varying vec3 vColor; uniform float uScale;
        void main(){ vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_PointSize = size * uScale; }`,
      fragmentShader: `varying vec3 vColor; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if(r>0.5) discard; gl_FragColor = vec4(vColor, smoothstep(0.5,0.3,r)*0.92); }`,
    });
    scene.add(new THREE.Points(geo, mat));

    const resize = () => {
      const s = el.clientWidth;
      renderer.setSize(s, s, false);
      renderer.domElement.style.width = renderer.domElement.style.height = '100%';
      mat.uniforms.uScale.value = (s / 520) * Math.min(window.devicePixelRatio, 2);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let spring = 0.02;
    let lastStir = -1e9;
    const pointer = { x: 9, y: 9, dx: 0, dy: 0, active: false };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = -(((e.clientY - r.top) / r.height) * 2 - 1);
      pointer.dx = x - pointer.x; pointer.dy = y - pointer.y;
      pointer.x = x; pointer.y = y; pointer.active = true;
      if (Math.hypot(pointer.dx, pointer.dy) > 0.01) { lastStir = performance.now(); setStirred(true); }
      if (reduced) step(true);
    };
    const onLeave = () => { pointer.active = false; pointer.x = pointer.y = 9; };
    const onDown = (e: PointerEvent) => { onMove(e); play('swish'); swirlBurst(pointer.x, pointer.y); };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointerdown', onDown);

    function swirlBurst(cx: number, cy: number) {
      for (let i = 0; i < COUNT; i++) {
        const dx = pos[i * 3] - cx, dy = pos[i * 3 + 1] - cy;
        const d = Math.hypot(dx, dy) + 0.05;
        if (d < 0.6) { vel[i * 2] += (-dy / d) * 0.03 + dx * 0.02; vel[i * 2 + 1] += (dx / d) * 0.03 + dy * 0.02; }
      }
      lastStir = performance.now();
    }

    function step(force = false) {
      const now = performance.now();
      const calm = now - lastStir > 900; // after a moment, the ink re-forms
      const k = calm ? spring : spring * 0.08;
      for (let i = 0; i < COUNT; i++) {
        const ix = i * 3, iv = i * 2;
        let vx = vel[iv], vy = vel[iv + 1];
        if (pointer.active) {
          const dx = pos[ix] - pointer.x, dy = pos[ix + 1] - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 0.06) {
            const f = (1 - d2 / 0.06) * 0.5;
            vx += (-dy * 0.05 + pointer.dx * 0.6) * f;
            vy += (dx * 0.05 + pointer.dy * 0.6) * f;
          }
        }
        vx += (target[iv] - pos[ix]) * k;
        vy += (target[iv + 1] - pos[ix + 1]) * k;
        vx *= 0.9; vy *= 0.9;
        pos[ix] += vx; pos[ix + 1] += vy;
        // keep the ink inside the page
        const rr = Math.hypot(pos[ix], pos[ix + 1]);
        if (rr > 0.9) { pos[ix] *= 0.9 / rr; pos[ix + 1] *= 0.9 / rr; vx *= -0.3; vy *= -0.3; }
        vel[iv] = vx; vel[iv + 1] = vy;
      }
      pointer.dx *= 0.5; pointer.dy *= 0.5;
      geo.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
      if (force) return;
    }

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const loop = () => { if (disposed) return; if (visible) step(); raf = requestAnimationFrame(loop); };

    const start = async () => {
      try { await document.fonts.load('italic 190px "Instrument Serif"'); } catch { /* fallback font */ }
      if (disposed) return;
      target = sampleWord(COUNT);
      if (reduced) {
        for (let i = 0; i < COUNT; i++) { pos[i * 3] = target[i * 2]; pos[i * 3 + 1] = target[i * 2 + 1]; }
        step(true);
        // only animate while the user interacts
        el.addEventListener('pointermove', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); setTimeout(() => cancelAnimationFrame(raf), 2500); });
      } else loop();
    };
    start();

    api.current = {
      reset: () => {
        spring = 0.06; lastStir = -1e9;
        for (let i = 0; i < COUNT * 2; i++) vel[i] += (Math.random() - 0.5) * 0.04;
        setTimeout(() => { spring = 0.02; }, 900);
        if (reduced) { for (let i = 0; i < COUNT; i++) { pos[i * 3] = target[i * 2]; pos[i * 3 + 1] = target[i * 2 + 1]; } step(true); }
        setStirred(false);
      },
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('pointerdown', onDown);
      geo.dispose(); mat.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="book">
      <div className="book__plate" aria-hidden="true">
        <svg className="book__pages" viewBox="0 0 200 200">
          <path d="M100 52 C 78 44, 52 44, 34 50 L 34 150 C 52 144, 78 144, 100 152 Z" />
          <path d="M100 52 C 122 44, 148 44, 166 50 L 166 150 C 148 144, 122 144, 100 152 Z" />
          <path d="M100 52 L100 152" />
          {[64, 74, 84, 116, 126, 136].map((y) => (
            <g key={y}>
              <path d={`M44 ${y} C 60 ${y - 4}, 80 ${y - 4}, 92 ${y}`} />
              <path d={`M108 ${y} C 120 ${y - 4}, 140 ${y - 4}, 156 ${y}`} />
            </g>
          ))}
        </svg>
      </div>
      <div className="book__canvas" ref={wrap} role="img" aria-label={`An open book whose ink forms the word “${WORD}” (education). Move across it to swirl the ink.`} />
      <div className="book__hint">
        <span>{stirred ? 'The ink finds its way back…' : 'Move across the page to stir it'}</span>
        <button className="pill pill--sm" type="button" onClick={() => { api.current?.reset(); play('pop'); }}>Reset</button>
      </div>
    </div>
  );
}
