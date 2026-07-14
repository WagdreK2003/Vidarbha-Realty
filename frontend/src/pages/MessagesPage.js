import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import { FiInbox, FiSend, FiMessageSquare, FiHome } from 'react-icons/fi';
import './MessagesPage.css';

function MessageList({ messages, type }) {
  if (messages.length === 0) return (
    <div className="msg-empty">
      <FiMessageSquare size={40} />
      <p>No messages yet</p>
    </div>
  );

  return (
    <div className="msg-list">
      {messages.map(m => {
        const other = type === 'inbox' ? m.sender : m.receiver;
        return (
          <Link to={`/messages/${m._id}`} key={m._id} className={`msg-item ${!m.isRead && type === 'inbox' ? 'unread' : ''}`}>
            <div className="msg-av">{other?.name?.[0] || 'U'}</div>
            <div className="msg-body">
              <div className="msg-row">
                <span className="msg-from">{other?.name}</span>
                <span className="msg-date">{new Date(m.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
              </div>
              <div className="msg-subject">{m.subject}</div>
              <div className="msg-preview">{m.message}</div>
              {m.property && (
                <div className="msg-prop"><FiHome size={12} /> {m.property.title} · {m.property.city}</div>
              )}
            </div>
            {!m.isRead && type === 'inbox' && <div className="unread-dot" />}
          </Link>
        );
      })}
    </div>
  );
}

export default function MessagesPage() {
  const [activeTab, setActiveTab] = useState('inbox');
  const [inbox, setInbox] = useState([]);
  const [sent, setSent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([API.get('/messages/inbox'), API.get('/messages/sent')])
      .then(([inboxRes, sentRes]) => { setInbox(inboxRes.data.messages); setSent(sentRes.data.messages); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const unreadCount = inbox.filter(m => !m.isRead).length;

  return (
    <div className="messages-page">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="page-header" style={{ textAlign: 'left' }}>
          <h1>Messages</h1>
          <p style={{ color: 'var(--text-muted)' }}>{unreadCount > 0 ? `${unreadCount} unread message${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}</p>
        </div>

        <div className="msg-tabs">
          <button className={`tab-btn ${activeTab === 'inbox' ? 'active' : ''}`} onClick={() => setActiveTab('inbox')}>
            <FiInbox /> Inbox
            {unreadCount > 0 && <span className="tab-badge">{unreadCount}</span>}
          </button>
          <button className={`tab-btn ${activeTab === 'sent' ? 'active' : ''}`} onClick={() => setActiveTab('sent')}>
            <FiSend /> Sent ({sent.length})
          </button>
        </div>

        {loading ? (
          <div className="loading-center"><div className="spinner" /></div>
        ) : (
          <div className="card" style={{ overflow: 'hidden' }}>
            {activeTab === 'inbox' && <MessageList messages={inbox} type="inbox" />}
            {activeTab === 'sent' && <MessageList messages={sent} type="sent" />}
          </div>
        )}
      </div>
    </div>
  );
}
