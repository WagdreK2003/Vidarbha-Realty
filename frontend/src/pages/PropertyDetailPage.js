import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { FALLBACK_PROPERTY_IMAGE, getImageUrl } from '../utils/media';
import toast from 'react-hot-toast';
import { FiMapPin, FiPhone, FiMail, FiHeart, FiShare2, FiMaximize2, FiDroplet, FiTag, FiEdit, FiTrash2, FiMessageSquare, FiArrowLeft, FiEye } from 'react-icons/fi';
import { formatPrice } from '../components/property/PropertyCard';
import './PropertyDetailPage.css';
import { FaBed } from "react-icons/fa";
export default function PropertyDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [saved, setSaved] = useState(false);
  const [msgForm, setMsgForm] = useState({ subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [showMsgForm, setShowMsgForm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    API.get(`/properties/${id}`)
      .then(r => {
        setProperty(r.data.property);
        if (user) setSaved(user.savedProperties?.includes(r.data.property._id));
      })
      .catch(() => navigate('/properties'))
      .finally(() => setLoading(false));
  }, [id, user, navigate]);

  const handleSave = async () => {
    if (!user) { toast.error('Please login to save properties'); return; }
    try {
      const res = await API.post(`/properties/save/${id}`);
      setSaved(res.data.saved);
      toast.success(res.data.message);
    } catch { toast.error('Could not update saved status'); }
  };

  const handleSendMsg = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to send a message'); navigate('/login'); return; }
    setSending(true);
    try {
      await API.post('/messages/send', { ...msgForm, propertyId: id });
      toast.success('Message sent successfully!');
      setMsgForm({ subject: '', message: '' });
      setShowMsgForm(false);
    } catch (err) { toast.error(err.response?.data?.message || 'Could not send message'); }
    setSending(false);
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    setDeleting(true);
    try {
      await API.delete(`/properties/${id}`);
      toast.success('Property deleted');
      navigate('/profile');
    } catch { toast.error('Could not delete property'); }
    setDeleting(false);
  };

  if (loading) return <div className="loading-center" style={{ minHeight: 500 }}><div className="spinner" /></div>;
  if (!property) return null;

  const isOwner = user?._id === property.owner?._id;
  const imgs = property.images?.length > 0
    ? property.images.map(getImageUrl)
    : [FALLBACK_PROPERTY_IMAGE];

  return (
    <div className="detail-page">
      <div className="container">
        <div className="detail-breadcrumb">
          <button onClick={() => navigate(-1)} className="back-btn"><FiArrowLeft /> Back</button>
          <span>{property.city} / {property.propertyType}</span>
        </div>

        <div className="detail-layout">
          {/* Left: Images + Info */}
          <div className="detail-main">
            {/* Gallery */}
            <div className="gallery">
              <div className="gallery-main">
                <img src={imgs[activeImg]} alt={property.title}
                  onError={e => { e.target.src = FALLBACK_PROPERTY_IMAGE; }} />
                <span className={`badge ${property.status === 'Available' ? 'badge-available' : 'badge-sold'} gallery-status`}>
                  {property.status}
                </span>
              </div>
              {imgs.length > 1 && (
                <div className="gallery-thumbs">
                  {imgs.map((img, i) => (
                    <button key={i} className={`thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                      <img src={img} alt={`view ${i + 1}`} onError={e => { e.target.src = FALLBACK_PROPERTY_IMAGE; }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="detail-info card" style={{ padding: 28, marginTop: 24 }}>
              <div className="detail-top">
                <div>
                  <h1 className="detail-title">{property.title}</h1>
                  <div className="detail-location"><FiMapPin /> {property.area}, {property.city}</div>
                </div>
                <div className="detail-actions">
                  <button className={`icon-btn ${saved ? 'active' : ''}`} onClick={handleSave} title={saved ? 'Remove from saved' : 'Save'}>
                    <FiHeart />
                  </button>
                  <button className="icon-btn" onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }} title="Copy link">
                    <FiShare2 />
                  </button>
                  {isOwner && <>
                    <Link to={`/edit-property/${id}`} className="icon-btn" title="Edit"><FiEdit /></Link>
                    <button className="icon-btn danger" onClick={handleDelete} disabled={deleting} title="Delete"><FiTrash2 /></button>
                  </>}
                </div>
              </div>

              <div className="detail-price">{formatPrice(property.price)}</div>

              <div className="detail-chips">
                <span className="chip"><FiTag /> {property.propertyType}</span>
                {property.bedrooms && <span className="chip"><FaBed /> {property.bedrooms} Bedroom{property.bedrooms > 1 ? 's' : ''}</span>}
                {property.bathrooms && <span className="chip"><FiDroplet /> {property.bathrooms} Bathroom{property.bathrooms > 1 ? 's' : ''}</span>}
                {property.squareFeet && <span className="chip"><FiMaximize2 /> {property.squareFeet.toLocaleString()} sq.ft</span>}
                <span className="chip"><FiEye /> {property.views} views</span>
              </div>

              <div className="divider" />
              <h3 style={{ marginBottom: 12, fontSize: '1rem' }}>About this Property</h3>
              <p className="detail-desc">{property.description}</p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 16 }}>
                Listed on {new Date(property.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>

          {/* Right: Owner + Message */}
          <div className="detail-sidebar">
            {/* Owner Card */}
            <div className="card owner-card">
              <h3>Listed By</h3>
              <div className="owner-info">
                <div className="owner-avatar">{property.owner?.name?.[0] || 'U'}</div>
                <div>
                  <strong>{property.owner?.name}</strong>
                  <span><FiMapPin /> {property.owner?.city}</span>
                </div>
              </div>
              <div className="owner-contact">
                <a href={`tel:${property.owner?.contactNumber}`} className="contact-btn">
                  <FiPhone /> {property.owner?.contactNumber}
                </a>
              </div>
              {!isOwner && (
                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}
                  onClick={() => { if (!user) { toast.error('Please login to send message'); navigate('/login'); return; } setShowMsgForm(v => !v); }}>
                  <FiMessageSquare /> Send Message
                </button>
              )}
              {isOwner && (
                <div className="owner-note">This is your listing</div>
              )}
            </div>

            {/* Message Form */}
            {showMsgForm && !isOwner && (
              <div className="card" style={{ padding: 20, marginTop: 16 }}>
                <h3 style={{ marginBottom: 16, fontSize: '1rem' }}>Send Enquiry</h3>
                <form onSubmit={handleSendMsg} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input type="text" required value={msgForm.subject} onChange={e => setMsgForm(f => ({ ...f, subject: e.target.value }))}
                      placeholder={`Inquiry about ${property.title}`} className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea required rows={4} value={msgForm.message} onChange={e => setMsgForm(f => ({ ...f, message: e.target.value }))}
                      placeholder="Hi, I am interested in this property. Could you please share more details?" className="form-input" />
                  </div>
                  <button type="submit" disabled={sending} className="btn btn-primary" style={{ justifyContent: 'center' }}>
                    {sending ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              </div>
            )}

            {/* Location Info */}
            <div className="card" style={{ padding: 20, marginTop: 16 }}>
              <h3 style={{ marginBottom: 12, fontSize: '1rem' }}>Location Details</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="loc-row"><FiMapPin /> <span><strong>Area:</strong> {property.area}</span></div>
                <div className="loc-row"><FiMapPin /> <span><strong>City:</strong> {property.city}</span></div>
                <div className="loc-row"><FiMapPin /> <span><strong>State:</strong> Maharashtra</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
