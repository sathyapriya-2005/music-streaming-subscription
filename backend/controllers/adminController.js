const Subscription = require('../models/Subscription');
const User = require('../models/User');

// @desc    Get all subscriptions (admin)
// @route   GET /api/admin/subscriptions
// @access  Private/Admin
const getAllSubscriptions = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const subscriptions = await Subscription.find(filter)
      .populate('user', 'name email')
      .populate('plan', 'name price durationDays')
      .sort({ createdAt: -1 });

    res.json({ subscriptions, total: subscriptions.length });
  } catch (error) {
    console.error('Admin get subscriptions error:', error);
    res.status(500).json({ message: 'Server error fetching subscriptions' });
  }
};

// @desc    Get subscription stats (admin)
// @route   GET /api/admin/stats
// @access  Private/Admin
const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalSubscriptions = await Subscription.countDocuments();
    const activeSubscriptions = await Subscription.countDocuments({ status: 'active' });
    const expiredSubscriptions = await Subscription.countDocuments({ status: 'expired' });
    const cancelledSubscriptions = await Subscription.countDocuments({ status: 'cancelled' });

    // Total revenue from active and expired subscriptions
    const revenueResult = await Subscription.aggregate([
      { $match: { status: { $in: ['active', 'expired'] } } },
      { $group: { _id: null, total: { $sum: '$amountPaid' } } }
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

    res.json({
      stats: {
        totalUsers,
        totalSubscriptions,
        activeSubscriptions,
        expiredSubscriptions,
        cancelledSubscriptions,
        totalRevenue
      }
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ message: 'Server error fetching stats' });
  }
};

// @desc    Get all users (admin)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
    res.json({ users, total: users.length });
  } catch (error) {
    console.error('Admin get users error:', error);
    res.status(500).json({ message: 'Server error fetching users' });
  }
};

// @desc    Get a specific user's subscriptions (admin)
// @route   GET /api/admin/users/:userId/subscriptions
// @access  Private/Admin
const getUserSubscriptions = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const subscriptions = await Subscription.find({ user: req.params.userId })
      .populate('plan', 'name price durationDays')
      .sort({ createdAt: -1 });

    res.json({ user, subscriptions });
  } catch (error) {
    console.error('Admin get user subscriptions error:', error);
    res.status(500).json({ message: 'Server error fetching user subscriptions' });
  }
};

module.exports = { getAllSubscriptions, getStats, getAllUsers, getUserSubscriptions };
