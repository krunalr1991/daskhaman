import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icons.jsx';
import { Button } from '../m3/index.jsx';

// "Our menu" showcase: bowls glide past on a maroon pattern with floating gold specks; the middle bowl is sharp, the ones beside it blur away.
const ITEMS = [
  ['sada-khaman', 'Sada Khaman', 'menu-sada-khaman'], ['mariwala-khaman', 'Mariwala Khaman', 'menu-mariwala-khaman'], ['sandwich-dhokla', 'Sandwich Dhokla', 'menu-sandwich-dhokla'],
  ['sev-khamni', 'Sev Khamni', 'menu-sev-khamni'], ['tam-tam-khaman', 'Tam Tam Khaman', 'menu-tam-tam-khaman'], ['dahiwala-khaman', 'Dahiwala Khaman', 'menu-dahiwala-khaman'],
  ['fulwadi', 'Fulwadi', 'menu-fulwadi'], ['greenfry-khaman', 'Green Fry Khaman', 'menu-greenfry-khaman'], ['toast-khaman', 'Toast Khaman', 'menu-toast-khaman'],
];
export default function MenuShow({ onPick }) {
  const n = ITEMS.length, half = Math.floor(n / 2);
  const [i, setI] = useState(0), [hold, setHold] = useState(false);
  const drag = useRef({ on: false, x: 0 });
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (k) => setI(((k % n) + n) % n);
  useEffect(() => { if (reduce || hold) return undefined; const t = setTimeout(() => setI((o) => (o + 1) % n), 3400); return () => clearTimeout(t); }, [i, hold, n, reduce]);
  const cur = ITEMS[i];
  return (
    <section className="ms" aria-labelledby="msT" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <span className="ms-specks" aria-hidden="true" />
      <div className="wrap">
        <h2 id="msT" className="ms-h">Our <em>menu</em></h2>
        <p className="ms-sub">Fresh every morning, from the same family recipes.</p>
      </div>
      <div className="ms-stage" onPointerDown={(e) => { drag.current = { on: true, x: e.clientX }; }} onPointerUp={(e) => { const d = drag.current; if (!d.on) return; d.on = false; const dx = e.clientX - d.x; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); }}>
        {ITEMS.map(([slug, name, img], k) => {
          const o = ((k - i + n + half) % n) - half, a = Math.abs(o);
          return (
            <button key={slug} type="button" className={'ms-it a' + Math.min(a, 3)} style={{ '--o': o }} tabIndex={a === 0 ? 0 : -1} aria-hidden={a > 1}
              onClick={() => (a === 0 ? onPick(slug) : go(k))} aria-label={a === 0 ? 'Order ' + name : 'Show ' + name}>
              <img src={`/assets/img/${img}.webp`} alt="" loading="lazy" draggable="false" /><span>{name}</span>
            </button>);
        })}
        <button type="button" className="ms-ar l" aria-label="Previous dish" onClick={() => go(i - 1)}><span style={{ display: 'grid', transform: 'scaleX(-1)' }}>{Icon.arrow}</span></button>
        <button type="button" className="ms-ar r" aria-label="Next dish" onClick={() => go(i + 1)}>{Icon.arrow}</button>
      </div>
      <div className="ms-cta">
        <button type="button" className="ms-btn" onClick={() => onPick(cur[0])}>Order {cur[1]}<i aria-hidden="true">{Icon.arrow}</i></button>
        <Button variant="text" className="ms-all" to="/shop">See the full menu</Button>
      </div>
    </section>
  );
}
