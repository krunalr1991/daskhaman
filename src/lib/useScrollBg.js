import { useEffect } from 'react';
// Page background colour follows whichever [data-bg] section is under the middle of the screen (smooth CSS transition on <body>).
export function useScrollBg() {
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-bg]')]; if (!els.length) return undefined;
    document.body.style.transition = 'background-color .9s ease';
    let raf = 0, cur = '';
    const pick = () => {
      raf = 0; const mid = innerHeight * 0.5; let hit = null;
      for (const e of els) { const r = e.getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) { hit = e; break; } }
      const c = hit ? hit.dataset.bg : ''; if (c && c !== cur) { cur = c; document.body.style.backgroundColor = c; }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); document.body.style.backgroundColor = ''; document.body.style.transition = ''; };
  }, []);
}
