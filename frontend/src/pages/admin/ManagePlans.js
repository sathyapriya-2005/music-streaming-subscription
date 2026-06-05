import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import api from '../../services/api';
import './Admin.css';

const ManagePlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    durationDays: '',
    features: ['']
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await api.get('/plans/all');
      setPlans(res.data.plans);
    } catch (err) {
      toast.error('Failed to load plans');
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setEditingPlan(null);
    setForm({ name: '', description: '', price: '', durationDays: '', features: [''] });
    setShowModal(true);
  };

  const openEditModal = (plan) => {
    setEditingPlan(plan);
    setForm({
      name: plan.name,
      description: plan.description,
      price: plan.price,
      durationDays: plan.durationDays,
      features: plan.features.length > 0 ? plan.features : ['']
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...form.features];
    newFeatures[index] = value;
    setForm({ ...form, features: newFeatures });
  };

  const addFeature = () => {
    setForm({ ...form, features: [...form.features, ''] });
  };

  const removeFeature = (index) => {
    const newFeatures = form.features.filter((_, i) => i !== index);
    setForm({ ...form, features: newFeatures.length > 0 ? newFeatures : [''] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const filteredFeatures = form.features.filter(f => f.trim() !== '');
    const payload = { ...form, features: filteredFeatures };

    try {
      if (editingPlan) {
        await api.put(`/plans/${editingPlan._id}`, payload);
        toast.success('Plan updated successfully');
      } else {
        await api.post('/plans', payload);
        toast.success('Plan created successfully');
      }
      setShowModal(false);
      fetchPlans();
    } catch (err) {
      const msg = err.response?.data?.message || 'Operation failed';
      toast.error(msg);
    }
  };

  const handleToggleActive = async (plan) => {
    try {
      await api.put(`/plans/${plan._id}`, { isActive: !plan.isActive });
      toast.success(`Plan ${!plan.isActive ? 'activated' : 'deactivated'}`);
      fetchPlans();
    } catch (err) {
      toast.error('Failed to update plan');
    }
  };

  return (
    <Layout>
      <div className="plan-management-header">
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1>🎵 Manage Plans</h1>
          <p>Create and manage subscription plans</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          + Create Plan
        </button>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : plans.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No plans yet</h3>
          <p>Create your first subscription plan</p>
        </div>
      ) : (
        <div className="admin-plans-grid">
          {plans.map((plan) => (
            <div key={plan._id} className={`admin-plan-card ${!plan.isActive ? 'inactive' : ''}`}>
              <div className="plan-card-header">
                <div>
                  <div className="plan-name">{plan.name}</div>
                  {!plan.isActive && <span className="badge badge-cancelled">Inactive</span>}
                </div>
                <div className="plan-card-actions">
                  <button className="btn btn-secondary" onClick={() => openEditModal(plan)}>
                    Edit
                  </button>
                  <button
                    className={`btn ${plan.isActive ? 'btn-danger' : 'btn-success'}`}
                    onClick={() => handleToggleActive(plan)}
                  >
                    {plan.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
              </div>
              <div className="plan-price">${plan.price}</div>
              <div className="plan-duration">{plan.durationDays} days</div>
              <div className="plan-description">{plan.description}</div>
              {plan.features.length > 0 && (
                <ul className="plan-features">
                  {plan.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingPlan ? 'Edit Plan' : 'Create New Plan'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Plan Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Premium Plan"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  placeholder="Describe the plan..."
                />
              </div>
              <div className="form-group">
                <label>Price ($)</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.01"
                  placeholder="9.99"
                />
              </div>
              <div className="form-group">
                <label>Duration (days)</label>
                <input
                  type="number"
                  name="durationDays"
                  value={form.durationDays}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="30"
                />
              </div>
              <div className="form-group">
                <label>Features</label>
                <div className="features-input-group">
                  {form.features.map((feature, index) => (
                    <div key={index} className="feature-input-row">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => handleFeatureChange(index, e.target.value)}
                        placeholder="Feature description"
                      />
                      {form.features.length > 1 && (
                        <button
                          type="button"
                          className="btn btn-danger btn-icon"
                          onClick={() => removeFeature(index)}
                        >
                          −
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" className="btn btn-secondary" onClick={addFeature}>
                    + Add Feature
                  </button>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingPlan ? 'Update Plan' : 'Create Plan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ManagePlans;
