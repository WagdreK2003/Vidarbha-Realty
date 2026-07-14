import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../utils/api';
import { FALLBACK_PROPERTY_IMAGE, getImageUrl } from '../utils/media';
import toast from 'react-hot-toast';
import { FiUpload, FiX } from 'react-icons/fi';
import './AddPropertyPage.css';

const CITIES = ['Nagpur', 'Amravati', 'Yavatmal', 'Akola', 'Washim'];
const TYPES = ['House', 'Flat', 'Plot', 'Villa', 'Shop', 'Office', 'Warehouse', 'Farm Land'];

export default function EditPropertyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', price: '', city: '', area: '', propertyType: '', bedrooms: '', bathrooms: '', squareFeet: '', status: 'Available' });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    API.get(`/properties/${id}`).then(r => {
      const p = r.data.property;
      setForm({ title: p.title, description: p.description, price: p.price, city: p.city, area: p.area, propertyType: p.propertyType, bedrooms: p.bedrooms || '', bathrooms: p.bathrooms || '', squareFeet: p.squareFeet || '', status: p.status });
      if (p.images?.length) setPreviews(p.images.map(getImageUrl));
    }).catch(() => { toast.error('Property not found'); navigate('/profile'); }).finally(() => setFetching(false));
  }, [id, navigate]);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleImages = (e) => {
    const files = Array.from(e.target.files).slice(0, 6);
    setImages(files);
    setPreviews(files.map(f => URL.createObjectURL(f)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => v !== '' && data.append(k, v));
    images.forEach(img => data.append('images', img));
    try {
      await API.put(`/properties/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Property updated!');
      navigate(`/properties/${id}`);
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
    setLoading(false);
  };

  if (fetching) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div className="add-prop-page">
      <div className="container">
        <div className="page-header"><h1>Edit Property</h1><p>Update your property listing details</p></div>
        <form onSubmit={handleSubmit} className="prop-form card">
          <section className="form-section">
            <h2>Basic Information</h2>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input type="text" required value={form.title} onChange={set('title')} className="form-input" maxLength={100} />
            </div>
            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea required rows={5} value={form.description} onChange={set('description')} className="form-input" maxLength={2000} />
            </div>
            <div className="form-grid-3">
              <div className="form-group">
                <label className="form-label">Price (₹) *</label>
                <input type="number" required value={form.price} onChange={set('price')} className="form-input" min={0} />
              </div>
              <div className="form-group">
                <label className="form-label">City *</label>
                <select required value={form.city} onChange={set('city')} className="form-input">
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Property Type *</label>
                <select required value={form.propertyType} onChange={set('propertyType')} className="form-input">
                  {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="form-grid-3">
              <div className="form-group">
                <label className="form-label">Area / Location *</label>
                <input type="text" required value={form.area} onChange={set('area')} className="form-input" />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select value={form.status} onChange={set('status')} className="form-input">
                  <option value="Available">Available</option>
                  <option value="Sold">Sold</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Area (sq.ft)</label>
                <input type="number" value={form.squareFeet} onChange={set('squareFeet')} className="form-input" min={0} />
              </div>
            </div>
          </section>
          <div className="divider" />
          <section className="form-section">
            <h2>Update Images <span className="optional-tag">Leave empty to keep existing</span></h2>
            <div className="upload-area" onClick={() => document.getElementById('img-upload').click()}>
              <FiUpload size={24} />
              <p>Click to select new images</p>
              <input id="img-upload" type="file" multiple accept="image/*" onChange={handleImages} style={{ display: 'none' }} />
            </div>
            {previews.length > 0 && (
              <div className="img-previews">
                {previews.map((src, i) => (
                  <div key={i} className="img-thumb">
                    <img src={src} alt={`preview ${i}`} onError={e => { e.target.src = FALLBACK_PROPERTY_IMAGE; }} />
                    {images.length > 0 && <button type="button" className="remove-img" onClick={() => { setImages(p => p.filter((_,j) => j!==i)); setPreviews(p => p.filter((_,j) => j!==i)); }}><FiX /></button>}
                  </div>
                ))}
              </div>
            )}
          </section>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" disabled={loading} className="btn btn-primary btn-lg">
              {loading ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
