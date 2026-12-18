import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons.jsx';

// Hero carousel: three dishes on screen (the middle one is big, the two beside it peek in), full-screen.
// Move the mouse to the left or right of the banner and an arrow follows it; click to go that way. Swipe works on touch.
// Only the "Add" button adds a dish to the order; clicking the picture never does.
const DELAY = 5600;
export default function HeroSlider({ dishes, onAdd }) {
  const n = dishes.length;
  const [i, setI] = useState(0), [hold, setHold] = useState(false), [zone, setZone] = useState(null);
  const stage = useRef(null), cur = useRef(null), drag = useRef({ on: false, x: 0, moved: false }), raf = useRef(0);
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (k) => setI(((k % n) + n) % n);

  useEffect(() => {
    if (reduce || hold || n < 2) return undefined;
    const t = setTimeout(() => setI((o) => (o + 1) % n), DELAY);
    return () => clearTimeout(t);
  }, [i, hold, n, reduce]);
  useEffect(() => {
    const v = () => setHold(document.hidden);
    document.addEventListener('visibilitychange', v); return () => document.removeEventListener('visibilitychange', v);
  }, []);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const zoneOf = (x) => { const r = stage.current.getBoundingClientRect(), f = (x - r.left) / r.width; return f < 0.34 ? 'l' : f > 0.66 ? 'r' : null; };
  const move = (e) => {
    if (e.pointerType === 'touch') return;
    const el = stage.current, c = cur.current; if (!el || !c) return;
    const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => { c.style.transform = `translate3d(${x}px, ${y}px, 0)`; });
    const z = e.target.closest('.hx-add') ? null : zoneOf(e.clientX);
    setZone((o) => (o === z ? o : z));
  };
  const down = (e) => { if (e.target.closest('button, a')) return; drag.current = { on: true, x: e.clientX, moved: false }; };
  const up = (e) => { const d = drag.current; if (!d.on) return; d.on = false; const dx = e.clientX - d.x; if (Math.abs(dx) > 50) { d.moved = true; go(i + (dx < 0 ? 1 : -1)); } };
  const click = (e) => {
    if (e.target.closest('.hx-add')) return;
    if (drag.current.moved) { drag.current.moved = false; return; }
    const z = zoneOf(e.clientX); if (z === 'l') go(i - 1); else if (z === 'r') go(i + 1);
  };
  const key = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); } };
  const half = Math.floor(n / 2);
  const cd = dishes[i];

  return (
    <section className="hz" aria-roledescription="carousel" aria-label="Featured dishes. Use the left and right arrow keys to change dish." tabIndex={0} onKeyDown={key}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => { setHold(false); setZone(null); }} onTouchStart={() => setHold(true)} onTouchEnd={() => setHold(false)}>
      <div ref={stage} className={'hz-stage' + (zone ? ' z-' + zone : '')} style={{ '--c': cd.color }} onPointerMove={move} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { drag.current.on = false; }} onClick={click}>
        <span className="hz-name" key={cd.slug} aria-hidden="true">{cd.name}</span>
        {dishes.map((d, k) => {
          const o = ((k - i + n + half) % n) - half, a = Math.abs(o);
          return (
            <div key={d.slug} className={'hz-c a' + Math.min(a, 2) + (o < 0 ? ' neg' : '')} style={{ '--o': o }} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}: ${d.name}`} aria-hidden={k !== i}>
              <img src={`/assets/img/${d.img}.webp`} alt="" width={d.w} height={d.h} draggable="false" fetchpriority={k === 0 ? 'high' : undefined} loading={k < 3 ? 'eager' : 'lazy'} decoding="async" />
            </div>);
        })}
        <button type="button" key={'add' + cd.slug} className="hx-add" onClick={() => onAdd(cd, stage.current.querySelector('.hz-c.a0 img'))}><span className="hx-plus" aria-hidden="true">+</span>Add {cd.name}</button>
        <span ref={cur} className={'hz-cur' + (zone ? ' on ' + zone : '')} aria-hidden="true"><span className="hz-cur-i">{Icon.arrow}</span></span>
      </div>
    </section>
  );
}
