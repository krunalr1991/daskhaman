import { Link } from 'react-router-dom';
import { Button } from '../components/m3/index.jsx';
import PageHero from '../components/PageHero.jsx';

export default function NotFound() {
  return (
    <>
      <PageHero bg="#d8541f" crumb="Not found" script="This page isn't" big="On the menu" corner="hero-patra" lead="The page you are looking for may have moved. Try one of these instead." dish="hero-idada">
        <div className="btn-row"><Button variant="filled" to="/">Go home</Button><Button variant="outlined" to="/shop">See the menu</Button></div>
      </PageHero>
      <section className="sec"><div className="wrap center"><p className="lead">Looking for a store? <Link to="/stores">Open the store locator</Link>.</p></div></section>
    </>
  );
}
