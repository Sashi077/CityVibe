// Top navigation bar. Shows different links depending on auth state:
//   - Logged-out: Login / Sign up
//   - Logged-in : greeting + dashboard link + Log out
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout, homePath } = useAuth();
  const nav = useNavigate();

  return (
    <header className="nav-bar">
      <nav className="wrap nav" aria-label="Main">
        {/* Logo → home */}
        <Link className="logo" to="/">City<span>Vibe</span></Link>

        {/* Primary links. NavLink adds `.active` styling to the current page. */}
        <div className="links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/explore">Explore events</NavLink>
          {user && <NavLink to={homePath[user.role]}>Dashboard</NavLink>}
        </div>

        {/* Auth area */}
        {user ? (
          <div className="auth">
            <span className="who">Hi, {user.name}</span>
            {/* Log out then redirect home */}
            <button className="su" onClick={() => { logout(); nav('/'); }}>Log out</button>
          </div>
        ) : (
          <div className="auth">
            <Link to="/login">Log in</Link>
            <Link className="su" to="/register">Sign up</Link>
          </div>
        )}
      </nav>
    </header>
  );
}