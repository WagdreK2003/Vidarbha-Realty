import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiHeart, FiEye, FiMaximize2, FiBriefcase } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';
import { FALLBACK_PROPERTY_IMAGE, getImageUrl } from '../../utils/media';
import toast from 'react-hot-toast';
import './PropertyCard.css';

const formatPrice = (price) => {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`;
  return `₹${price.toLocaleString('en-IN')}`;
};

const typeIcons = { House: '🏠', Flat: '🏢', Plot: '🗺️', Villa: '🏰', Shop: '🏪', Office: '💼', Warehouse: '🏭', 'Farm Land': '🌾' };

export default function PropertyCard({ property, onSaveToggle }) {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const isSaved = user?.savedProperties?.includes(property._id);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Login to save properties'); return; }
    setSaving(true);
    try {
      const res = await API.post(`/properties/save/${property._id}`);
      if (onSaveToggle) onSaveToggle(property._id, res.data.saved);
      toast.success(res.data.message);
    } catch {
      toast.error('Could not save property');
    }
    setSaving(false);
  };

  const imgSrc = property.images?.[0]
    ? getImageUrl(property.images[0])
    : FALLBACK_PROPERTY_IMAGE;

  return (
    <Link to={`/properties/${property._id}`} className="prop-card">
      <div className="prop-card-img">
        <img src={imgSrc} alt={property.title} onError={e => { e.target.src = FALLBACK_PROPERTY_IMAGE; }} />
        <div className="prop-card-badges">
          <span className={`badge ${property.status === 'Available' ? 'badge-available' : 'badge-sold'}`}>{property.status}</span>
          <span className="badge badge-primary">{typeIcons[property.propertyType]} {property.propertyType}</span>
        </div>
        <button className={`save-btn ${isSaved ? 'saved' : ''}`} onClick={handleSave} disabled={saving} title={isSaved ? 'Remove from saved' : 'Save property'}>
          <FiHeart />
        </button>
      </div>
      <div className="prop-card-body">
        <div className="prop-price">{formatPrice(property.price)}</div>
        <h3 className="prop-title">{property.title}</h3>
        <div className="prop-location">
          <FiMapPin /> {property.area}, {property.city}
        </div>
        {(property.bedrooms || property.squareFeet) && (
          <div className="prop-meta">
            {property.bedrooms && <span><FiBriefcase /> {property.bedrooms} BHK</span>}
            {property.squareFeet && <span><FiMaximize2 /> {property.squareFeet.toLocaleString()} sq.ft</span>}
            <span><FiEye /> {property.views || 0} views</span>
          </div>
        )}
        <div className="prop-owner">
          <div className="owner-av">{property.owner?.name?.[0] || 'U'}</div>
          <span>{property.owner?.name || 'Owner'}</span>
        </div>
      </div>
    </Link>
  );
}

export { formatPrice };
