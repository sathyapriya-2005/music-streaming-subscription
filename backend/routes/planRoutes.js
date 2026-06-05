const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getPlans,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan,
  getAllPlans
} = require('../controllers/planController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET /api/plans - All active plans (any authenticated user)
router.get('/', protect, getPlans);

// GET /api/plans/all - All plans including inactive (admin only)
router.get('/all', protect, adminOnly, getAllPlans);

// GET /api/plans/:id - Single plan
router.get('/:id', protect, getPlanById);

// POST /api/plans - Create plan (admin only)
router.post(
  '/',
  protect,
  adminOnly,
  [
    body('name').trim().notEmpty().withMessage('Plan name is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
    body('durationDays').isInt({ min: 1 }).withMessage('Duration must be at least 1 day')
  ],
  createPlan
);

// PUT /api/plans/:id - Update plan (admin only)
router.put('/:id', protect, adminOnly, updatePlan);

// DELETE /api/plans/:id - Deactivate plan (admin only)
router.delete('/:id', protect, adminOnly, deletePlan);

module.exports = router;
