import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../lib/shop.jsx';
import BestSellers from '../components/BestSellers.jsx';
import HomeNearMap from '../components/HomeNearMap.jsx';
import AhmedabadArt from '../components/AhmedabadArt.jsx';
import HeroSlider from '../components/HeroSlider.jsx';
import { flyToCart } from '../lib/fly.js';
import { useScrollBg } from '../lib/useScrollBg.js';
import Ink from '../components/Ink.jsx';
import Marquee from '../components/Marquee.jsx';
import { Button } from '../components/m3/index.jsx';
import { Icon } from '../components/Icons.jsx';
// Dishes featured on the home page. `slug` is the menu item opened on /shop?item=<slug>.
const DISHES = [
  { name: 'Khaman', slug: 'sada-khaman', img: 'hero-khaman-bowl', color: '#f2b01e', w: 720, h: 670 },
  { name: 'Patra', slug: 'patra', img: 'hero-patra', color: '#3d8b52', w: 720, h: 701 },
  { name: 'Idada', slug: 'idada', img: 'hero-idada', color: '#d8541f', w: 720, h: 711 },
  { name: 'Sev Khamni', slug: 'sev-khamni', img: 'hero-sev-khamni', color: '#e8a21c', w: 631, h: 720 },
  { name: 'Samosa', slug: 'navtad-samosa', img: 'hero-samosa', color: '#c8553a', w: 670, h: 720 },
];
const HERO_MS = 4500;
const STEPS = [
  ['Pick your store', 'Menus and opening hours differ by branch, so choose the Das Khaman you will collect from.'],
  ['Build your box', 'Add dishes, choose a portion and an exact pickup time, or ask for it as soon as possible.'],
  ['Pay and collect', 'Pay from your phone, then pick the order up fresh from the counter. Pickup only, no delivery.'],
];

