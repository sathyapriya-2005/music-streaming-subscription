const express = require('express');
const router = express.Router();
const {
  subscribe,
  getActiveSubscription,
  getSubscriptionHistory,
  cancelSubscription
} = require('../controllers/subscriptionController');
const { protect, userOnly } = require('../middleware/authMiddleware');

// POST /api/subscriptions - Subscribe to a plan
router.post('/', protect, userOnly, subscribe);

// GET /api/subscriptions/active - Get active subscription
router.get('/active', protect, userOnly, getActiveSubscription);

// GET /api/subscriptions/history - Get subscription history
router.get('/history', protect, userOnly, getSubscriptionHistory);

// PUT /api/subscriptions/cancel - Cancel active subscription
router.put('/cancel', protect, userOnly, cancelSubscription);

module.exports = router;
