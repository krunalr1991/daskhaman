import { useEffect } from 'react';

// Scroll-linked roll: as the element scrolls into view the cart drives in from the left, and its wheels turn
// exactly as far as it travelled. Sets --rx (px) and --rw (deg) on the element. Native scrolling only.
export function useRoll(ref, { from = 0.62, wheelR = 49, artW = 420 } = {}) {
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--rx', '0px'); return undefined; }
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.7)));
      const e = 1 - Math.pow(1 - p, 2); // ease out: slows down as it parks
      const x = (1 - e) * -window.innerWidth * from;
      const rad = (wheelR / artW) * r.width;
      el.style.setProperty('--rx', x.toFixed(1) + 'px');
      el.style.setProperty('--rw', ((x / rad) * 57.2958).toFixed(1) + 'deg');
      el.classList.toggle('parked', p >= 1);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [ref, from, wheelR, artW]);
}