export default function Home() {
  const { store, storeId, stores, askBranch, items, addLine, showToast } = useShop();
  const nav = useNavigate();
  useScrollBg();
  const quickAdd = (dish, imgEl) => {
    const m = Object.values(items || {}).find((x) => x.slug === dish.slug);
    if (storeId && m) {
      if (m.available === false) { showToast(dish.name + ' is sold out at this store'); return; }
      flyToCart(imgEl); addLine({ itemId: m.id, size: 0, add: [], note: '', qty: 1 });
    } else if (storeId) go(dish); else askBranch(() => nav('/shop?item=' + dish.slug));
  };
  const go = (dish) => { const to = '/shop?item=' + dish.slug; if (storeId) nav(to); else askBranch(() => nav(to)); };
  const count = stores.length || 16;
  return (
    <>
      <HeroSlider dishes={DISHES} onAdd={quickAdd} />
      <section className="trust-sec" data-bg="#fff8ec"><div className="wrap">
          <ul className="trust" aria-label="Why Das Khaman">
            <li><b>Since 1922</b><span>Four generations of the Thakkar family</span></li>
            <li><b>Fresh daily</b><span>Made fresh, collected hot</span></li>
            <li><b>About 30 min</b><span>Typical pickup time</span></li>
            <li><b>{count} stores</b><span>Ahmedabad &amp; Gandhinagar</span></li>
          </ul>
      </div></section>

      <div className="bgx" data-bg="#fff3dc"><BestSellers fallback={
        <section className="sec" aria-labelledby="favT">
          <div className="wrap">
            <div className="sec-head"><p className="eyebrow">The menu</p><Ink id="favT">Start with a favourite</Ink><p className="sec-lead">Tap a dish to order it. We will ask which store you are collecting from first.</p></div>
            <ul className="favs">
              {DISHES.map((x) => (
                <li key={x.slug}><button className="fav" type="button" style={{ '--c': x.color }} onClick={() => go(x)}>
                  <span className="fav-pic"><img src={`/assets/img/${x.img}.webp`} alt="" width={x.w} height={x.h} loading="lazy" /></span>
                  <span className="fav-n">{x.name}</span><span className="fav-go">Order{Icon.arrow}</span>
                </button></li>))}
            </ul>
            <p className="sec-more"><Button variant="outlined" to="/shop" trailing={Icon.arrow}>See the full menu</Button></p>
          </div>
        </section>
      } /></div>

      <section className="sec sec-tint bgx" data-bg="#fbe9cf" aria-labelledby="howT">
        <div className="wrap">
          <div className="sec-head"><p className="eyebrow">How ordering works</p><Ink id="howT">Three steps, no queue</Ink></div>
          <ol className="steps">
            {STEPS.map(([t, p], k) => <li key={t}><b>{k + 1}</b><h3>{t}</h3><p>{p}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="sec has-amap bgx" data-bg="#fbe6d4" id="pick" aria-labelledby="pickT">
        <AhmedabadArt className="bg-r" />
        <div className="wrap">
          <div className="sec-head"><p className="eyebrow">Pickup stores</p><Ink id="pickT">Find your nearest store</Ink><p className="sec-lead">Tap a pin on the map, or pick a branch from the list.</p></div>
          {store && <div className="welcome"><span>{Icon.pin}</span><p>Welcome back. Ordering from <b>{store.name} &middot; {store.area}</b></p><Button variant="filled" to="/shop">Continue to menu</Button></div>}
          <div id="storeMap"><HomeNearMap /></div>
          <p className="sec-more"><Button variant="text" to="/stores" trailing={Icon.arrow}>Detailed map and all branches</Button></p>
        </div>
      </section>

      <section className="hs-apps bgx" data-bg="#fadfc4" aria-labelledby="appsT">
        <div className="wrap">
          <p className="eyebrow">Prefer delivery?</p>
          <Ink id="appsT">Find us on your favourite app</Ink>
          <ul>
            {[['Zomato', 'zomato', '#e23744', 'https://www.zomato.com/ahmedabad/restaurants/das-khaman'], ['Swiggy', 'swiggy', '#fc8019', 'https://www.swiggy.com/ahmedabad/das-khaman-ambawadi-vastrapur'], ['Uber Eats', 'uber-eats', '#111111', 'https://www.ubereats.com/en-IN/search/?q=das+khaman']].map(([n, f, c, u]) => (
              <li key={f} style={{ '--c': c }}><a href={u} target="_blank" rel="noopener noreferrer" aria-label={n + ' (opens in a new tab)'}><img src={'/assets/img/' + f + '.png'} alt="" width="96" height="96" loading="lazy" /><span><small>Order on</small><b>{n}</b></span><i aria-hidden="true">{Icon.arrow}</i></a></li>))}
          </ul>
        </div>
      </section>

      <section className="hs-state bgx" data-bg="#fff5e6" aria-label="Our heritage">
        <div className="wrap hs-grid">
          <div className="hs-copy">
            <p className="eyebrow">Heritage brand and pride of Gujarat</p>
            <Ink as="p" className="big" accent="since 1922.">A family’s recipe,</Ink>
            <p className="hs-sub">From DasKaka’s handcart in Ahmedabad to {count} stores, four generations of the Thakkar family still make it the same way.</p>
            <div className="btn-row"><Button variant="filled" to="/our-story" trailing={Icon.arrow}>Read our story</Button><Button variant="outlined" to="/live-counters">Live counters for events</Button></div>
          </div>
          <div className="hs-one">
            <figure><img src="/assets/img/daskaka.webp" alt="Portrait of Shri Pitambardas Thakkar, DasKaka" loading="lazy" width="520" height="640" /></figure>
            <span className="c-seal" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="cs" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs><text><textPath href="#cs">DAS KHAMAN • SINCE 1922 • AHMEDABAD •</textPath></text></svg><b>1922</b></span>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="bandT">
        <div className="wrap band-in">
          <img src="/assets/img/event-3.webp" alt="" width="538" height="410" loading="lazy" />
          <div><p className="eyebrow">Live counters</p><h2 id="bandT">Hosting an event? Book a live khaman counter.</h2><p>Hot, fresh Gujarati farsan served live to your guests at weddings, birthdays and corporate events.</p></div>
          <Button variant="tonal" to="/live-counters" trailing={Icon.arrow}>Plan your event</Button>
        </div>
      </section>
    </>
  );
}
