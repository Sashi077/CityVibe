// Admin dashboard.
//   - Reads organizer applications from services/organizers.js
//   - Verify / Unverify toggle
//   - "Review" button opens a modal with the organizer's submitted details
import { useState } from 'react';
import { EVENTS, fmtDate } from '../services/events.js';
import { getRegistrationCount, getAllRegistrations } from '../services/registrations.js';
import { getAllOrganizers, setVerified } from '../services/organizers.js';

export default function AdminDashboard() {
  const [orgs, setOrgs] = useState(() => getAllOrganizers());
  const [events, setEvents] = useState(EVENTS);
  const [reviewing, setReviewing] = useState(null);

  const toggleVerify = (id) => {
    setVerified(id, !orgs.find((o) => o.id === id).verified, 'admin');
    setOrgs(getAllOrganizers());
  };

  const removeEvent = (id) => setEvents(events.filter((e) => e.id !== id));
  const totalRegs = getAllRegistrations().length;

  return (
    <main className="wrap page">
      <h1 className="h1">Admin dashboard</h1>

      <div className="stats">
        <div className="stat"><b>{orgs.length}</b>Organizers</div>
        <div className="stat"><b>{orgs.filter((o) => !o.verified).length}</b>Awaiting verification</div>
        <div className="stat"><b>{events.length}</b>Live events</div>
        <div className="stat"><b>{totalRegs}</b>Total registrations</div>
      </div>

      <h2 className="count">Organizer verification</h2>
      <div className="tablewrap"><table>
        <thead><tr>
          <th>Organization</th><th>Contact person</th><th>Email</th>
          <th>Status</th><th>Review</th><th>Action</th>
        </tr></thead>
        <tbody>{orgs.map((o) => (
          <tr key={o.id}>
            <td><strong>{o.orgName}</strong></td>
            <td>{o.yourName}</td>
            <td>{o.email}</td>
            <td>{o.verified ? 'Verified' : 'Pending'}</td>
            <td><button className="link" onClick={() => setReviewing(o)}>Review</button></td>
            <td>
              <button
                className={`link ${o.verified ? 'danger' : ''}`}
                onClick={() => toggleVerify(o.id)}
              >
                {o.verified ? 'Unverify' : 'Verify'}
              </button>
            </td>
          </tr>
        ))}</tbody>
      </table></div>

      <h2 className="count">Event moderation</h2>
      <div className="tablewrap"><table>
        <thead><tr>
          <th>Event</th><th>Date</th><th>Place</th><th>Registrations</th><th></th>
        </tr></thead>
        <tbody>{events.map((e) => (
          <tr key={e.id}>
            <td>{e.title}</td>
            <td>{fmtDate(e.date)}</td>
            <td>{e.location}</td>
            <td>{getRegistrationCount(e.id)}</td>
            <td><button className="link danger" onClick={() => removeEvent(e.id)}>Remove</button></td>
          </tr>
        ))}</tbody>
      </table></div>

      {reviewing && (
        <ReviewModal
          org={reviewing}
          onClose={() => setReviewing(null)}
          onVerify={() => { toggleVerify(reviewing.id); setReviewing(null); }}
        />
      )}
    </main>
  );
}

// ---- Review modal: shows the organizer's full application ----
function ReviewModal({ org, onClose, onVerify }) {
  const fmt = (iso) => iso
    ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : '—';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>

        <h2>{org.orgName}</h2>
        <p className="meta">Applied on {fmt(org.appliedAt)}</p>

        <dl className="dl">
          <dt>Contact person</dt><dd>{org.yourName}</dd>
          <dt>Email</dt><dd>{org.email}</dd>
          <dt>Address</dt><dd>{org.address}</dd>
          <dt>Organization phone</dt><dd>{org.orgPhone}</dd>
          <dt>Personal phone</dt><dd>{org.yourPhone}</dd>
          <dt>Status</dt>
          <dd>{org.verified ? `Verified on ${fmt(org.verifiedAt)} by ${org.verifiedBy || 'admin'}` : 'Pending verification'}</dd>
        </dl>

        <h3>Type of organizer</h3>
        <p>{org.description}</p>

        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
          <button className="btn" onClick={onVerify}>
            {org.verified ? 'Unverify organizer' : 'Verify organizer'}
          </button>
          <button className="link" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}