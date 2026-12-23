import { useEffect, useRef, useState } from 'react';
import ThelaArt from './ThelaArt.jsx';
import AhmedabadArt from '../AhmedabadArt.jsx';
import { Button } from '../m3/index.jsx';
import { Icon } from '../Icons.jsx';
import { useRoll } from '../../lib/useRoll.js';

// Heritage section: DasKaka's thela rolls in, polaroids of the dishes drop in on both sides, three short story steps play in turn.
const STEPS = [
  { k: 'The beginning · 1922', t: 'It all started with a', a: 'little thela.', p: 'Before India’s independence, Shri Pitambardas Thakkar, DasKaka, began selling homemade khaman to his neighbours in Ahmedabad from a small handcart. Nanduba helped prepare it each day.', l: ['menu-sada-khaman', 'Sada Khaman'], r: ['menu-mariwala-khaman', 'Mariwala Khaman'] },
  { k: 'The journey', t: 'More flavours.', a: 'More memories.', p: 'Over the decades the family added new varieties of khaman and other Gujarati farsan, and “DasKaka na khaman” became a trusted name across Ahmedabad.', l: ['menu-sev-khamni', 'Sev Khamni'], r: ['menu-tam-tam-khaman', 'Tam Tam Khaman'] },
  { k: 'Today', t: 'Four generations.', a: 'One recipe.', p: 'The fourth generation of the Thakkar family still runs Das Khaman, with stores across Ahmedabad and Gandhinagar and live counters for every kind of celebration.', l: ['menu-dahiwala-khaman', 'Dahiwala Khaman'], r: ['menu-sandwich-dhokla', 'Sandwich Dhokla'] },
];
const MS = 6500;
export default function ThelaStory() {
  const ref = useRef(null), cartRef = useRef(null);
  useRoll(cartRef);
  const [seen, setSeen] = useState(false), [s, setS] = useState(0), [hold, setHold] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => { if (!seen || hold) return undefined; const t = setTimeout(() => setS((o) => (o + 1) % STEPS.length), MS); return () => clearTimeout(t); }, [s, seen, hold]);
  const st = STEPS[s];
  return (
    <section ref={ref} className={'th has-amap' + (seen ? ' go' : '')} aria-labelledby="thT" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <AhmedabadArt className="bg-l" />
      <span className="th-year" aria-hidden="true">1922</span>
      <div className="wrap th-in">
        <header className="th-head">
          <span className="th-orn" aria-hidden="true">✦</span>
          <h2 id="thT">The taste of Ahmedabad.</h2>
          <p className="th-sub"><i />A legacy since 1922<i /></p>
        </header>
        <div className="th-scene">
          <figure className="th-pol l" key={'l' + s}><img src={`/assets/img/${st.l[0]}.webp`} alt="" loading="lazy" /><figcaption>{st.l[1]}</figcaption></figure>
          <figure className="th-press" aria-hidden="true"><img src="/assets/img/news-1.webp" alt="" loading="lazy" /></figure>
          <figure className="th-pol r" key={'r' + s}><img src={`/assets/img/${st.r[0]}.webp`} alt="" loading="lazy" /><figcaption>{st.r[1]}</figcaption></figure>
          <div className="th-cart" ref={cartRef}><ThelaArt /><span className="th-seal" aria-hidden="true"><b>100+</b><small>years<br />of love</small></span></div>
        </div>
        <div className="th-copy" key={'c' + s} aria-live="polite">
          <p className="th-k">{st.k}</p>
          <h3>{st.t} <em>{st.a}</em></h3>
          <p>{st.p}</p>
        </div>
        <div className="th-prog" role="tablist" aria-label="Story">
          {STEPS.map((x, k) => <button key={k} type="button" role="tab" aria-selected={k === s} aria-label={x.k} className={k === s ? 'on' : k < s ? 'done' : ''} onClick={() => setS(k)}><span style={{ animationDuration: MS + 'ms', animationPlayState: hold ? 'paused' : 'running' }} /></button>)}
        </div>
        <div className="th-btns"><Button variant="filled" to="/our-story" trailing={Icon.arrow}>Read our story</Button></div>
      </div>
    </section>
  );
}
