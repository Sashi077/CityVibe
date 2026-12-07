// Sign-up page.
// When role === 'organizer', the form expands with the verification fields
// the admin needs to review the application:
//   Organization name, Address, Organization phone, Your phone, Description.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { addOrganizer } from '../services/organizers.js';

export default function Register() {
  const { login, homePath } = useAuth();
  const nav = useNavigate();

  const [f, setF] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
    // Organizer-only verification fields:
    orgName: '',
    address: '',
    orgPhone: '',
    yourPhone: '',
    description: '',
  });

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const isOrg = f.role === 'organizer';

  const submit = (e) => {
    e.preventDefault();

    // 1. Log the user in (front-end mock auth).
    login({ name: f.name, email: f.email, role: f.role });

    // 2. If organizer, push the verification profile into the global store
    //    so the admin can review it before verifying.
    if (isOrg) {
      addOrganizer({
        yourName: f.name,
        email: f.email,
        orgName: f.orgName,
        address: f.address,
        orgPhone: f.orgPhone,
        yourPhone: f.yourPhone,
        description: f.description,
      });
    }

    nav(homePath[f.role]);
  };

  return (
    <main className="wrap page">
      <form className="authbox" onSubmit={submit}>
        <h1 className="h1">Create your account</h1>

        {/* Common fields (both roles) */}
        <label>Your name
          <input required placeholder="Your full name"
                 value={f.name} onChange={set('name')} />
        </label>
        <label>Phone number 
              <input required placeholder="+977-98-XXXXXXX"
                     value={f.yourPhone} onChange={set('yourPhone')} />
            </label>
        <label>Email
          <input type="email" required value={f.email} onChange={set('email')} />
        </label>
        <label>Password
          <input type="password" required minLength={6}
                 value={f.password} onChange={set('password')} />
        </label>

        <label>I want to
          <select value={f.role} onChange={set('role')}>
            <option value="user">Find and attend events</option>
            <option value="organizer">Organize events</option>
          </select>
        </label>

        {/* Organizer-only verification fields */}
        {isOrg && (
          <div className="org-fields">
            <p className="note">
              To verify you as an organizer, please provide the following details.
              The admin will review them before allowing you to publish paid events.
            </p>

            <label>Organization name *
              <input required placeholder="e.g. Lakeside Collective"
                     value={f.orgName} onChange={set('orgName')} />
            </label>

            <label>Address *
              <input required placeholder="Street, city"
                     value={f.address} onChange={set('address')} />
            </label>

            <label>Organization phone number *
              <input required placeholder="+977-1-XXXXXXX"
                     value={f.orgPhone} onChange={set('orgPhone')} />
            </label>

            <label>What type of organizer are you? *
              <textarea required rows={3}
                placeholder="e.g. We organize live music events and open mic nights around the city…"
                value={f.description} onChange={set('description')} />
            </label>
          </div>
        )}

        <button className="btn" type="submit">Sign up</button>

        <p className="note">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </main>
  );
}