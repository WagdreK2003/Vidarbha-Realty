import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import { FiShield, FiMail, FiLock } from 'react-icons/fi';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await adminAPI.post('/login', form);
      localStorage.setItem('adminToken', res.data.token);
      localStorage.setItem('adminUser', JSON.stringify(res.data.admin));
      toast.success('Welcome, Admin!');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#111', padding: 20 }}>
      <div style={{ background: '#1A1A1A', border: '1px solid #2A2A2A', borderRadius: 16, padding: 40, width: '100%', maxWidth: 400 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, background: 'var(--primary)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 24, color: 'white' }}>
            <FiShield />
          </div>
          <h1 style={{ color: 'white', fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: 6 }}>Admin Access</h1>
          <p style={{ color: '#666', fontSize: 14 }}>VidarbhaRealty Control Panel</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 6, fontWeight: 500 }}>Admin Email</label>
            <div style={{ position: 'relative' }}>
              <FiMail style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555', fontSize: 16 }} />
              <input type="email" required value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))}
                placeholder="admin@vidarbharealty.com"
                style={{ width: '100%', padding: '11px 12px 11px 38px', background: '#252525', border: '1px solid #333', borderRadius: 8, color: 'white', fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 6, fontWeight: 500 }}>Password</label>
            <div style={{ position: 'relative' }}>
              <FiLock style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555', fontSize: 16 }} />
              <input type="password" required value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))}
                placeholder="••••••••"
                style={{ width: '100%', padding: '11px 12px 11px 38px', background: '#252525', border: '1px solid #333', borderRadius: 8, color: 'white', fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div style={{ background: '#252525', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#666', marginTop: 4 }}>
            Demo: <span style={{ color: '#888' }}>admin@vidarbharealty.com</span> / <span style={{ color: '#888' }}>admin123</span>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ justifyContent: 'center', padding: '12px', marginTop: 4, width: '100%' }}>
            {loading ? 'Authenticating…' : 'Login to Admin Panel'}
          </button>
        </form>
      </div>
    </div>
  );
}
