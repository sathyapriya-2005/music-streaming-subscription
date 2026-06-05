import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import api from '../../services/api';
import './User.css';

const MySubscription = () => {
  const [activeSubscription, setActiveSubscription] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const [activeRes, historyRes] = await Promise.all([
        api.get('/subscriptions/active').catch(() => ({ data: { subscription: null } })),
        api.get('/subscriptions/history')
      ]);
      setActiveSubscription(activeRes.data.subscription);
      setHistory(historyRes.data.subscriptions);
    } catch (err) {
      toast.error('Failed to load subscriptions');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel your subscription?')) return;
    setCancelling(true);
    try {
      await api.put('/subscriptions/cancel');
      toast.success('Subscription cancelled successfully');
      fetchSubscriptions();
    } catch (err) {
      toast.error('Failed to cancel subscription');
    } finally {
      setCancelling(false);
    }
  };

  const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  const getStatusBadge = (status) => {
    const classes = {
      active: 'badge-active',
      expired: 'badge-expired',
      cancelled: 'badge-cancelled'
    };
    return <span className={`badge ${classes[status]}`}>{status}</span>;
  };

  return (
    <Layout>
      <div className="page-header">
        <h1>📋 My Subscription</h1>
        <p>Manage your music streaming subscription</p>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : (
        <>
          {/* Active Subscription */}
          {activeSubscription ? (
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h3>Active Subscription</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1.5rem', alignItems: 'start' }}>
                <div>
                  <div className="sub-plan-name" style={{ marginBottom: '1rem' }}>
                    🎵 {activeSubscription.plan?.name}
                  </div>
                  <div className="sub-details">
                    <div className="sub-detail-row">
                      <span>Status</span>
                      {getStatusBadge(activeSubscription.status)}
                    </div>
                    <div className="sub-detail-row">
                      <span>Amount Paid</span>
                      <span>${activeSubscription.amountPaid}</span>
                    </div>
                    <div className="sub-detail-row">
                      <span>Start Date</span>
                      <span>{formatDate(activeSubscription.startDate)}</span>
                    </div>
                    <div className="sub-detail-row">
                      <span>End Date</span>
                      <span>{formatDate(activeSubscription.endDate)}</span>
                    </div>
                  </div>
                  {activeSubscription.plan?.features?.length > 0 && (
                    <div style={{ marginTop: '1.5rem' }}>
                      <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
                        Plan Features
                      </h4>
                      <ul className="features-list">
                        {activeSubscription.plan.features.map((f, i) => (
                          <li key={i}>✅ {f}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <button
                  className="btn btn-danger"
                  onClick={handleCancel}
                  disabled={cancelling}
                >
                  {cancelling ? 'Cancelling...' : 'Cancel Subscription'}
                </button>
              </div>
            </div>
          ) : (
            <div className="alert alert-warning" style={{ marginBottom: '2rem' }}>
              You don't have an active subscription. <a href="/plans">Browse plans</a> to get started.
            </div>
          )}

          {/* Subscription History */}
          <div className="card">
            <h3>Subscription History</h3>
            {history.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <p>No subscription history</p>
              </div>
            ) : (
              <div className="history-list">
                {history.map((sub) => (
                  <div key={sub._id} className="history-item">
                    <div className="history-info">
                      <h4>🎵 {sub.plan?.name || 'Unknown Plan'}</h4>
                      <div className="history-meta">
                        <span>💰 ${sub.amountPaid}</span>
                        <span>📅 {formatDate(sub.startDate)} - {formatDate(sub.endDate)}</span>
                        <span>🕒 Subscribed on {formatDate(sub.createdAt)}</span>
                      </div>
                    </div>
                    {getStatusBadge(sub.status)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </Layout>
  );
};

export default MySubscription;
