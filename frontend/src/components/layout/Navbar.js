import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';
import { FiHome, FiMenu, FiX, FiUser, FiLogOut, FiPlusSquare, FiMessageSquare, FiHeart, FiChevronDown } from 'react-icons/fi';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (user) {
      API.get('/messages/unread-count').then(r => setUnread(r.data.count)).catch(() => {});
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon"><FiHome /></div>
          <span>Vidarbha<strong>Realty</strong></span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/properties" onClick={() => setMenuOpen(false)}>Properties</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/services" onClick={() => setMenuOpen(false)}>Services</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <Link to="/add-property" className="btn btn-primary btn-sm">
                <FiPlusSquare /> List Property
              </Link>
              <div className="user-menu-wrap">
                <button className="user-menu-btn" onClick={() => setUserMenuOpen(v => !v)}>
                  <div className="avatar">{user.name[0]}</div>
                  <span className="user-name">{user.name.split(' ')[0]}</span>
                  {unread > 0 && <span className="badge-dot">{unread}</span>}
                  <FiChevronDown />
                </button>
                {userMenuOpen && (
                  <div className="user-dropdown">
                    <div className="dropdown-header">
                      <strong>{user.name}</strong>
                      <small>{user.city}</small>
                    </div>
                    <Link to="/profile" onClick={() => setUserMenuOpen(false)}><FiUser /> Profile</Link>
                    <Link to="/messages" onClick={() => setUserMenuOpen(false)}>
                      <FiMessageSquare /> Messages {unread > 0 && <span className="unread-pill">{unread}</span>}
                    </Link>
                    <Link to="/saved" onClick={() => setUserMenuOpen(false)}><FiHeart /> Saved</Link>
                    <div className="dropdown-divider" />
                    <button onClick={handleLogout}><FiLogOut /> Logout</button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
          <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </nav>
  );
}
