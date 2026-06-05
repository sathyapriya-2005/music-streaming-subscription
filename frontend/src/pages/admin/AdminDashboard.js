import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import api from '../../services/api';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      setStats(res.data.stats);
    } catch (err) {
      toast.error('Failed to load statistics');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <h1>📊 Admin Dashboard</h1>
        <p>Overview of your music streaming platform</p>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{stats?.totalUsers || 0}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats?.activeSubscriptions || 0}</div>
              <div className="stat-label">Active Subscriptions</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats?.totalSubscriptions || 0}</div>
              <div className="stat-label">Total Subscriptions</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">${stats?.totalRevenue || 0}</div>
              <div className="stat-label">Total Revenue</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats?.expiredSubscriptions || 0}</div>
              <div className="stat-label">Expired</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats?.cancelledSubscriptions || 0}</div>
              <div className="stat-label">Cancelled</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3>Quick Actions</h3>
            <div className="admin-quick-actions">
              <Link to="/admin/plans" className="admin-action-card">
                <span className="action-icon">🎵</span>
                <div>
                  <div className="action-title">Manage Plans</div>
                  <div className="action-desc">Create and edit subscription plans</div>
                </div>
              </Link>
              <Link to="/admin/subscriptions" className="admin-action-card">
                <span className="action-icon">📋</span>
                <div>
                  <div className="action-title">View Subscriptions</div>
                  <div className="action-desc">Monitor all user subscriptions</div>
                </div>
              </Link>
              <Link to="/admin/users" className="admin-action-card">
                <span className="action-icon">👥</span>
                <div>
                  <div className="action-title">Manage Users</div>
                  <div className="action-desc">View and manage platform users</div>
                </div>
              </Link>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
};

export default AdminDashboard;
