import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiMapPin, FiTrendingUp, FiShield, FiMessageSquare, FiArrowRight, FiStar } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import PropertyCard from '../components/property/PropertyCard';
import './HomePage.css';

const CITIES = ['Nagpur', 'Amravati', 'Yavatmal', 'Akola', 'Washim'];
const STATS = [
  { value: '500+', label: 'Properties Listed' },
  { value: '5', label: 'Cities Covered' },
  { value: '1000+', label: 'Happy Users' },
  { value: '200+', label: 'Deals Closed' },
];
const FEATURES = [
  { icon: <FiMapPin />, title: 'Local Expertise', desc: 'Deep knowledge of all 5 major cities in Vidarbha region for the best local insights.' },
  { icon: <FiShield />, title: 'Verified Listings', desc: 'All properties are reviewed to ensure accurate information for buyers and sellers.' },
  { icon: <FiMessageSquare />, title: 'Direct Messaging', desc: 'Connect directly with property owners through our built-in messaging system.' },
  { icon: <FiTrendingUp />, title: 'Smart Recommendations', desc: 'Get personalized property recommendations based on your city and preferences.' },
];

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recentProperties, setRecentProperties] = useState([]);
  const [recommendedProperties, setRecommendedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchCity, setSearchCity] = useState('');
  const [searchType, setSearchType] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const recentRes = await API.get('/properties/recent');
        setRecentProperties(recentRes.data.properties);
        if (user) {
          const recRes = await API.get('/properties/recommended');
          setRecommendedProperties(recRes.data.recommended);
        }
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    fetchData();
  }, [user]);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity) params.set('city', searchCity);
    if (searchType) params.set('propertyType', searchType);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-badge"><FiStar /> Vidarbha's #1 Real Estate Platform</div>
          <h1>Find Your Perfect<br /><span>Home in Vidarbha</span></h1>
          <p>Explore thousands of properties across Nagpur, Amravati, Yavatmal, Akola & Washim. Buy, sell, and discover with ease.</p>

          <form className="hero-search" onSubmit={handleHeroSearch}>
            <select value={searchCity} onChange={e => setSearchCity(e.target.value)} className="hero-select">
              <option value="">📍 All Cities</option>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="hero-divider" />
            <select value={searchType} onChange={e => setSearchType(e.target.value)} className="hero-select">
              <option value="">🏠 Property Type</option>
              {['House','Flat','Plot','Villa','Shop','Office','Farm Land'].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <button type="submit" className="hero-search-btn">
              <FiSearch /> Search Properties
            </button>
          </form>

          <div className="hero-cities">
            {CITIES.map(c => (
              <Link key={c} to={`/properties?city=${c}`} className="city-chip">{c}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-strip">
        <div className="container stats-grid">
          {STATS.map((s, i) => (
            <div key={i} className="stat-item">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended (logged in) */}
      {user && recommendedProperties.length > 0 && (
        <section className="section container">
          <div className="section-header">
            <div>
              <p className="section-tag">Based on your city</p>
              <h2 className="section-title">Recommended in {user.city}</h2>
            </div>
            <Link to={`/properties?city=${user.city}`} className="btn btn-outline btn-sm">
              View All <FiArrowRight />
            </Link>
          </div>
          <div className="grid-3">
            {recommendedProperties.slice(0, 3).map(p => <PropertyCard key={p._id} property={p} />)}
          </div>
        </section>
      )}

      {/* Recent Listings */}
      <section className="section container">
        <div className="section-header">
          <div>
            <p className="section-tag">Latest additions</p>
            <h2 className="section-title">Recent Listings</h2>
          </div>
          <Link to="/properties" className="btn btn-outline btn-sm">
            View All <FiArrowRight />
          </Link>
        </div>
        {loading ? (
          <div className="loading-center"><div className="spinner" /></div>
        ) : (
          <div className="grid-3">
            {recentProperties.map(p => <PropertyCard key={p._id} property={p} />)}
          </div>
        )}
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <p className="section-tag">Why choose us</p>
            <h2 className="section-title">Built for Vidarbha</h2>
          </div>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by City */}
      <section className="section container">
        <div className="text-center" style={{ marginBottom: 40 }}>
          <p className="section-tag">Explore regions</p>
          <h2 className="section-title">Browse by City</h2>
        </div>
        <div className="cities-grid">
          {[
            { name: 'Nagpur', desc: 'Orange City & Business Hub', emoji: '🍊' },
            { name: 'Amravati', desc: 'Educational & Cultural Center', emoji: '🏛️' },
            { name: 'Yavatmal', desc: 'Cotton Belt District', emoji: '🌾' },
            { name: 'Akola', desc: 'Growing Industrial Town', emoji: '🏭' },
            { name: 'Washim', desc: 'Historical Heritage Town', emoji: '🏰' },
          ].map(c => (
            <Link key={c.name} to={`/properties?city=${c.name}`} className="city-card">
              <span className="city-emoji">{c.emoji}</span>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <span className="city-arrow"><FiArrowRight /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section className="cta-section">
          <div className="container cta-content">
            <h2>Ready to List Your Property?</h2>
            <p>Join thousands of sellers who found their buyers on VidarbhaRealty</p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary btn-lg">Get Started Free</Link>
              <Link to="/properties" className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>Browse Properties</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
