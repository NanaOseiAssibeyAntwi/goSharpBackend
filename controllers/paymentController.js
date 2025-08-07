import axios from 'axios';
import { db } from '../config/firebase.js';
import config from '../config/config.js';

const transactionsRef = db.collection('transactions');
const usersRef = db.collection('users');

export const payWithPaystack = async (req, res) => {
  try {
    const { amount, email } = req.body;
    if (!amount || !email) return res.status(400).json({ error: 'Missing fields' });
    const response = await axios.post('https://api.paystack.co/transaction/initialize', {
      amount: amount * 100,
      email,
    }, {
      headers: { Authorization: `Bearer ${config.paystack.secretKey}` },
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const paystackWebhook = async (req, res) => {
  try {
    const event = req.body;
    if (event.event === 'charge.success') {
      const { reference, amount, customer } = event.data;
      const userSnap = await usersRef.where('email', '==', customer.email).get();
      if (!userSnap.empty) {
        const userDoc = userSnap.docs[0];
        const user = userDoc.data();
        const newBalance = (user.wallet || 0) + amount / 100;
        await usersRef.doc(userDoc.id).update({ wallet: newBalance });
        await transactionsRef.add({
          userId: userDoc.id,
          amount: amount / 100,
          reference,
          type: 'wallet_topup',
          createdAt: Date.now(),
        });
      }
    }
    res.sendStatus(200);
  } catch (err) {
    res.status(500).json({ error: 'Webhook error' });
  }
};

export const walletTopUp = async (req, res) => {
  try {
    // This endpoint just initializes Paystack payment
    await payWithPaystack(req, res);
  } catch (err) {
    res.status(500).json({ error: 'Wallet top-up failed' });
  }
};

export const getWalletBalance = async (req, res) => {
  try {
    const userDoc = await usersRef.doc(req.user.id).get();
    if (!userDoc.exists) return res.status(404).json({ error: 'User not found' });
    const user = userDoc.data();
    res.json({ balance: user.wallet || 0 });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get wallet balance' });
  }
};

export const getTransactionHistory = async (req, res) => {
  try {
    const snap = await transactionsRef.where('userId', '==', req.user.id).orderBy('createdAt', 'desc').get();
    const history = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json({ history });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get transaction history' });
  }
};