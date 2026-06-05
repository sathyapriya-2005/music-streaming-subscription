import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import api from '../../services/api';
import './User.css';

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(null);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await api.get('/plans');
      setPlans(res.data.plans);
    } catch (err) {
      toast.error('Failed to load plans');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (planId) => {
    setSubscribing(planId);
    try {
      await api.post('/subscriptions', { planId });
      toast.success('Successfully subscribed to plan!');
      // Optionally redirect to subscription page
      setTimeout(() => {
        window.location.href = '/my-subscription';
      }, 1500);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to subscribe';
      toast.error(msg);
    } finally {
      setSubscribing(null);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <h1>🎵 Music Subscription Plans</h1>
        <p>Choose the perfect plan for your music streaming needs</p>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : plans.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No plans available</h3>
          <p>Check back later for new subscription plans</p>
        </div>
      ) : (
        <div className="plans-grid">
          {plans.map((plan, idx) => (
            <div key={plan._id} className={`plan-card ${idx === 1 ? 'featured' : ''}`}>
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                ${plan.price}
                <span>/month</span>
              </div>
              <div className="plan-duration">
                {plan.durationDays} days access
              </div>
              <div className="plan-description">{plan.description}</div>
              {plan.features && plan.features.length > 0 && (
                <ul className="plan-features">
                  {plan.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              )}
              <button
                className="btn btn-primary"
                onClick={() => handleSubscribe(plan._id)}
                disabled={subscribing === plan._id}
              >
                {subscribing === plan._id ? 'Subscribing...' : 'Subscribe Now'}
              </button>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default Plans;
