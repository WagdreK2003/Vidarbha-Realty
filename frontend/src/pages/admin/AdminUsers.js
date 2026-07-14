import React, { useState, useEffect, useCallback } from 'react';
import { adminAPI } from '../../utils/api';
import AdminLayout from '../../components/admin/AdminLayout';
import toast from 'react-hot-toast';
import { FiSearch, FiLock, FiUnlock, FiChevronLeft, FiChevronRight, FiUser } from 'react-icons/fi';
import '../../components/admin/AdminLayout.css';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [toggling, setToggling] = useState(null);

  const fetchUsers = useCallback(async (s, p) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: p, limit: 12 });
      if (s) params.set('search', s);
      const res = await adminAPI.get(`/users?${params}`);
      setUsers(res.data.users);
      setPagination(res.data.pagination);
    } catch { toast.error('Failed to load users'); }
    setLoading(false);
  }, []);

  useEffect(() => { fetchUsers(search, page); }, [page, fetchUsers]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchUsers(search, 1);
  };

  const handleToggleBlock = async (userId, currentlyBlocked) => {
    setToggling(userId);
    try {
      await adminAPI.put(`/users/${userId}/block`);
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, isBlocked: !u.isBlocked } : u));
      toast.success(`User ${currentlyBlocked ? 'unblocked' : 'blocked'} successfully`);
    } catch { toast.error('Action failed'); }
    setToggling(null);
  };

  return (
    <AdminLayout>
      <h1 className="admin-page-title">User Management</h1>
      <p className="admin-page-sub">View and manage all registered users · {pagination.total} total</p>

      <div className="admin-table-wrap">
        {/* Search Bar */}
        <form className="search-bar" onSubmit={handleSearch}>
          <FiSearch style={{ color: 'var(--text-muted)', fontSize: 16, flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm">Search</button>
          {search && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setSearch(''); setPage(1); fetchUsers('', 1); }}>
              Clear
            </button>
          )}
        </form>

        {loading ? (
          <div className="loading-center" style={{ minHeight: 300 }}>
            <div className="spinner" />
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Contact</th>
                <th>City</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)' }}>
                    No users found
                  </td>
                </tr>
              ) : users.map(u => (
                <tr key={u._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: '50%', background: u.isBlocked ? '#E5E7EB' : 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
                        {u.name[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{u.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 13 }}>{u.contactNumber || '—'}</td>
                  <td>
                    <span style={{ fontSize: 13, background: 'var(--bg-subtle)', padding: '3px 10px', borderRadius: 20 }}>
                      {u.city}
                    </span>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {new Date(u.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td>
                    <span className={`badge ${u.isBlocked ? 'badge-sold' : 'badge-available'}`}>
                      {u.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <button
                      className={`btn btn-sm ${u.isBlocked ? 'btn-outline' : 'btn-ghost'}`}
                      style={u.isBlocked ? { color: 'var(--success)', borderColor: 'var(--success)' } : { color: 'var(--error)', borderColor: 'var(--error)' }}
                      onClick={() => handleToggleBlock(u._id, u.isBlocked)}
                      disabled={toggling === u._id}
                    >
                      {toggling === u._id ? '…' : u.isBlocked ? <><FiUnlock /> Unblock</> : <><FiLock /> Block</>}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
            <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}>
              <FiChevronLeft />
            </button>
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
              <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>
                {p}
              </button>
            ))}
            <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={page === pagination.pages}>
              <FiChevronRight />
            </button>
          </div>
        )}
      </div>

      {/* Stats summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginTop: 20 }}>
        {[
          { label: 'Total Registered', value: pagination.total, color: 'var(--primary)' },
          { label: 'Active Users', value: users.filter(u => !u.isBlocked).length + ' on this page', color: 'var(--success)' },
          { label: 'Blocked Users', value: users.filter(u => u.isBlocked).length + ' on this page', color: 'var(--error)' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{s.label}</span>
            <span style={{ fontWeight: 700, color: s.color, fontFamily: 'var(--font-display)' }}>{s.value}</span>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
