// Endless sliding text band. Decorative: hidden from assistive tech. Motion stops for reduced-motion users (see CSS).
export default function Marquee({ items, className = '', speed = 38 }) {
  const row = (k) => <span className="mq-row" key={k} aria-hidden="true">{items.map((t, i) => <span key={i} className="mq-item">{t}<i /></span>)}</span>;
  return <div className={'mq ' + className} aria-hidden="true" style={{ '--mq': speed + 's' }}><div className="mq-track">{row(0)}{row(1)}</div></div>;
}
