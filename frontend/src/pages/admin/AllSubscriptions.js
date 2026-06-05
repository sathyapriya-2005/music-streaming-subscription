import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import api from '../../services/api';
import './Admin.css';

const AllSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchSubscriptions();
  }, [filter]);

  const fetchSubscriptions = async () => {
    setLoading(true);
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const res = await api.get('/admin/subscriptions', { params });
      setSubscriptions(res.data.subscriptions);
    } catch (err) {
      toast.error('Failed to load subscriptions');
    } finally {
      setLoading(false);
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
        <h1>📋 All Subscriptions</h1>
        <p>Monitor and manage user subscriptions</p>
      </div>

      <div className="filter-bar">
        <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Filter by status:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Subscriptions</option>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Total: {subscriptions.length}
        </span>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : subscriptions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No subscriptions found</h3>
          <p>No subscriptions match the selected filter</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((sub) => (
                <tr key={sub._id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{sub.user?.name || 'N/A'}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {sub.user?.email || 'N/A'}
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{sub.plan?.name || 'N/A'}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {sub.plan?.durationDays} days
                    </div>
                  </td>
                  <td>${sub.amountPaid}</td>
                  <td>{formatDate(sub.startDate)}</td>
                  <td>{formatDate(sub.endDate)}</td>
                  <td>{getStatusBadge(sub.status)}</td>
                  <td>{formatDate(sub.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  );
};

export default AllSubscriptions;
