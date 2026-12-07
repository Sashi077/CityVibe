// User dashboard. Now reads from the global registration store (filtered by email)
// and lets the user view their QR ticket for each registered event.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getEvent, fmtDate } from '../services/events.js';
import { getAllRegistrations, encodeTicket } from '../services/registrations.js';

export default function UserDashboard() {
  const { user } = useAuth();
  const [ticketReg, setTicketReg] = useState(null); // reg currently shown in ticket modal

  // Pull the user's registrations from the global store (so we have the global reg id for the QR).
  const mine = getAllRegistrations()
    .filter((r) => r.email === user.email)
    .map((r) => ({ ...r, event: getEvent(r.eventId) }))
    .filter((r) => r.event);

  const spent = mine.reduce((s, r) => s + (r.paid ? r.event.price : 0), 0);

  return (
    <main className="wrap page">
      <h1 className="h1">Welcome, {user.name}</h1>

      <div className="stats">
        <div className="stat"><b>{mine.length}</b>Registrations</div>
        <div className="stat"><b>{mine.filter((r) => r.paid).length}</b>Paid tickets</div>
        <div className="stat"><b>NPR {spent}</b>Sandbox spend</div>
      </div>

      <h2 className="count">My registrations</h2>
      {mine.length ? (
        <div className="tablewrap"><table>
          <thead><tr><th>Event</th><th>Date</th><th>Place</th><th>Type</th><th>Ticket</th></tr></thead>
          <tbody>{mine.map((r) => (
            <tr key={r.id}>
              <td><Link to={`/events/${r.eventId}`}>{r.event.title}</Link></td>
              <td>{fmtDate(r.event.date)}</td>
              <td>{r.event.location}</td>
              <td>{r.paid ? 'Paid' : 'Free'}</td>
              <td><button className="link" onClick={() => setTicketReg(r)}>View ticket</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      ) : (
        <p className="empty">You have not registered for any events yet. <Link to="/explore">Explore events</Link></p>
      )}

      {ticketReg && <TicketModal reg={ticketReg} onClose={() => setTicketReg(null)} />}
    </main>
  );
}

// ---- Ticket modal: shows the QR code the organizer will scan ----
function TicketModal({ reg, onClose }) {
  const event = getEvent(reg.eventId);
  const payload = encodeTicket(reg);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(payload)}`;

  // Helper so the user can copy the code for testing the organizer's verifier
  const copyCode = () => navigator.clipboard?.writeText(payload);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>

        <h2>Your ticket</h2>
        <p className="meta">{event.title}</p>
        <p>
          {event.date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} · {event.time}
        </p>
        <p className="meta">{event.location}</p>

        <div className="qr-section">
          <img src={qrUrl} alt="Your ticket QR code" width={220} height={220} />
          <p className="note">
            Show this to the organizer at the entrance. They scan it to verify your registration.
          </p>
        </div>

        <p className="meta">Ticket holder: <strong>{reg.name}</strong></p>
        <p className="meta">Type: {reg.paid ? 'Paid' : 'Free'}</p>

        {/* Testing helper — copy the encoded payload to paste into the organizer's verifier */}
        <button className="link" onClick={copyCode} style={{ marginTop: 10 }}>
          Copy ticket code (for testing)
        </button>
      </div>
    </div>
  );
}