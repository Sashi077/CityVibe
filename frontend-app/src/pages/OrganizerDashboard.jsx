// Organizer dashboard.
// Location field on the create-event form is now a plain text input
// (with autocomplete suggestions from the LOCATIONS array).
import { useState } from 'react';
import { EVENTS, CATEGORIES, LOCATIONS, fmtDate } from '../services/events.js';
import { getRegistrationsForEvent } from '../services/registrations.js';

export default function OrganizerDashboard() {
  const [events, setEvents] = useState(
    EVENTS.slice(0, 3).map((e) => ({ ...e, sampleRegs: 12 + e.id * 7 }))
  );

  const [f, setF] = useState({
    title: '',
    category: CATEGORIES[0],
    location: '',
    date: '',
    price: 0,
    description: '',
  });

  const [selected, setSelected] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const add = (e) => {
    e.preventDefault();
    setEvents([...events, {
      id: Date.now(),
      title: f.title,
      category: f.category,
      location: f.location,
      date: new Date(f.date),
      time: '12:00 PM',
      price: Number(f.price),
      description: f.description.trim(),
      sampleRegs: 0,
    }]);
    setF({
      ...f,
      title: '', date: '', price: 0, description: '', location: '',
    });
  };

  const remove = (id) => {
    setEvents(events.filter((e) => e.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const totalCount = (ev) => (ev.sampleRegs || 0) + getRegistrationsForEvent(ev.id).length;
  const revenue = events.reduce((s, e) => s + e.price * totalCount(e), 0);

  return (
    <main className="wrap page">
      <h1 className="h1">Organizer dashboard</h1>

      <div className="stats">
        <div className="stat"><b>{events.length}</b>My events</div>
        <div className="stat"><b>{events.reduce((s, e) => s + totalCount(e), 0)}</b>Registrations</div>
        <div className="stat"><b>NPR {revenue}</b>Sandbox revenue</div>
      </div>

      <h2 className="count">Create an event</h2>
      <form className="event-form" onSubmit={add}>
        <input required placeholder="Event title" value={f.title} onChange={set('title')} />

        <div className="form-row">
          <select value={f.category} onChange={set('category')}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>

          {/* Location: plain text input with autocomplete suggestions */}
          <input
            type="text"
            list="cv-locations"
            placeholder="Type a location"
            value={f.location}
            onChange={set('location')}
            required
          />
          <datalist id="cv-locations">
            {LOCATIONS.map((l) => <option key={l} value={l} />)}
          </datalist>

          <input required type="date" value={f.date} onChange={set('date')} />
          <input type="number" min="0" placeholder="Price (NPR)" value={f.price} onChange={set('price')} />
        </div>

        <textarea
          required
          placeholder="Event description — what should attendees expect?"
          value={f.description}
          onChange={set('description')}
          rows={3}
        />
        <button className="btn" type="submit">Add event</button>
      </form>

      <h2 className="count">My events</h2>
      <div className="tablewrap"><table>
        <thead><tr>
          <th>Title</th><th>Date</th><th>Price</th>
          <th>Registrations</th><th>Attendees</th><th></th>
        </tr></thead>
        <tbody>{events.map((e) => (
          <tr key={e.id}>
            <td>
              <strong>{e.title}</strong>
              {e.description && (
                <div className="meta">{e.description.slice(0, 60)}{e.description.length > 60 ? '…' : ''}</div>
              )}
            </td>
            <td>{fmtDate(e.date)}</td>
            <td>{e.price ? `NPR ${e.price}` : 'Free'}</td>
            <td>{totalCount(e)}</td>
            <td><button className="link" onClick={() => setSelected(e)}>View</button></td>
            <td><button className="link danger" onClick={() => remove(e.id)}>Delete</button></td>
          </tr>
        ))}</tbody>
      </table></div>

      {selected && (
        <AttendeesModal
          event={selected}
          onlineRegs={getRegistrationsForEvent(selected.id)}
          totalCount={totalCount(selected)}
          onClose={() => setSelected(null)}
        />
      )}
    </main>
  );
}

// ---- Attendee list modal ----
function AttendeesModal({ event, onlineRegs, totalCount, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <h2>{event.title}</h2>
        <p className="meta">{fmtDate(event.date)} · {event.location}</p>
        {event.description && <p>{event.description}</p>}

        <h3>Online registrations ({onlineRegs.length})</h3>
        {onlineRegs.length ? (
          <div className="tablewrap"><table>
            <thead><tr><th>Name</th><th>Email</th><th>Type</th><th>Registered</th></tr></thead>
            <tbody>{onlineRegs.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.email}</td>
                <td>{r.paid ? 'Paid' : 'Free'}</td>
                <td>{new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : (
          <p className="empty">No online registrations yet. (Sample count: {event.sampleRegs || 0})</p>
        )}
        <p className="note">Total attendees (sample + online): <strong>{totalCount}</strong></p>
      </div>
    </div>
  );
}