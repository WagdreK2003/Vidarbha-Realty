import React, { useState } from 'react';
import { FiSearch, FiSliders, FiX } from 'react-icons/fi';
import './PropertyFilter.css';

const CITIES = ['Nagpur', 'Amravati', 'Yavatmal', 'Akola', 'Washim'];
const TYPES = ['House', 'Flat', 'Plot', 'Villa', 'Shop', 'Office', 'Warehouse', 'Farm Land'];

export default function PropertyFilter({ onFilter, initialFilters = {} }) {
  const [filters, setFilters] = useState({
    search: '', city: '', propertyType: '', minPrice: '', maxPrice: '', status: '',
    ...initialFilters
  });
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (e) => {
    setFilters(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = () => {
    const reset = { search: '', city: '', propertyType: '', minPrice: '', maxPrice: '', status: '' };
    setFilters(reset);
    onFilter(reset);
  };

  const hasFilters = Object.values(filters).some(v => v !== '');

  return (
    <form className="filter-box" onSubmit={handleSubmit}>
      <div className="filter-main">
        <div className="search-wrap">
          <FiSearch className="search-icon" />
          <input
            type="text"
            name="search"
            placeholder="Search properties, areas, descriptions…"
            value={filters.search}
            onChange={handleChange}
            className="search-input"
          />
        </div>
        <select name="city" value={filters.city} onChange={handleChange} className="filter-select">
          <option value="">All Cities</option>
          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select name="propertyType" value={filters.propertyType} onChange={handleChange} className="filter-select">
          <option value="">All Types</option>
          {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdvanced(v => !v)}>
          <FiSliders /> Filters
        </button>
        <button type="submit" className="btn btn-primary btn-sm">Search</button>
        {hasFilters && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset} title="Clear filters">
            <FiX />
          </button>
        )}
      </div>

      {showAdvanced && (
        <div className="filter-advanced">
          <div className="filter-row">
            <div className="form-group">
              <label className="form-label">Min Price (₹)</label>
              <input type="number" name="minPrice" value={filters.minPrice} onChange={handleChange} placeholder="e.g. 500000" className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Max Price (₹)</label>
              <input type="number" name="maxPrice" value={filters.maxPrice} onChange={handleChange} placeholder="e.g. 5000000" className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select name="status" value={filters.status} onChange={handleChange} className="form-input">
                <option value="">Any Status</option>
                <option value="Available">Available</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
