import React, { useState, useEffect, useCallback } from 'react';
import { adminAPI } from '../../utils/api';
import AdminLayout from '../../components/admin/AdminLayout';
import { FiMessageSquare, FiChevronLeft, FiChevronRight, FiHome, FiMail } from 'react-icons/fi';
import '../../components/admin/AdminLayout.css';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState(null);

  const fetchMessages = useCallback(async (p) => {
    setLoading(true);
    try {
      const res = await adminAPI.get(`/messages?page=${p}&limit=10`);
      setMessages(res.data.messages);
      setPagination(res.data.pagination);
    } catch { }
    setLoading(false);
  }, []);

  useEffect(() => { fetchMessages(page); }, [page, fetchMessages]);

  return (
    <AdminLayout>
      <h1 className="admin-page-title">Messages Monitor</h1>
      <p className="admin-page-sub">Platform-wide messaging activity · {pagination.total} total conversations</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Messages', val: pagination.total, icon: <FiMessageSquare />, color: '#3B82F6', bg: '#EBF5FF' },
          { label: 'Unread', val: messages.filter(m => !m.isRead).length + ' on page', icon: <FiMail />, color: '#D97706', bg: '#FFF8E7' },
          { label: 'Read', val: messages.filter(m => m.isRead).length + ' on page', icon: <FiMail />, color: '#2E7D4F', bg: '#E8F5EE' },
        ].map((s, i) => (
          <div key={i} className="stat-card-admin">
            <div className="stat-icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            <div>
              <div className="num" style={{ color: s.color, fontSize: '1.3rem' }}>{s.val}</div>
              <div className="lbl">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-table-wrap">
        <div className="admin-table-header">
          <h3>All Conversations</h3>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Click a row to expand</span>
        </div>

        {loading ? (
          <div className="loading-center" style={{ minHeight: 300 }}><div className="spinner" /></div>
        ) : (
          <div>
            {messages.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 24px', color: 'var(--text-muted)' }}>
                <FiMessageSquare size={40} style={{ opacity: 0.2, margin: '0 auto 12px' }} />
                <p>No messages yet</p>
              </div>
            ) : messages.map(m => (
              <div key={m._id}>
                <div
                  onClick={() => setExpanded(expanded === m._id ? null : m._id)}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 2fr auto',
                    gap: 16,
                    padding: '14px 20px',
                    borderBottom: '1px solid var(--border)',
                    cursor: 'pointer',
                    background: expanded === m._id ? 'var(--bg-subtle)' : (m.isRead ? 'white' : '#FFFBF8'),
                    transition: 'background 0.15s',
                    alignItems: 'center'
                  }}
                >
                  {/* From */}
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 3, textTransform: 'uppercase', letterSpacing: 0.5 }}>From</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                        {m.sender?.name?.[0] || 'U'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{m.sender?.name || 'Unknown'}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.sender?.email}</div>
                      </div>
                    </div>
                  </div>

                  {/* To */}
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 3, textTransform: 'uppercase', letterSpacing: 0.5 }}>To</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#6B7280', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                        {m.receiver?.name?.[0] || 'U'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{m.receiver?.name || 'Unknown'}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.receiver?.email}</div>
                      </div>
                    </div>
                  </div>

                  {/* Subject + property */}
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 4 }}>{m.subject}</div>
                    {m.property && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--primary)' }}>
                        <FiHome size={10} /> {m.property.title} · {m.property.city}
                      </div>
                    )}
                  </div>

                  {/* Meta */}
                  <div style={{ textAlign: 'right' }}>
                    <span className={`badge ${m.isRead ? 'badge-available' : 'badge-primary'}`} style={{ marginBottom: 6, display: 'inline-block' }}>
                      {m.isRead ? 'Read' : 'Unread'}
                    </span>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      {new Date(m.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                  </div>
                </div>

                {/* Expanded content */}
                {expanded === m._id && (
                  <div style={{ padding: '16px 24px 20px', background: '#FFFDF9', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ background: 'white', borderRadius: 10, border: '1px solid var(--border)', padding: '14px 18px' }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Message Content:</div>
                      <p style={{ fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.7 }}>{m.message}</p>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>
                      Sent {new Date(m.createdAt).toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
            <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}><FiChevronLeft /></button>
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
              <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
            ))}
            <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={page === pagination.pages}><FiChevronRight /></button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
