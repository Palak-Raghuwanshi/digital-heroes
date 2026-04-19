import { Link } from 'react-router-dom';
import { useAuthStore } from '../utils/authStore';
import './Navigation.css';

export default function Navigation() {
  const { isAuthenticated, user, logout } = useAuthStore();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          ⛳ Golf Hero
        </Link>
        
        <ul className="nav-menu">
          {isAuthenticated ? (
            <>
              <li><Link to="/dashboard" className="nav-link">Dashboard</Link></li>
              <li><Link to="/score-entry" className="nav-link">Enter Score</Link></li>
              <li><Link to="/charities" className="nav-link">Charities</Link></li>
              <li><Link to="/draws" className="nav-link">Draws</Link></li>
              {user?.role === 'admin' && (
                <li><Link to="/admin" className="nav-link admin">Admin</Link></li>
              )}
              <li>
                <button onClick={logout} className="nav-link logout">
                  Logout ({user?.firstName})
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="nav-link">Login</Link></li>
              <li><Link to="/register" className="nav-link">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
