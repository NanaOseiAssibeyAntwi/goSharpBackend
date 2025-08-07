import express from 'express';
import { getAllUsers, getAllDrivers, getAllRides, banUserOrDriver, getAnalytics } from '../controllers/adminController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { requireRole } from '../middlewares/roleMiddleware.js';
const router = express.Router();

router.use(authMiddleware, requireRole('admin'));

// @route   GET /api/admin/users
router.get('/users', getAllUsers);

// @route   GET /api/admin/drivers
router.get('/drivers', getAllDrivers);

// @route   GET /api/admin/rides
router.get('/rides', getAllRides);

// @route   POST /api/admin/ban
router.post('/ban', banUserOrDriver);

// @route   GET /api/admin/analytics
router.get('/analytics', getAnalytics);

export default router;