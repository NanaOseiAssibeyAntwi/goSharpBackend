import express from 'express';
import { getProfile, updateProfile, uploadPhoto } from '../controllers/userController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
const router = express.Router();

router.use(authMiddleware);

// @route   GET /api/user/profile
router.get('/profile', getProfile);

// @route   PUT /api/user/profile
router.put('/profile', updateProfile);

// @route   POST /api/user/photo
router.post('/photo', uploadPhoto);

export default router;