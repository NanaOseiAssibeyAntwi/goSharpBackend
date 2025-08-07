import express from 'express';
import { goOnline, goOffline, acceptRide, rejectRide, updateLocation, getEarnings } from '../controllers/driverController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { requireRole } from '../middlewares/roleMiddleware.js';
const router = express.Router();

router.use(authMiddleware, requireRole('driver'));

// @route   POST /api/driver/online
router.post('/online', goOnline);

// @route   POST /api/driver/offline
router.post('/offline', goOffline);

// @route   POST /api/driver/accept
router.post('/accept', acceptRide);

// @route   POST /api/driver/reject
router.post('/reject', rejectRide);

// @route   POST /api/driver/location
router.post('/location', updateLocation);

// @route   GET /api/driver/earnings
router.get('/earnings', getEarnings);

export default router;