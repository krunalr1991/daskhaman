import { useEffect, useRef } from 'react';
import { CountUp } from './story/useReveal.jsx';

// Four stat tiles under the hero. Visible by default; when scrolled into view they rise in one by one (CSS animation added by IntersectionObserver).
export default function TrustTiles({ count }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('go'); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <ul className="tt" ref={ref} aria-label="Why Das Khaman">
      <li className="t1" style={{ '--i': 0 }}><span className="tt-big" aria-hidden="true">1922</span><b>Since 1922</b><span>Four generations of the Thakkar family</span></li>
      <li className="t2" style={{ '--i': 1 }}><span className="tt-ic" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M24 6c2 6 8 8 8 16a8 8 0 0 1-16 0c0-4 2-5 3-8 1 2 2 3 3 3 1-3 0-7 2-11z" /><path d="M12 42h24" /></svg></span><b>Fresh daily</b><span>Made fresh, collected hot</span></li>
      <li className="t3" style={{ '--i': 2 }}><span className="tt-big" aria-hidden="true">30<small>min</small></span><b>About 30 min</b><span>Typical pickup time</span></li>
      <li className="t4" style={{ '--i': 3 }}><span className="tt-big" aria-hidden="true"><CountUp to={count} /></span><b>{count} stores</b><span>Ahmedabad &amp; Gandhinagar</span></li>
    </ul>
  );
}
