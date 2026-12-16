import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">JobConnect</Link>
      <div className="nav-links">
        <Link to="/">Browse Jobs</Link>

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        )}

        {user?.role === 'seeker' && (
          <Link to="/seeker-dashboard">My Applications</Link>
        )}

        {user?.role === 'employer' && (
          <>
            <Link to="/post-job">Post a Job</Link>
            <Link to="/employer-dashboard">Employer Dashboard</Link>
          </>
        )}

        {user?.role === 'admin' && (
          <Link to="/admin-dashboard">Admin Panel</Link>
        )}

        {user && (
          <>
            <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
              Hi, {user.name} ({user.role})
            </span>
            <button onClick={handleLogout} className="btn btn-outline">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
