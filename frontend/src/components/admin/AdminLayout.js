import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiHome, FiUsers, FiList, FiMessageSquare, FiLogOut, FiGrid } from 'react-icons/fi';
import './AdminLayout.css';

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const admin = JSON.parse(localStorage.getItem('adminUser') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  return (
    <div className="admin-wrap">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="brand-icon"><FiHome /></div>
          <div>
            <div className="brand-name">VidarbhaRealty</div>
            <div className="brand-sub">Admin Panel</div>
          </div>
        </div>

        <nav className="admin-nav">
          <NavLink to="/admin/dashboard"><FiGrid /> Dashboard</NavLink>
          <NavLink to="/admin/users"><FiUsers /> Users</NavLink>
          <NavLink to="/admin/properties"><FiList /> Properties</NavLink>
          <NavLink to="/admin/messages"><FiMessageSquare /> Messages</NavLink>
        </nav>

        <div className="admin-user">
          <div className="admin-av">{admin.name?.[0] || 'A'}</div>
          <div>
            <div className="admin-name">{admin.name || 'Admin'}</div>
            <div className="admin-role">{admin.role || 'superadmin'}</div>
          </div>
          <button onClick={handleLogout} title="Logout"><FiLogOut /></button>
        </div>
      </aside>

      <main className="admin-content">{children}</main>
    </div>
  );
}
