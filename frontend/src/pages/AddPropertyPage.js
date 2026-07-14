import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { FiUpload, FiX } from 'react-icons/fi';
import './AddPropertyPage.css';

const CITIES = ['Nagpur', 'Amravati', 'Yavatmal', 'Akola', 'Washim'];
const TYPES = ['House', 'Flat', 'Plot', 'Villa', 'Shop', 'Office', 'Warehouse', 'Farm Land'];

export default function AddPropertyPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', price: '', city: '', area: '', propertyType: '', bedrooms: '', bathrooms: '', squareFeet: '' });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleImages = (e) => {
    const files = Array.from(e.target.files).slice(0, 6);
    setImages(files);
    setPreviews(files.map(f => URL.createObjectURL(f)));
  };

  const removeImage = (i) => {
    setImages(prev => prev.filter((_, idx) => idx !== i));
    setPreviews(prev => prev.filter((_, idx) => idx !== i));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.city || !form.propertyType) { toast.error('Please select a city and property type'); return; }
    setLoading(true);
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => v && data.append(k, v));
    images.forEach(img => data.append('images', img));
    try {
      const res = await API.post('/properties', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Property listed successfully!');
      navigate(`/properties/${res.data.property._id}`);
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to list property'); }
    setLoading(false);
  };

  return (
    <div className="add-prop-page">
      <div className="container">
        <div className="page-header">
          <h1>List Your Property</h1>
          <p>Fill in the details below to list your property on VidarbhaRealty</p>
        </div>

        <form onSubmit={handleSubmit} className="prop-form card">
          <section className="form-section">
            <h2>Basic Information</h2>
            <div className="form-group">
              <label className="form-label">Property Title *</label>
              <input type="text" required value={form.title} onChange={set('title')} placeholder="e.g. 3 BHK Independent House in Dharampeth" className="form-input" maxLength={100} />
            </div>
            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea required rows={5} value={form.description} onChange={set('description')} placeholder="Describe your property in detail – features, amenities, nearby landmarks, etc." className="form-input" maxLength={2000} />
              <small className="form-hint">{form.description.length}/2000 characters</small>
            </div>
            <div className="form-grid-3">
              <div className="form-group">
                <label className="form-label">Price (₹) *</label>
                <input type="number" required value={form.price} onChange={set('price')} placeholder="e.g. 4500000" className="form-input" min={0} />
              </div>
              <div className="form-group">
                <label className="form-label">City *</label>
                <select required value={form.city} onChange={set('city')} className="form-input">
                  <option value="">Select City</option>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Property Type *</label>
                <select required value={form.propertyType} onChange={set('propertyType')} className="form-input">
                  <option value="">Select Type</option>
                  {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Area / Location *</label>
              <input type="text" required value={form.area} onChange={set('area')} placeholder="e.g. Dharampeth, Wardha Road, Civil Lines" className="form-input" />
            </div>
          </section>

          <div className="divider" />

          <section className="form-section">
            <h2>Property Details <span className="optional-tag">Optional</span></h2>
            <div className="form-grid-3">
              <div className="form-group">
                <label className="form-label">Bedrooms</label>
                <input type="number" value={form.bedrooms} onChange={set('bedrooms')} placeholder="e.g. 3" className="form-input" min={0} max={20} />
              </div>
              <div className="form-group">
                <label className="form-label">Bathrooms</label>
                <input type="number" value={form.bathrooms} onChange={set('bathrooms')} placeholder="e.g. 2" className="form-input" min={0} max={20} />
              </div>
              <div className="form-group">
                <label className="form-label">Area (sq.ft)</label>
                <input type="number" value={form.squareFeet} onChange={set('squareFeet')} placeholder="e.g. 1200" className="form-input" min={0} />
              </div>
            </div>
          </section>

          <div className="divider" />

          <section className="form-section">
            <h2>Property Images <span className="optional-tag">Up to 6</span></h2>
            <div className="upload-area" onClick={() => document.getElementById('img-upload').click()}>
              <FiUpload size={28} />
              <p>Click to upload images</p>
              <small>JPEG, PNG, WEBP – max 5MB each</small>
              <input id="img-upload" type="file" multiple accept="image/*" onChange={handleImages} style={{ display: 'none' }} />
            </div>
            {previews.length > 0 && (
              <div className="img-previews">
                {previews.map((src, i) => (
                  <div key={i} className="img-thumb">
                    <img src={src} alt={`preview ${i}`} />
                    <button type="button" className="remove-img" onClick={() => removeImage(i)}><FiX /></button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" disabled={loading} className="btn btn-primary btn-lg">
              {loading ? 'Submitting…' : 'List Property'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
