import { Link, useLocation } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';

function Navbar() {
  const { favourites } = useStudents();
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">🎓</span>
        <span className="brand-name">EduTrack</span>
      </div>

      <div className="navbar-links">
        <Link to="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`}>
          All Students
        </Link>

        <Link
          to="/favourites"
          className={`nav-link ${pathname === '/favourites' ? 'active' : ''}`}
        >
          Favourites
          {favourites.length > 0 && (
            <span className="badge">{favourites.length}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
