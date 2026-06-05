const { validationResult } = require('express-validator');
const Plan = require('../models/Plan');

// @desc    Get all active plans (public / user)
// @route   GET /api/plans
// @access  Private
const getPlans = async (req, res) => {
  try {
    const plans = await Plan.find({ isActive: true }).sort({ price: 1 });
    res.json({ plans });
  } catch (error) {
    console.error('Get plans error:', error);
    res.status(500).json({ message: 'Server error fetching plans' });
  }
};

// @desc    Get single plan by ID
// @route   GET /api/plans/:id
// @access  Private
const getPlanById = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }
    res.json({ plan });
  } catch (error) {
    console.error('Get plan error:', error);
    res.status(500).json({ message: 'Server error fetching plan' });
  }
};

// @desc    Create a new plan (admin)
// @route   POST /api/plans
// @access  Private/Admin
const createPlan = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, description, price, durationDays, features } = req.body;

  try {
    const existingPlan = await Plan.findOne({ name });
    if (existingPlan) {
      return res.status(400).json({ message: 'A plan with this name already exists' });
    }

    const plan = await Plan.create({ name, description, price, durationDays, features });
    res.status(201).json({ message: 'Plan created successfully', plan });
  } catch (error) {
    console.error('Create plan error:', error);
    res.status(500).json({ message: 'Server error creating plan' });
  }
};

// @desc    Update a plan (admin)
// @route   PUT /api/plans/:id
// @access  Private/Admin
const updatePlan = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    const { name, description, price, durationDays, features, isActive } = req.body;

    if (name) plan.name = name;
    if (description) plan.description = description;
    if (price !== undefined) plan.price = price;
    if (durationDays !== undefined) plan.durationDays = durationDays;
    if (features) plan.features = features;
    if (isActive !== undefined) plan.isActive = isActive;

    const updatedPlan = await plan.save();
    res.json({ message: 'Plan updated successfully', plan: updatedPlan });
  } catch (error) {
    console.error('Update plan error:', error);
    res.status(500).json({ message: 'Server error updating plan' });
  }
};

// @desc    Delete (deactivate) a plan (admin)
// @route   DELETE /api/plans/:id
// @access  Private/Admin
const deletePlan = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    plan.isActive = false;
    await plan.save();

    res.json({ message: 'Plan deactivated successfully' });
  } catch (error) {
    console.error('Delete plan error:', error);
    res.status(500).json({ message: 'Server error deleting plan' });
  }
};

// @desc    Get all plans including inactive (admin)
// @route   GET /api/plans/all
// @access  Private/Admin
const getAllPlans = async (req, res) => {
  try {
    const plans = await Plan.find().sort({ createdAt: -1 });
    res.json({ plans });
  } catch (error) {
    console.error('Get all plans error:', error);
    res.status(500).json({ message: 'Server error fetching plans' });
  }
};

module.exports = { getPlans, getPlanById, createPlan, updatePlan, deletePlan, getAllPlans };
