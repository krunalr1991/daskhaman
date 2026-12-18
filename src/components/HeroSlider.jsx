import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons.jsx';

// Scroll-driven hero (like the jar slider on agrumeafarm.it): the stage sticks to the screen while the page scrolls past it,
// and each dish rises in, one after another. Native scrolling only. Dots, arrows and mouse-drag just scroll to a dish.
// Clicking the dish (or the button) adds it to the order.
export default function HeroSlider({ dishes, onAdd }) {
  const n = dishes.length;
  const wrap = useRef(null), stage = useRef(null);
  const [i, setI] = useState(0), [p, setP] = useState(0);
  const drag = useRef({ on: false, x: 0, moved: false });
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0; const w = wrap.current, st = stage.current; if (!w || !st) return;
      const r = w.getBoundingClientRect(), range = Math.max(1, r.height - st.offsetHeight);
      const pr = Math.min(1, Math.max(0, -r.top / range)), pos = Math.min(n - 1e-6, pr * n);
      const idx = Math.floor(pos), f = pos - idx;
      st.style.setProperty('--f', f.toFixed(3));
      setI((o) => (o === idx ? o : idx)); setP(pr);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [n]);

  const goTo = (k) => {
    const w = wrap.current, st = stage.current; if (!w || !st) return;
    const kk = Math.max(0, Math.min(n - 1, k)), top = w.getBoundingClientRect().top + scrollY, range = w.offsetHeight - st.offsetHeight;
    scrollTo({ top: top + ((kk + 0.5) / n) * range, behavior: reduce ? 'auto' : 'smooth' });
  };
  const down = (e) => { if (e.target.closest('button, a')) return; drag.current = { on: true, x: e.clientX, moved: false }; };
  const up = (e) => { const d = drag.current; if (!d.on) return; d.on = false; const dx = e.clientX - d.x; if (Math.abs(dx) > 60) { d.moved = true; goTo(i + (dx < 0 ? 1 : -1)); } };
  const key = (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); goTo(i + 1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); goTo(i - 1); } };

  return (
    <section className="hx" ref={wrap} style={{ '--n': n }} aria-roledescription="carousel" aria-label="Featured dishes. Scroll to see the next dish." onKeyDown={key}>
      <div className="hx-stage" ref={stage} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { drag.current.on = false; }}>
        {dishes.map((d, k) => (
          <div key={d.slug} className={'hx-slide' + (k === i ? ' on' : k < i ? ' past' : ' next')} style={{ '--c': d.color }} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}: ${d.name}`} aria-hidden={k !== i}>
            <span className="hx-name" aria-hidden="true">{d.name}</span>
            <button type="button" className="hx-pic" tabIndex={k === i ? 0 : -1} onClick={(e) => { onAdd(d, e.currentTarget.querySelector('img')); }} aria-label={`Add ${d.name} to your order`}>
              <img src={`/assets/img/${d.img}.webp`} alt="" width={d.w} height={d.h} draggable="false" fetchpriority={k === 0 ? 'high' : undefined} loading={k === 0 ? 'eager' : 'lazy'} decoding="async" />
            </button>
            <button type="button" className="hx-add" tabIndex={k === i ? 0 : -1} onClick={(e) => onAdd(d, e.currentTarget.parentElement.querySelector('.hx-pic img'))}><span className="hx-plus" aria-hidden="true">+</span>Add {d.name}</button>
          </div>))}
        <p className="hx-cue" aria-hidden="true">{i < n - 1 ? <>Scroll<i /></> : 'Keep scrolling'}</p>
        <div className="hx-ui">
          <ol className="hx-dots" aria-label="Choose a dish">
            {dishes.map((d, k) => { const seg = Math.min(1, Math.max(0, p * n - k)); return <li key={d.slug}><button type="button" className={k === i ? 'on' : ''} aria-label={d.name} aria-current={k === i} onClick={() => goTo(k)}><span style={{ transform: `scaleX(${k < i ? 1 : k === i ? seg : 0})` }} /></button></li>; })}
          </ol>
          <div className="hx-arrows"><button type="button" aria-label="Previous dish" onClick={() => goTo(i - 1)}><span style={{ display: 'grid', transform: 'scaleX(-1)' }}>{Icon.arrow}</span></button><button type="button" aria-label="Next dish" onClick={() => goTo(i + 1)}>{Icon.arrow}</button></div>
        </div>
      </div>
    </section>
  );
}
