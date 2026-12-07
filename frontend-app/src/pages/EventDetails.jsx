// Detail page for one event (/events/:id).
// Lets the logged-in user register (free) or "buy" a ticket (sandbox).
import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getEvent, GRADIENTS, EVENTS } from '../services/events.js';
import EventCard from '../components/EventCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function EventDetails() {
  const { id } = useParams();              // grab :id from the URL
  const e = getEvent(id);                  // look up the event
  const { user, regs, register } = useAuth();
  const nav = useNavigate();
  const [msg, setMsg] = useState('');

  // If the id doesn't match any event, show a friendly fallback
  if (!e)
    return (
      <main className="wrap page">
        <p>Event not found. <Link to="/explore">Back to events</Link></p>
      </main>
    );

  const done = regs.some((r) => r.id === e.id); // already registered?

  const act = () => {
    if (!user) return nav('/login'); // must be logged in
    register(e);
    setMsg(
      e.price
        ? 'Sandbox payment complete. Ticket added to your dashboard.'
        : 'You are registered. See you there!'
    );
  };

  return (
    <main className="wrap page">
      <div className="detail">
        {/* Big colored artwork on the left */}
        <div className="art big" style={{ background: GRADIENTS[e.category] }} />

        {/* Details + CTA on the right */}
        <div>
          <h1 className="h1">{e.title}</h1>
          <p>{e.description}</p>

          <dl className="dl">
            <dt>Date</dt>
            <dd>{e.date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</dd>
            <dt>Time</dt>
            <dd>{e.time}</dd>
            <dt>Place</dt>
            <dd>{e.location}</dd>
            <dt>Category</dt>
            <dd>{e.category}</dd>
            <dt>Price</dt>
            <dd>{e.price ? `NPR ${e.price}` : 'Free'}</dd>
          </dl>

          <button className="btn" onClick={act} disabled={done}>
            {done ? 'You are registered' : e.price ? 'Buy ticket' : 'Register for free'}
          </button>

          {e.price > 0 && <p className="note">Sandbox payment only. No real money is charged.</p>}
          {msg && <p className="ok" role="status">{msg}</p>}
        </div>
      </div>

      {/* "More events" preview at the bottom */}
      <h2 className="count">More events</h2>
      <div className="grid">
        {EVENTS
          .filter((x) => x.id !== e.id)
          .slice(0, 3)
          .map((x) => <EventCard key={x.id} event={x} />)}
      </div>
    </main>
  );
}