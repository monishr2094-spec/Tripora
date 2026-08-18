import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Compass, MapPin } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/plan', label: 'Plan Trip' },
  { to: '/chat', label: 'Chat' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/tips', label: 'Travel Tips' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-logo" onClick={close}>
          <Compass size={28} className="logo-icon" />
          <span className="logo-text">
            Tripora
            <small>Your AI Travel Guide</small>
          </span>
        </Link>

        <nav className={`navbar-links ${open ? 'open' : ''}`}>
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={close}
            >
              {label}
            </NavLink>
          ))}
          <button
            className="btn btn-primary btn-nav-mobile"
            onClick={() => { close(); navigate('/explore'); }}
          >
            <MapPin size={16} />
            Start Exploring
          </button>
        </nav>

        <button className="btn btn-primary btn-nav-desktop" onClick={() => navigate('/explore')}>
          <MapPin size={16} />
          Start Exploring
        </button>

        <button className="navbar-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
