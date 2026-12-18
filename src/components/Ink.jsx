import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Heading whose words rise out of a mask when it scrolls into view (the "ink" reveal seen on agrumeafarm.it). Plain text for screen readers.
export default function Ink({ as: Tag = 'h2', children, className, delay = 0, accent = '', ...rest }) {
  const ref = useRef(null);
  const text = String(children), acc = String(accent), all = (text + ' ' + acc).trim();
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll('.ink-w'), { yPercent: 115, rotate: 4, duration: 1, ease: 'expo.out', stagger: .06, delay, scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true } });
    }, ref);
    return () => ctx.revert();
  }, [delay, text]);
  return (
    <Tag ref={ref} className={className} aria-label={all} {...rest}>
      {text.split(' ').filter(Boolean).map((w, k) => <span key={k}><span className="ink-m" aria-hidden="true"><span className="ink-w">{w}</span></span>{' '}</span>)}{acc.split(' ').filter(Boolean).map((w, k) => <span key={'a' + k} className="ink-acc"><span className="ink-m" aria-hidden="true"><span className="ink-w">{w}</span></span>{' '}</span>)}
    </Tag>
  );
}
