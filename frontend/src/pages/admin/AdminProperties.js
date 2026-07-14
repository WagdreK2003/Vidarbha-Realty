import React, { useState, useEffect, useCallback } from 'react';
import { adminAPI } from '../../utils/api';
import AdminLayout from '../../components/admin/AdminLayout';
import toast from 'react-hot-toast';
import { FiSearch, FiTrash2, FiEye, FiChevronLeft, FiChevronRight, FiExternalLink } from 'react-icons/fi';
import '../../components/admin/AdminLayout.css';

const CITIES = ['', 'Nagpur', 'Amravati', 'Yavatmal', 'Akola', 'Washim'];

const formatPrice = (price) => {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`;
  return `₹${price?.toLocaleString('en-IN')}`;
};

export default function AdminProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState(null);

  const fetchProperties = useCallback(async (s, c, p) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: p, limit: 10 });
      if (s) params.set('search', s);
      if (c) params.set('city', c);
      const res = await adminAPI.get(`/properties?${params}`);
      setProperties(res.data.properties);
      setPagination(res.data.pagination);
    } catch { toast.error('Failed to load properties'); }
    setLoading(false);
  }, []);

  useEffect(() => { fetchProperties(search, cityFilter, page); }, [page, cityFilter, fetchProperties]);

  const handleSearch = (e) => { e.preventDefault(); setPage(1); fetchProperties(search, cityFilter, 1); };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Remove listing: "${title}"?`)) return;
    setDeleting(id);
    try {
      await adminAPI.delete(`/properties/${id}`);
      setProperties(prev => prev.filter(p => p._id !== id));
      setPagination(prev => ({ ...prev, total: prev.total - 1 }));
      toast.success('Property removed');
    } catch { toast.error('Failed to remove property'); }
    setDeleting(null);
  };

  return (
    <AdminLayout>
      <h1 className="admin-page-title">Property Management</h1>
      <p className="admin-page-sub">Review and manage all property listings · {pagination.total} total</p>

      <div className="admin-table-wrap">
        {/* Filters */}
        <form className="search-bar" onSubmit={handleSearch} style={{ flexWrap: 'wrap' }}>
          <FiSearch style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search title or area…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select
            value={cityFilter}
            onChange={e => { setCityFilter(e.target.value); setPage(1); fetchProperties(search, e.target.value, 1); }}
            style={{ padding: '8px 12px', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)', fontSize: 14, background: 'white', cursor: 'pointer' }}
          >
            {CITIES.map(c => <option key={c} value={c}>{c || 'All Cities'}</option>)}
          </select>
          <button type="submit" className="btn btn-primary btn-sm">Search</button>
          {(search || cityFilter) && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setSearch(''); setCityFilter(''); setPage(1); fetchProperties('', '', 1); }}>
              Clear
            </button>
          )}
        </form>

        {loading ? (
          <div className="loading-center" style={{ minHeight: 300 }}><div className="spinner" /></div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Owner</th>
                  <th>City</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Listed</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.length === 0 ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)' }}>
                      No properties found
                    </td>
                  </tr>
                ) : properties.map(p => (
                  <tr key={p._id}>
                    <td style={{ maxWidth: 200 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 180 }}>
                        {p.title}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.area}</div>
                    </td>
                    <td>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{p.owner?.name || '—'}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.owner?.email}</div>
                    </td>
                    <td>
                      <span style={{ fontSize: 12, background: 'var(--bg-subtle)', padding: '3px 8px', borderRadius: 12 }}>
                        {p.city}
                      </span>
                    </td>
                    <td style={{ fontSize: 13 }}>{p.propertyType}</td>
                    <td style={{ fontSize: 13, fontWeight: 600, color: 'var(--primary)', whiteSpace: 'nowrap' }}>
                      {formatPrice(p.price)}
                    </td>
                    <td>
                      <span className={`badge ${p.status === 'Available' ? 'badge-available' : 'badge-sold'}`}>
                        {p.status}
                      </span>
                    </td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {new Date(p.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <a
                          href={`/properties/${p._id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-ghost btn-sm"
                          title="View listing"
                          style={{ padding: '5px 8px' }}
                        >
                          <FiExternalLink />
                        </a>
                        <button
                          className="btn btn-sm"
                          style={{ padding: '5px 8px', color: 'var(--error)', border: '1.5px solid var(--error)', background: 'white', borderRadius: 'var(--radius-sm)', cursor: 'pointer', transition: 'all 0.2s' }}
                          onClick={() => handleDelete(p._id, p.title)}
                          disabled={deleting === p._id}
                          title="Remove listing"
                        >
                          {deleting === p._id ? '…' : <FiTrash2 />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
            <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}><FiChevronLeft /></button>
            {Array.from({ length: Math.min(pagination.pages, 7) }, (_, i) => i + 1).map(p => (
              <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
            ))}
            {pagination.pages > 7 && <span style={{ alignSelf: 'center', color: 'var(--text-muted)' }}>…</span>}
            <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={page === pagination.pages}><FiChevronRight /></button>
          </div>
        )}
      </div>

      {/* Summary bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginTop: 20 }}>
        {[
          { label: 'Total Listings', val: pagination.total, color: 'var(--primary)' },
          { label: 'Available', val: properties.filter(p => p.status === 'Available').length + ' on page', color: 'var(--success)' },
          { label: 'Sold', val: properties.filter(p => p.status === 'Sold').length + ' on page', color: 'var(--text-muted)' },
          { label: 'Filtered by', val: cityFilter || 'All Cities', color: '#3B82F6' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.label}</span>
            <span style={{ fontWeight: 700, color: s.color, fontSize: 13 }}>{s.val}</span>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
