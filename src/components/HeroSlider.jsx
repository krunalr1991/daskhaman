import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import { Icon } from './Icons.jsx';

// Full-screen, draggable dish slider. Drag or swipe with mouse/touch, arrow keys, dots, or let it auto-advance.
// Vertical page scroll stays native (touch-action: pan-y).
export default function HeroSlider({ dishes, onOrder, ms = 5500 }) {
  const [i, setI] = useState(0), [dx, setDx] = useState(0), [drag, setDrag] = useState(false), [hold, setHold] = useState(false);
  const box = useRef(null), st = useRef({ x: 0, w: 1, moved: false, on: false });
  const n = dishes.length;
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [touched, setTouched] = useState(false);
  // Scroll choreography (native scroll, scrubbed): the dish grows and tumbles toward you, the ghost name and ring drift, the UI fades.
  useEffect(() => {
    if (reduce) return undefined;
    const root = box.current && box.current.closest('.sl'); if (!root) return undefined;
    const ctx = gsap.context(() => {
      const tl = { trigger: root, start: 'top top', end: 'bottom top', scrub: .8 };
      gsap.to('.sl-pic', { scale: 1.45, yPercent: 24, rotate: 14, ease: 'none', scrollTrigger: tl });
      gsap.to('.sl-name', { xPercent: -18, ease: 'none', scrollTrigger: tl });
      gsap.to('.sl-ring', { scale: 1.25, ease: 'none', scrollTrigger: tl });
      gsap.to('.sl-order, .sl-ui, .sl-prompt', { opacity: 0, y: 40, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: '45% top', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, [reduce]);
  const go = (k) => setI(((k % n) + n) % n);

  useEffect(() => {
    if (reduce || hold || drag) return undefined;
    const t = setTimeout(() => go(i + 1), ms);
    return () => clearTimeout(t);
  }, [i, hold, drag, reduce, ms]); // eslint-disable-line react-hooks/exhaustive-deps

  const down = (e) => {
    if (e.target.closest('button, a')) return;
    st.current = { x: e.clientX, w: box.current.offsetWidth, moved: false, on: true }; setDrag(true); setTouched(true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  };
  const move = (e) => {
    if (!st.current.on) return;
    let d = e.clientX - st.current.x; if (Math.abs(d) > 6) st.current.moved = true;
    if ((i === 0 && d > 0) || (i === n - 1 && d < 0)) d *= 0.35; // rubber-band at the ends
    setDx(d);
  };
  const up = () => {
    if (!st.current.on) return; st.current.on = false; setDrag(false);
    const th = Math.min(120, st.current.w * 0.15);
    if (dx < -th && i < n - 1) go(i + 1); else if (dx > th && i > 0) go(i - 1);
    setDx(0);
  };
  const key = (e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); };

  return (
    <section className="sl" aria-roledescription="carousel" aria-label="Featured dishes" onKeyDown={key}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className={'sl-view' + (drag ? ' dragging' : '')} ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className="sl-track" style={{ transform: `translate3d(calc(${-i * 100}% + ${dx}px), 0, 0)` }}>
          {dishes.map((d, k) => (
            <div key={d.slug} className={'sl-slide' + (k === i ? ' on' : '')} style={{ '--c': d.color }} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}: ${d.name}`} aria-hidden={k !== i}>
              <span className="sl-name" aria-hidden="true">{d.name}</span>
              <svg className="sl-ring" viewBox="0 0 400 400" aria-hidden="true"><defs><path id={'rp' + k} d="M200 200m-178 0a178 178 0 1 1 356 0a178 178 0 1 1-356 0" /></defs><text><textPath href={'#rp' + k}>{(d.name + ' • FRESH DAILY • ORDER AHEAD • PICKUP ONLY • ').toUpperCase().repeat(2)}</textPath></text></svg>
              <span className="sl-pic"><img className="sl-img" src={`/assets/img/${d.img}.webp`} alt={d.name} width={d.w} height={d.h} draggable="false" fetchpriority={k === 0 ? 'high' : undefined} loading={k === 0 ? 'eager' : 'lazy'} decoding="async" /></span>
              <button type="button" className="sl-order" tabIndex={k === i ? 0 : -1} onClick={() => !st.current.moved && onOrder(d)}>Order {d.name}{Icon.arrow}</button>
            </div>))}
        </div>
      </div>
      {!touched && <div className="sl-prompt" aria-hidden="true"><span>&larr;</span> Drag <span>&rarr;</span></div>}
      <div className="sl-ui">
        <div className="sl-dots" role="group" aria-label="Choose a dish">
          {dishes.map((d, k) => <button key={d.slug} type="button" className={k === i ? 'on' : ''} aria-label={d.name} aria-current={k === i} onClick={() => go(k)}><span key={k === i ? 'a' + i : 'x'} style={{ animationDuration: ms + 'ms', animationPlayState: hold || reduce ? 'paused' : 'running' }} /></button>)}
        </div>
        <div className="sl-arrows">
          <button type="button" aria-label="Previous dish" onClick={() => go(i - 1)}><span style={{ display: 'grid', transform: 'scaleX(-1)' }}>{Icon.arrow}</span></button>
          <button type="button" aria-label="Next dish" onClick={() => go(i + 1)}>{Icon.arrow}</button>
        </div>
      </div>
    </section>
  );
}
