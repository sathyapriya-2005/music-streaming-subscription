import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const userLinks = [
    { to: '/dashboard', label: '🏠 Dashboard' },
    { to: '/plans', label: '🎵 Plans' },
    { to: '/my-subscription', label: '📋 My Subscription' }
  ];

  const adminLinks = [
    { to: '/admin', label: '📊 Dashboard' },
    { to: '/admin/plans', label: '🎵 Manage Plans' },
    { to: '/admin/subscriptions', label: '📋 Subscriptions' },
    { to: '/admin/users', label: '👥 Users' }
  ];

  const links = user?.role === 'admin' ? adminLinks : userLinks;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'}>
          🎧 MusicStream
        </Link>
      </div>

      <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={isActive(link.to) ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="navbar-user">
        <span className="user-info">
          <span className={`role-badge ${user?.role}`}>{user?.role?.toUpperCase()}</span>
          {user?.name}
        </span>
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
