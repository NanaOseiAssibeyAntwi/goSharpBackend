import express from 'express';
import { getRiderHistory, getDriverHistory } from '../controllers/historyController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { requireRole } from '../middlewares/roleMiddleware.js';
const router = express.Router();

router.use(authMiddleware);

// @route   GET /api/history/rider
router.get('/rider', requireRole('rider'), getRiderHistory);

// @route   GET /api/history/driver
router.get('/driver', requireRole('driver'), getDriverHistory);

export default router;