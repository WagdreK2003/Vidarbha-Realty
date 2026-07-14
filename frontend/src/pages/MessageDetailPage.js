import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiHome, FiSend } from 'react-icons/fi';

export default function MessageDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);

  const fetch = () => API.get(`/messages/${id}`).then(r => setMsg(r.data.message)).catch(() => {}).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, [id]);

  const handleReply = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setSending(true);
    try {
      await API.post(`/messages/reply/${id}`, { message: reply });
      toast.success('Reply sent!');
      setReply('');
      fetch();
    } catch (err) { toast.error(err.response?.data?.message || 'Could not send reply'); }
    setSending(false);
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!msg) return <div className="container" style={{ padding: '40px 24px' }}><p>Message not found.</p></div>;

  const allMessages = [msg, ...(msg.replies || [])];

  return (
    <div style={{ padding: '28px 0 80px' }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <Link to="/messages" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--text-muted)' }}>
            <FiArrowLeft /> Back to Messages
          </Link>
        </div>

        {/* Property ref */}
        {msg.property && (
          <Link to={`/properties/${msg.property._id}`} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', marginBottom: 20, textDecoration: 'none', color: 'inherit' }}>
            <div style={{ width: 36, height: 36, background: '#FDEEE7', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
              <FiHome />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{msg.property.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{msg.property.city} · ₹{msg.property.price?.toLocaleString('en-IN')}</div>
            </div>
          </Link>
        )}

        <h2 style={{ fontSize: '1.2rem', marginBottom: 20 }}>{msg.subject}</h2>

        {/* Thread */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
          {allMessages.map((m, i) => {
            const isMe = m.sender?._id === user?._id || m.sender === user?._id;
            return (
              <div key={m._id || i} style={{ display: 'flex', gap: 12, flexDirection: isMe ? 'row-reverse' : 'row' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: isMe ? 'var(--primary)' : '#6B7280', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 14, flexShrink: 0 }}>
                  {(m.sender?.name || 'U')[0]}
                </div>
                <div style={{ maxWidth: '72%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexDirection: isMe ? 'row-reverse' : 'row' }}>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{m.sender?.name}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{new Date(m.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div style={{ background: isMe ? 'var(--primary)' : 'white', color: isMe ? 'white' : 'var(--text-primary)', border: isMe ? 'none' : '1px solid var(--border)', borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px', padding: '12px 16px', fontSize: 14, lineHeight: 1.6 }}>
                    {m.message}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reply box */}
        <form onSubmit={handleReply} className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 12 }}>Send Reply</h3>
          <textarea rows={3} value={reply} onChange={e => setReply(e.target.value)} placeholder="Type your reply…" className="form-input" required maxLength={1000} style={{ marginBottom: 12 }} />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" disabled={sending} className="btn btn-primary">
              <FiSend /> {sending ? 'Sending…' : 'Send Reply'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
