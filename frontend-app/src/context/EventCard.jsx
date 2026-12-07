// A single event tile. The whole card is a Link that navigates to /events/:id.
import { Link } from 'react-router-dom';
import { GRADIENTS, fmtDate } from '../services/events.js';

export default function EventCard({ event: e }) {
  return (
    <Link className="card" to={`/events/${e.id}`}>
      {/* Colored artwork header with date / time / paid-or-free tags */}
      <div className="art" style={{ background: GRADIENTS[e.category] }}>
        <span className="tag">{fmtDate(e.date)}</span>
        <span className="tag">{e.time}</span>
        <span className={`tag ${e.price ? 'paid' : ''}`}>{e.price ? 'Paid' : 'Free'}</span>
      </div>

      {/* Card body — title, meta, price */}
      <div className="body">
        <h3>{e.title}</h3>
        <div className="meta">{e.category} · {e.location}</div>
        <div className="price">{e.price ? `NPR ${e.price}` : 'Free entry'}</div>
      </div>
    </Link>
  );
}