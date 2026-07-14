import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../utils/api';
import PropertyCard from '../components/property/PropertyCard';
import PropertyFilter from '../components/property/PropertyFilter';
import { FiChevronLeft, FiChevronRight, FiList } from 'react-icons/fi';
import './PropertiesPage.css';

export default function PropertiesPage() {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    propertyType: searchParams.get('propertyType') || '',
    search: '', minPrice: '', maxPrice: '', status: ''
  });

  const fetchProperties = useCallback(async (f, p) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ ...f, page: p, limit: 9 });
      Object.keys(f).forEach(k => !f[k] && params.delete(k));
      const res = await API.get(`/properties?${params}`);
      setProperties(res.data.properties);
      setPagination(res.data.pagination);
    } catch { setProperties([]); }
    setLoading(false);
  }, []);

  useEffect(() => { fetchProperties(filters, page); }, [filters, page, fetchProperties]);

  const handleFilter = (newFilters) => { setFilters(newFilters); setPage(1); };
  const handlePageChange = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <div className="properties-page">
      <div className="container">
        <div className="page-header" style={{ textAlign: 'left', paddingBottom: 24 }}>
          <h1>Browse Properties</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>
            {loading ? 'Loading…' : `${pagination.total} propert${pagination.total === 1 ? 'y' : 'ies'} found`}
          </p>
        </div>

        <PropertyFilter onFilter={handleFilter} initialFilters={filters} />

        {loading ? (
          <div className="loading-center" style={{ minHeight: 400 }}>
            <div className="spinner" />
            <p>Loading properties…</p>
          </div>
        ) : properties.length === 0 ? (
          <div className="empty-state">
            <FiList size={48} />
            <h3>No properties found</h3>
            <p>Try adjusting your filters or search term</p>
          </div>
        ) : (
          <>
            <div className="grid-3">
              {properties.map(p => <PropertyCard key={p._id} property={p} />)}
            </div>

            {pagination.pages > 1 && (
              <div className="pagination">
                <button className="page-btn" onClick={() => handlePageChange(page - 1)} disabled={page === 1}>
                  <FiChevronLeft />
                </button>
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
                  <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => handlePageChange(p)}>
                    {p}
                  </button>
                ))}
                <button className="page-btn" onClick={() => handlePageChange(page + 1)} disabled={page === pagination.pages}>
                  <FiChevronRight />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
