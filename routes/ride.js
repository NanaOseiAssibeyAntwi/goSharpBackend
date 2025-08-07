import express from 'express';
import { bookRide, cancelRide, getRideStatus, matchDriver } from '../controllers/rideController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
const router = express.Router();

router.use(authMiddleware);

// @route   POST /api/ride/book
router.post('/book', bookRide);

// @route   POST /api/ride/cancel
router.post('/cancel', cancelRide);

// @route   GET /api/ride/status/:rideId
router.get('/status/:rideId', getRideStatus);

// @route   POST /api/ride/match
router.post('/match', matchDriver);

export default router;