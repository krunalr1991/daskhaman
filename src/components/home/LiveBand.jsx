import { Link } from 'react-router-dom';
import { Icon } from '../Icons.jsx';

// Live counters band: maroon pattern, three tilted event photos and the occasions we cater for.
export default function LiveBand() {
  return (
    <section className="lb2" aria-labelledby="lbT">
      <span className="ms-specks" aria-hidden="true" />
      <div className="wrap lb2-in">
        <h2 id="lbT">Make every celebration <em>delicious.</em></h2>
        <p className="lb2-sub">Bring the taste of Das Khaman to your special occasion with a live Gujarati farsan counter.</p>
        <div className="lb2-pics">
          <figure className="p1"><img src="/assets/img/event-1.webp" alt="Das Khaman live counter at an outdoor event" loading="lazy" /></figure>
          <figure className="p2"><img src="/assets/img/event-2.webp" alt="Guests at a Das Khaman live counter" loading="lazy" /></figure>
          <figure className="p3"><img src="/assets/img/event-3.webp" alt="A Das Khaman counter set up for a celebration" loading="lazy" /></figure>
        </div>
        <Link className="ms-btn" to="/live-counters">Book a live counter<i aria-hidden="true">{Icon.arrow}</i></Link>
        <ul className="lb2-chips">{['Weddings', 'Birthday parties', 'Corporate events', 'Festivals and family functions'].map((c) => <li key={c}><Link to="/live-counters">{c}</Link></li>)}</ul>
      </div>
    </section>
  );
}
