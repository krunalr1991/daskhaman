// "Add to order" feedback: a copy of the dish image flies in an arc to the cart icon, then the icon bounces.
export function flyToCart(srcEl) {
  try {
    if (!srcEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = [...document.querySelectorAll('[data-cart-target]')].filter((t) => { const r = t.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; });
    const tg = targets[0]; if (!tg) return;
    const a = srcEl.getBoundingClientRect(), b = tg.getBoundingClientRect();
    const size = Math.min(120, a.width, a.height) || 90;
    const el = document.createElement('img'); el.src = srcEl.currentSrc || srcEl.src; el.alt = ''; el.setAttribute('aria-hidden', 'true');
    Object.assign(el.style, { position: 'fixed', left: a.left + a.width / 2 - size / 2 + 'px', top: a.top + a.height / 2 - size / 2 + 'px', width: size + 'px', height: size + 'px', objectFit: 'contain', zIndex: 9999, pointerEvents: 'none', filter: 'drop-shadow(0 10px 14px rgba(0,0,0,.35))', willChange: 'transform' });
    document.body.appendChild(el);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = el.animate([
      { transform: 'translate3d(0,0,0) scale(1) rotate(0)', opacity: 1, offset: 0 },
      { transform: `translate3d(${dx * 0.55}px, ${dy * 0.55 - 90}px, 0) scale(.7) rotate(140deg)`, opacity: 1, offset: 0.55, easing: 'ease-in' },
      { transform: `translate3d(${dx}px, ${dy}px, 0) scale(.12) rotate(300deg)`, opacity: .6, offset: 1 },
    ], { duration: 850, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards' });
    anim.onfinish = () => { el.remove(); try { tg.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(.9)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'ease-out' }); } catch { /* ignore */ } };
  } catch { /* purely decorative */ }
}
