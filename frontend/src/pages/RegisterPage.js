import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiPhone, FiMapPin, FiEye, FiEyeOff, FiHome } from 'react-icons/fi';
import './AuthPages.css';

const CITIES = ['Nagpur', 'Amravati', 'Yavatmal', 'Akola', 'Washim'];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', contactNumber: '', city: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password, contactNumber: form.contactNumber, city: form.city });
      toast.success('Account created! Welcome to VidarbhaRealty!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 500 }}>
        <div className="auth-header">
          <Link to="/" className="auth-logo"><FiHome /> VidarbhaRealty</Link>
          <h1>Create Account</h1>
          <p>Join Vidarbha's trusted real estate platform</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div className="input-wrap">
              <FiUser className="input-icon" />
              <input type="text" required value={form.name} onChange={set('name')} placeholder="Rajesh Sharma" className="form-input with-icon" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-wrap">
              <FiMail className="input-icon" />
              <input type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" className="form-input with-icon" />
            </div>
          </div>
          <div className="auth-row">
            <div className="form-group">
              <label className="form-label">Contact Number</label>
              <div className="input-wrap">
                <FiPhone className="input-icon" />
                <input type="tel" required value={form.contactNumber} onChange={set('contactNumber')} placeholder="9876543210" pattern="[6-9][0-9]{9}" className="form-input with-icon" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Your City</label>
              <div className="input-wrap">
                <FiMapPin className="input-icon" />
                <select required value={form.city} onChange={set('city')} className="form-input with-icon" style={{ cursor: 'pointer' }}>
                  <option value="">Select City</option>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>
          <div className="auth-row">
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrap">
                <FiLock className="input-icon" />
                <input type={showPass ? 'text' : 'password'} required value={form.password} onChange={set('password')} placeholder="Min 6 chars" className="form-input with-icon with-icon-right" />
                <button type="button" className="toggle-pass" onClick={() => setShowPass(v => !v)}>
                  {showPass ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div className="input-wrap">
                <FiLock className="input-icon" />
                <input type={showPass ? 'text' : 'password'} required value={form.confirmPassword} onChange={set('confirmPassword')} placeholder="Repeat password" className="form-input with-icon" />
              </div>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
            {loading ? 'Creating Account…' : 'Create Account'}
          </button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Login here</Link></p>
      </div>
    </div>
  );
}
