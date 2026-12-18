import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons.jsx';

// Full-screen hero slider: it fits one screen, changes dish by itself every few seconds (pauses on hover, touch or a hidden tab),
// and can be moved with the dots, arrows, keyboard, swipe or mouse-drag. The page scrolls normally. Clicking the dish adds it to the order.
const DELAY = 5200;
export default function HeroSlider({ dishes, onAdd }) {
  const n = dishes.length;
  const [i, setI] = useState(0), [hold, setHold] = useState(false);
  const drag = useRef({ on: false, x: 0 });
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

  const down = (e) => { if (e.target.closest('button, a')) return; drag.current = { on: true, x: e.clientX }; };
  const up = (e) => { const d = drag.current; if (!d.on) return; d.on = false; const dx = e.clientX - d.x; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); };
  const key = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); } };

  return (
    <section className="hx hx-auto" style={{ '--n': n }} aria-roledescription="carousel" aria-label="Featured dishes" onKeyDown={key}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onTouchStart={() => setHold(true)} onTouchEnd={() => setHold(false)}>
      <div className="hx-stage" style={{ '--f': 0.5 }} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { drag.current.on = false; }}>
        {dishes.map((d, k) => (
          <div key={d.slug} className={'hx-slide' + (k === i ? ' on' : k === (i - 1 + n) % n ? ' past' : ' next')} style={{ '--c': d.color }} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}: ${d.name}`} aria-hidden={k !== i}>
            <span className="hx-name" aria-hidden="true">{d.name}</span>
            <button type="button" className="hx-pic" tabIndex={k === i ? 0 : -1} onClick={(e) => { onAdd(d, e.currentTarget.querySelector('img')); }} aria-label={`Add ${d.name} to your order`}>
              <img src={`/assets/img/${d.img}.webp`} alt="" width={d.w} height={d.h} draggable="false" fetchpriority={k === 0 ? 'high' : undefined} loading={k === 0 ? 'eager' : 'lazy'} decoding="async" />
            </button>
            <button type="button" className="hx-add" tabIndex={k === i ? 0 : -1} onClick={(e) => onAdd(d, e.currentTarget.parentElement.querySelector('.hx-pic img'))}><span className="hx-plus" aria-hidden="true">+</span>Add {d.name}</button>
          </div>))}
        <div className="hx-ui">
          <ol className="hx-dots" aria-label="Choose a dish">
            {dishes.map((d, k) => <li key={d.slug}><button type="button" className={k === i ? 'on' : ''} aria-label={d.name} aria-current={k === i} onClick={() => go(k)}><span className={k === i && !hold && !reduce ? 'run' : ''} style={{ transform: k === i && (hold || reduce) ? 'scaleX(1)' : undefined, animationDuration: DELAY + 'ms' }} /></button></li>)}
          </ol>
          <div className="hx-arrows"><button type="button" aria-label="Previous dish" onClick={() => go(i - 1)}><span style={{ display: 'grid', transform: 'scaleX(-1)' }}>{Icon.arrow}</span></button><button type="button" aria-label="Next dish" onClick={() => go(i + 1)}>{Icon.arrow}</button></div>
        </div>
      </div>
    </section>
  );
}
