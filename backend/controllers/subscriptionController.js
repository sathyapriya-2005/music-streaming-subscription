const Subscription = require('../models/Subscription');
const Plan = require('../models/Plan');

// @desc    Subscribe to a plan
// @route   POST /api/subscriptions
// @access  Private/User
const subscribe = async (req, res) => {
  const { planId } = req.body;

  if (!planId) {
    return res.status(400).json({ message: 'Plan ID is required' });
  }

  try {
    // Check if plan exists and is active
    const plan = await Plan.findById(planId);
    if (!plan || !plan.isActive) {
      return res.status(404).json({ message: 'Plan not found or is no longer available' });
    }

    // ⚠ CRITICAL BUSINESS RULE: Check for existing active subscription
    const existingActive = await Subscription.findOne({
      user: req.user._id,
      status: 'active'
    });

    if (existingActive) {
      return res.status(400).json({
        message: 'You already have an active subscription. Cancel it before subscribing to a new plan.',
        currentSubscription: existingActive
      });
    }

    // Calculate end date based on plan duration
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + plan.durationDays);

    const subscription = await Subscription.create({
      user: req.user._id,
      plan: plan._id,
      startDate,
      endDate,
      status: 'active',
      amountPaid: plan.price
    });

    await subscription.populate('plan');

    res.status(201).json({
      message: 'Successfully subscribed to plan',
      subscription
    });
  } catch (error) {
    console.error('Subscribe error:', error);
    res.status(500).json({ message: 'Server error during subscription' });
  }
};

// @desc    Get current user's active subscription
// @route   GET /api/subscriptions/active
// @access  Private/User
const getActiveSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      user: req.user._id,
      status: 'active'
    }).populate('plan');

    if (!subscription) {
      return res.status(404).json({ message: 'No active subscription found' });
    }

    res.json({ subscription });
  } catch (error) {
    console.error('Get active subscription error:', error);
    res.status(500).json({ message: 'Server error fetching subscription' });
  }
};

// @desc    Get current user's subscription history
// @route   GET /api/subscriptions/history
// @access  Private/User
const getSubscriptionHistory = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user._id })
      .populate('plan')
      .sort({ createdAt: -1 });

    res.json({ subscriptions });
  } catch (error) {
    console.error('Get subscription history error:', error);
    res.status(500).json({ message: 'Server error fetching subscription history' });
  }
};

// @desc    Cancel active subscription
// @route   PUT /api/subscriptions/cancel
// @access  Private/User
const cancelSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      user: req.user._id,
      status: 'active'
    });

    if (!subscription) {
      return res.status(404).json({ message: 'No active subscription to cancel' });
    }

    subscription.status = 'cancelled';
    await subscription.save();

    res.json({ message: 'Subscription cancelled successfully', subscription });
  } catch (error) {
    console.error('Cancel subscription error:', error);
    res.status(500).json({ message: 'Server error cancelling subscription' });
  }
};

module.exports = { subscribe, getActiveSubscription, getSubscriptionHistory, cancelSubscription };
