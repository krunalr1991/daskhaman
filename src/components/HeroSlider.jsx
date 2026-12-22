import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icons.jsx';

// Home hero in the style of a kitchen menu screen: one big plated dish, a script word plus the dish name in huge type,
// the neighbouring dishes peeking in from the top corners, an info card on the right and a dish picker at the bottom.
// Changes dish by itself (pauses on hover / touch / hidden tab). Only the Add buttons add to the order.
const DELAY = 6000;
export default function HeroSlider({ dishes, onAdd }) {
  const n = dishes.length;
  const [i, setI] = useState(0), [hold, setHold] = useState(false), [tab, setTab] = useState('o');
  const root = useRef(null), drag = useRef({ on: false, x: 0 });
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (k) => setI(((k % n) + n) % n);
  useEffect(() => {
    if (reduce || hold || n < 2) return undefined;
    const t = setTimeout(() => setI((o) => (o + 1) % n), DELAY);
    return () => clearTimeout(t);
  }, [i, hold, n, reduce]);
  useEffect(() => { const v = () => setHold(document.hidden); document.addEventListener('visibilitychange', v); return () => document.removeEventListener('visibilitychange', v); }, []);
  const d = dishes[i], prev = dishes[(i - 1 + n) % n], next = dishes[(i + 1) % n];
  const add = () => onAdd(d, root.current.querySelector('.kx-dish.on img'));
  const down = (e) => { if (e.target.closest('button, a')) return; drag.current = { on: true, x: e.clientX }; };
  const up = (e) => { const g = drag.current; if (!g.on) return; g.on = false; const dx = e.clientX - g.x; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); };
  const key = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); } };

  return (
    <section ref={root} className="kx" style={{ '--c': d.color }} aria-roledescription="carousel" aria-label="Featured dishes" tabIndex={0} onKeyDown={key}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onTouchStart={() => setHold(true)} onTouchEnd={() => setHold(false)} onPointerDown={down} onPointerUp={up}>
      <div className="kx-glow" aria-hidden="true" />
      <img key={'l' + prev.slug} className="kx-corner l" src={`/assets/img/${prev.img}.webp`} alt="" aria-hidden="true" draggable="false" />
      <img key={'r' + next.slug} className="kx-corner r" src={`/assets/img/${next.img}.webp`} alt="" aria-hidden="true" draggable="false" />

      <div className="kx-dishes">
        {dishes.map((x, k) => (
          <div key={x.slug} className={'kx-dish' + (k === i ? ' on' : '')} aria-hidden={k !== i}>
            <img src={`/assets/img/${x.img}.webp`} alt={k === i ? x.name : ''} width={x.w} height={x.h} draggable="false" fetchpriority={k === 0 ? 'high' : undefined} loading={k === 0 ? 'eager' : 'lazy'} decoding="async" />
          </div>))}
      </div>

      <div className="kx-intro">
        <p className="kx-k">Since 1922 · Ahmedabad</p>
        <div className="kx-acts">
          <button type="button" className="kx-a" onClick={add}><span className="kx-ai">{Icon.plus}</span>Add to order</button>
          <i aria-hidden="true" />
          <Link className="kx-a" to="/shop"><span className="kx-ai o">{Icon.order}</span>See the menu</Link>
        </div>
      </div>

      <ol className="kx-dots" aria-label="Choose a dish">
        {dishes.map((x, k) => <li key={x.slug}><button type="button" className={k === i ? 'on' : ''} aria-label={x.name} aria-current={k === i} onClick={() => go(k)} /></li>)}
      </ol>

      <h1 className="kx-title" key={'t' + d.slug} style={{ '--len': d.name.length }}>
        <em>{d.word}</em><span>{d.name}</span>
      </h1>

      <aside className="kx-card" aria-label={d.name + ' details'}>
        <div className="kx-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === 'o'} className={tab === 'o' ? 'on' : ''} onClick={() => setTab('o')}>Overview</button>
          <button type="button" role="tab" aria-selected={tab === 'p'} className={tab === 'p' ? 'on' : ''} onClick={() => setTab('p')}>Pickup</button>
        </div>
        <div className="kx-cb" key={tab + d.slug}>
          {tab === 'o' ? <>
            <div className="kx-who"><span className="kx-badge"><img src={`/assets/img/${d.img}.webp`} alt="" /></span><div><b>{d.name}</b><small>Das Khaman · since 1922</small></div></div>
            <p>{d.desc}</p>
          </> : <>
            <ul className="kx-pk"><li>{Icon.store}<span>Pickup only, from the branch you choose</span></li><li>{Icon.clock}<span>Usually ready in about 30 min</span></li><li>{Icon.check}<span>Pay from your phone with a UPI QR</span></li></ul>
          </>}
          <div className="kx-cf"><button type="button" className="kx-pill" onClick={add}>{Icon.plus}Add {d.name}</button><Link className="kx-ic" to="/stores" aria-label="Find a store">{Icon.pin}</Link></div>
        </div>
      </aside>

      <div className="kx-thumbs">
        <button type="button" className="kx-ar" aria-label="Previous dish" onClick={() => go(i - 1)}><span style={{ display: 'grid', transform: 'scaleX(-1)' }}>{Icon.arrow}</span></button>
        <ul>
          {dishes.map((x, k) => <li key={x.slug}><button type="button" className={k === i ? 'on' : ''} onClick={() => go(k)} aria-label={x.name} aria-current={k === i}><span><img src={`/assets/img/${x.img}.webp`} alt="" loading="lazy" /></span><small>{x.name}</small></button></li>)}
        </ul>
        <button type="button" className="kx-ar" aria-label="Next dish" onClick={() => go(i + 1)}>{Icon.arrow}</button>
      </div>

      <nav className="kx-nav" aria-label="Quick links">
        <Link to="/shop" aria-label="Menu" className="on">{Icon.order}</Link>
        <Link to="/stores" aria-label="Stores">{Icon.pin}</Link>
        <Link to="/our-story" aria-label="Our story">{Icon.story}</Link>
        <Link to="/live-counters" aria-label="Live counters for events">{Icon.event}</Link>
        <Link to="/track" aria-label="Track order">{Icon.track}</Link>
      </nav>
    </section>
  );
}
