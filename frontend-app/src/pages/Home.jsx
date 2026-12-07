// Landing page: hero + search bar + preview of newest events + role cards.
import { useNavigate, Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import EventCard from '../components/EventCard.jsx';
import { getEvents } from '../services/events.js';

export default function Home() {
  const nav = useNavigate();

  // When the user submits the search bar, push filters into the URL
  // and let ExploreEvents handle the actual filtering.
  const go = (f) =>
    nav('/explore?' + new URLSearchParams(
      Object.entries(f).filter(([, v]) => v && v !== 'any')
    ));

  return (
    <>
      {/* Hero with tagline + decorative ticket stubs */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Find amazing events happening in your city.</h1>
            <p>Browse, register and buy tickets for concerts, festivals, sports and workshops, all in one place.</p>
          </div>
          <div className="stubs" aria-hidden="true">
            <div className="stub a">ADMIT ONE<small>Free entry</small></div>
            <div className="stub b">CITYVIBE LIVE<small>Tickets on sale</small></div>
            <div className="stub c">ONE WAY TICKET<small>★ ★ ★</small></div>
          </div>
        </div>
        <div className="wrap"><SearchBar onSearch={go} /></div>
      </section>

      {/* Newest events preview (first 6) */}
      <main className="wrap sec">
        <div className="head">
          <h2>New events</h2>
          <Link to="/explore" className="more">See all events</Link>
        </div>
        <div className="grid">
          {getEvents().slice(0, 6).map((e) => <EventCard key={e.id} event={e} />)}
        </div>

        {/* Role explainer cards */}
        <div className="head" style={{ marginTop: 70 }}>
          <h2>One platform, three ways to use it</h2>
        </div>
        <div className="roles">
          <div className="role">
            <h3>For attendees</h3>
            <p>Search by category, location and date. Register free in one tap or buy a ticket for paid events.</p>
          </div>
          <div className="role">
            <h3>For organizers</h3>
            <p>Create, edit and remove your events. Set ticket prices and see registrations for each event.</p>
          </div>
          <div className="role">
            <h3>For admins</h3>
            <p>Verify organizers, moderate listings and review reports across the city.</p>
          </div>
        </div>
      </main>
    </>
  );
}