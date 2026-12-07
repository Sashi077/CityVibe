// Login page. Demo only — creates a fake user object from the entered email
// and the selected role. Replace submit() with a real API call later.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login, homePath } = useAuth();
  const nav = useNavigate();

  const [f, setF] = useState({ email: '', password: '', role: 'user' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // Derive a display name from the email's local part
    login({ name: f.email.split('@')[0], email: f.email, role: f.role });
    nav(homePath[f.role]); // send to the role's dashboard
  };

  return (
    <main className="wrap page">
      <form className="authbox" onSubmit={submit}>
        <h1 className="h1">Log in</h1>

        <label>Email
          <input type="email" required value={f.email} onChange={set('email')} />
        </label>

        <label>Password
          <input type="password" required minLength={6} value={f.password} onChange={set('password')} />
        </label>

        <label>Log in as (demo only)
          <select value={f.role} onChange={set('role')}>
            <option value="user">User</option>
            <option value="organizer">Organizer</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <button className="btn" type="submit">Log in</button>

        <p className="note">New here? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  );
}