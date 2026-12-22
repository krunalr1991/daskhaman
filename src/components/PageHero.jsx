import Breadcrumbs from './Breadcrumbs.jsx';

// Banner at the top of every inner page, in the same "kitchen menu" style as the home banner:
// cream background, an italic script line over one huge word, a plated dish that turns slowly and a second dish peeking from the corner.
export default function PageHero({ bg = '#c8553a', crumb, script, big, title, lead, children, dish, corner, dishAlt = '', portrait }) {
  return (
    <section className={'ph kxp' + (portrait ? ' is-portrait' : '')} style={{ '--c': bg }}>
      <span className="kxp-glow" aria-hidden="true" />
      {corner && <img className="kxp-corner" src={`/assets/img/${corner}.webp`} alt="" aria-hidden="true" />}
      <div className="wrap ph-in">
        <div className="ph-copy">
          <Breadcrumbs items={[{ label: crumb }]} />
          {big ? <h1 className="kxp-h"><em>{script}</em><span style={{ '--len': String(big).length }}>{big}</span></h1> : <h1>{title}</h1>}
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
        <div className={'ph-art' + (portrait ? ' portrait' : '')}>
          <span className="ph-disc" aria-hidden="true" />
          <img src={`/assets/img/${dish}.webp`} alt={dishAlt} aria-hidden={dishAlt ? undefined : 'true'} />
        </div>
      </div>
    </section>
  );
}
