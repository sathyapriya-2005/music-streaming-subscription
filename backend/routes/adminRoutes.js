const express = require('express');
const router = express.Router();
const {
  getAllSubscriptions,
  getStats,
  getAllUsers,
  getUserSubscriptions
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// All admin routes require authentication + admin role
router.use(protect, adminOnly);

// GET /api/admin/stats
router.get('/stats', getStats);

// GET /api/admin/subscriptions
router.get('/subscriptions', getAllSubscriptions);

// GET /api/admin/users
router.get('/users', getAllUsers);

// GET /api/admin/users/:userId/subscriptions
router.get('/users/:userId/subscriptions', getUserSubscriptions);

module.exports = router;
