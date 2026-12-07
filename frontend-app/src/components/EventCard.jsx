import { Link } from 'react-router-dom';
import { GRADIENTS, fmtDate } from '../services/events.js';

export default function EventCard({ event }) {
  return (
    <article className="card">
      <Link to={`/events/${event.id}`} aria-label={`View ${event.title}`}>
        <div className="art" style={{ background: GRADIENTS[event.category] }}>
          <span className="tag">{event.category}</span>
          {event.price > 0 && <span className="tag paid">Ticket</span>}
        </div>
        <div className="body">
          <h3>{event.title}</h3>
          <p className="meta">{fmtDate(event.date)} · {event.location}</p>
          <p className="price">{event.price ? `NPR ${event.price}` : 'Free entry'}</p>
        </div>
      </Link>
    </article>
  );
}
