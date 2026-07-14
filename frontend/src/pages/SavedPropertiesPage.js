import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import PropertyCard from '../components/property/PropertyCard';
import { FiHeart } from 'react-icons/fi';

export default function SavedPropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/auth/profile').then(r => setProperties(r.data.user.savedProperties || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: '32px 0 80px' }}>
      <div className="container">
        <div className="page-header" style={{ textAlign: 'left' }}>
          <h1>Saved Properties</h1>
          <p style={{ color: 'var(--text-muted)' }}>{properties.length} saved propert{properties.length !== 1 ? 'ies' : 'y'}</p>
        </div>
        {loading ? (
          <div className="loading-center"><div className="spinner" /></div>
        ) : properties.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--text-muted)' }}>
            <FiHeart size={48} style={{ opacity: 0.2, margin: '0 auto 16px' }} />
            <h3 style={{ color: 'var(--text-secondary)' }}>No saved properties</h3>
            <p>Browse properties and click the heart icon to save them here</p>
          </div>
        ) : (
          <div className="grid-3">
            {properties.map(p => <PropertyCard key={p._id} property={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
