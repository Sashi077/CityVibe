import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout, homePath } = useAuth();
  const nav = useNavigate();
  return (
    <header className="nav-bar">
      <nav className="wrap nav" aria-label="Main">
        <Link className="logo" to="/">City<span>Vibe</span></Link>
        <div className="links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/explore">Explore events</NavLink>
          {user && <NavLink to={homePath[user.role]}>Dashboard</NavLink>}
        </div>
        {user ? (
          <div className="auth">
            <span className="who">Hi, {user.name}</span>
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