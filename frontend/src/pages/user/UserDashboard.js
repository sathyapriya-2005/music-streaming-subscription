import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './User.css';

const UserDashboard = () => {
  const { user } = useAuth();
  const [activeSubscription, setActiveSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const res = await api.get('/subscriptions/active');
        setActiveSubscription(res.data.subscription);
      } catch {
        setActiveSubscription(null);
      } finally {
        setLoading(false);
      }
    };
    fetchSubscription();
  }, []);

  const getDaysRemaining = (endDate) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  return (
    <Layout>
      <div className="page-header">
        <h1>👋 Welcome, {user?.name}!</h1>
        <p>Manage your music streaming subscription</p>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : (
        <div className="dashboard-grid">
          {/* Subscription Status Card */}
          <div className="card subscription-status-card">
            <h3>Current Subscription</h3>
            {activeSubscription ? (
              <div className="active-sub-info">
                <div className="sub-plan-name">
                  🎵 {activeSubscription.plan?.name}
                </div>
                <div className="sub-details">
                  <div className="sub-detail-row">
                    <span>Status</span>
                    <span className="badge badge-active">Active</span>
                  </div>
                  <div className="sub-detail-row">
                    <span>Price Paid</span>
                    <span>${activeSubscription.amountPaid}</span>
                  </div>
                  <div className="sub-detail-row">
                    <span>Expires</span>
                    <span>{new Date(activeSubscription.endDate).toLocaleDateString()}</span>
                  </div>
                  <div className="sub-detail-row">
                    <span>Days Remaining</span>
                    <span className="days-remaining">{getDaysRemaining(activeSubscription.endDate)} days</span>
                  </div>
                </div>
                <Link to="/my-subscription" className="btn btn-secondary" style={{ marginTop: '1rem', display: 'inline-block' }}>
                  View Details
                </Link>
              </div>
            ) : (
              <div className="no-sub">
                <div className="no-sub-icon">🎧</div>
                <p>No active subscription</p>
                <Link to="/plans" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                  Browse Plans
                </Link>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="card quick-actions-card">
            <h3>Quick Actions</h3>
            <div className="quick-actions">
              <Link to="/plans" className="quick-action-item">
                <span className="qa-icon">🎵</span>
                <div>
                  <div className="qa-title">Browse Plans</div>
                  <div className="qa-desc">Explore available music plans</div>
                </div>
              </Link>
              <Link to="/my-subscription" className="quick-action-item">
                <span className="qa-icon">📋</span>
                <div>
                  <div className="qa-title">My Subscription</div>
                  <div className="qa-desc">View subscription history</div>
                </div>
              </Link>
            </div>
          </div>

          {/* Plan Features */}
          {activeSubscription?.plan?.features?.length > 0 && (
            <div className="card features-card">
              <h3>Your Plan Features</h3>
              <ul className="features-list">
                {activeSubscription.plan.features.map((f, i) => (
                  <li key={i}>✅ {f}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
};

export default UserDashboard;
