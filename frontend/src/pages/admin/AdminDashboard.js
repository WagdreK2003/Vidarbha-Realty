import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../utils/api';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell,
  ResponsiveContainer, LineChart, Line, CartesianGrid, Legend
} from 'recharts';
import { FiUsers, FiHome, FiMessageSquare, FiTrendingUp, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import '../../components/admin/AdminLayout.css';

const COLORS = ['#C8562A', '#E8724A', '#F5A623', '#2E7D4F', '#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6'];

const StatCard = ({ label, num, icon, bg, color, sub }) => (
  <div className="stat-card-admin">
    <div className="stat-icon" style={{ background: bg, color }}>{icon}</div>
    <div>
      <div className="num" style={{ color }}>{num}</div>
      <div className="lbl">{label}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{sub}</div>}
    </div>
  </div>
);

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    adminAPI.get('/dashboard')
      .then(r => setData(r.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <AdminLayout>
      <div className="loading-center" style={{ minHeight: 400 }}>
        <div className="spinner" />
        <p style={{ color: 'var(--text-muted)' }}>Loading dashboard…</p>
      </div>
    </AdminLayout>
  );

  if (error || !data) return (
    <AdminLayout>
      <div className="loading-center">
        <FiAlertCircle size={40} style={{ color: 'var(--error)' }} />
        <p>Failed to load dashboard data. Check your connection.</p>
      </div>
    </AdminLayout>
  );

  const { stats, cityDistribution, typeDistribution, recentUsers, recentProperties, monthlyListings } = data;

  const cityData = cityDistribution.filter(c => c.count > 0);
  const typeData = typeDistribution.filter(t => t.count > 0);

  return (
    <AdminLayout>
      <h1 className="admin-page-title">Dashboard</h1>
      <p className="admin-page-sub">Overview of platform activity and analytics</p>

      {/* Stat Cards */}
      <div className="stat-cards">
        <StatCard label="Total Users" num={stats.totalUsers} icon={<FiUsers />}
          bg="#EBF5FF" color="#3B82F6" sub={`${stats.blockedUsers} blocked`} />
        <StatCard label="Total Properties" num={stats.totalProperties} icon={<FiHome />}
          bg="#FDEEE7" color="var(--primary)" sub={`${stats.soldProperties} sold`} />
        <StatCard label="Active Listings" num={stats.availableProperties} icon={<FiCheckCircle />}
          bg="#E8F5EE" color="#2E7D4F" />
        <StatCard label="Total Messages" num={stats.totalMessages} icon={<FiMessageSquare />}
          bg="#FFF8E7" color="#D97706" sub={`${stats.unreadMessages} unread`} />
      </div>

      {/* Charts Row 1 */}
      <div className="admin-charts">
        <div className="chart-card">
          <h3>Properties by City</h3>
          {cityData.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)', fontSize: 14 }}>No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={cityData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
                <XAxis dataKey="city" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', fontSize: 13 }} />
                <Bar dataKey="count" name="Properties" fill="var(--primary)" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="chart-card">
          <h3>Property Type Distribution</h3>
          {typeData.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)', fontSize: 14 }}>No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie data={typeData} dataKey="count" nameKey="type"
                  cx="50%" cy="50%" outerRadius={80} innerRadius={40}
                  paddingAngle={3}>
                  {typeData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', fontSize: 13 }}
                  formatter={(val, name) => [val, name]} />
                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Monthly trend */}
      <div className="chart-card" style={{ marginBottom: 24 }}>
        <h3>Monthly Listings — Last 6 Months</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={monthlyListings} margin={{ top: 0, right: 16, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F0EDE8" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} allowDecimals={false} />
            <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', fontSize: 13 }} />
            <Line type="monotone" dataKey="count" name="Listings" stroke="var(--primary)"
              strokeWidth={2.5} dot={{ fill: 'var(--primary)', r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent tables */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Recent Users */}
        <div className="admin-table-wrap">
          <div className="admin-table-header">
            <h3>Recent Users</h3>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>City</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentUsers.length === 0 ? (
                <tr><td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24 }}>No users yet</td></tr>
              ) : recentUsers.map(u => (
                <tr key={u._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                        {u.name[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 13 }}>{u.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 13 }}>{u.city}</td>
                  <td>
                    <span className={`badge ${u.isBlocked ? 'badge-sold' : 'badge-available'}`}>
                      {u.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Properties */}
        <div className="admin-table-wrap">
          <div className="admin-table-header">
            <h3>Recent Listings</h3>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>City</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentProperties.length === 0 ? (
                <tr><td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24 }}>No properties yet</td></tr>
              ) : recentProperties.map(p => (
                <tr key={p._id}>
                  <td>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{p.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>by {p.owner?.name}</div>
                  </td>
                  <td style={{ fontSize: 13 }}>{p.city}</td>
                  <td>
                    <span className={`badge ${p.status === 'Available' ? 'badge-available' : 'badge-sold'}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
