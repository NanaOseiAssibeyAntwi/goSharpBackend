import express from 'express';
import { payWithPaystack, paystackWebhook, walletTopUp, getWalletBalance, getTransactionHistory } from '../controllers/paymentController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
const router = express.Router();

// @route   POST /api/payment/pay
router.post('/pay', payWithPaystack);

// @route   POST /api/payment/webhook
router.post('/webhook', paystackWebhook);

// @route   POST /api/payment/wallet/topup
router.post('/wallet/topup', authMiddleware, walletTopUp);

// @route   GET /api/payment/wallet/balance
router.get('/wallet/balance', authMiddleware, getWalletBalance);

// @route   GET /api/payment/history
router.get('/history', authMiddleware, getTransactionHistory);

export default router;