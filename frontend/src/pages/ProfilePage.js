import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import PropertyCard from '../components/property/PropertyCard';
import { FiEdit2, FiSave, FiPlusSquare, FiHome } from 'react-icons/fi';
import { formatPrice } from '../components/property/PropertyCard';
import './ProfilePage.css';

const CITIES = ['Nagpur', 'Amravati', 'Yavatmal', 'Akola', 'Washim'];

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [myProps, setMyProps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', contactNumber: user?.contactNumber || '', city: user?.city || '' });
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('listings');

  useEffect(() => {
    API.get('/properties/my-listings')
      .then(r => setMyProps(r.data.properties))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await API.put('/auth/profile', form);
      updateUser(res.data.user);
      toast.success('Profile updated!');
      setEditing(false);
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
    setSaving(false);
  };

  return (
    <div className="profile-page">
      <div className="container">
        {/* Header */}
        <div className="profile-header card">
          <div className="profile-avatar">{user?.name?.[0]}</div>
          <div className="profile-info">
            {editing ? (
              <div className="edit-form">
                <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} className="form-input" placeholder="Full Name" />
                <input value={form.contactNumber} onChange={e => setForm(f => ({...f, contactNumber: e.target.value}))} className="form-input" placeholder="Contact Number" />
                <select value={form.city} onChange={e => setForm(f => ({...f, city: e.target.value}))} className="form-input">
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={handleSave} disabled={saving} className="btn btn-primary btn-sm"><FiSave /> {saving ? 'Saving…' : 'Save'}</button>
                  <button onClick={() => setEditing(false)} className="btn btn-ghost btn-sm">Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <h1>{user?.name}</h1>
                <p className="profile-meta">{user?.email} · {user?.city}</p>
                <p className="profile-meta">📞 {user?.contactNumber}</p>
                <p className="profile-meta" style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  Member since {new Date(user?.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                </p>
              </>
            )}
          </div>
          {!editing && (
            <button onClick={() => setEditing(true)} className="btn btn-outline btn-sm edit-profile-btn">
              <FiEdit2 /> Edit Profile
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="profile-stats">
          <div className="stat-card"><span className="stat-num">{myProps.length}</span><span>My Listings</span></div>
          <div className="stat-card"><span className="stat-num">{myProps.filter(p => p.status === 'Available').length}</span><span>Active</span></div>
          <div className="stat-card"><span className="stat-num">{myProps.filter(p => p.status === 'Sold').length}</span><span>Sold</span></div>
          <div className="stat-card">
            <span className="stat-num">
              {myProps.length > 0 ? formatPrice(myProps.reduce((s, p) => s + p.price, 0) / myProps.length) : '—'}
            </span>
            <span>Avg. Price</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="profile-tabs">
          <button className={`tab-btn ${activeTab === 'listings' ? 'active' : ''}`} onClick={() => setActiveTab('listings')}>
            <FiHome /> My Listings ({myProps.length})
          </button>
        </div>

        {/* Listings */}
        {loading ? (
          <div className="loading-center"><div className="spinner" /></div>
        ) : myProps.length === 0 ? (
          <div className="empty-profile">
            <FiHome size={48} />
            <h3>No listings yet</h3>
            <p>Start by listing your first property</p>
            <Link to="/add-property" className="btn btn-primary"><FiPlusSquare /> List Property</Link>
          </div>
        ) : (
          <div className="grid-3">
            {myProps.map(p => <PropertyCard key={p._id} property={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
