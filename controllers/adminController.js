import { db } from '../config/firebase.js';

const usersRef = db.collection('users');
const ridesRef = db.collection('rides');

export const getAllUsers = async (req, res) => {
  try {
    const snap = await usersRef.get();
    const users = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get users' });
  }
};

export const getAllDrivers = async (req, res) => {
  try {
    const snap = await usersRef.where('role', '==', 'driver').get();
    const drivers = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json({ drivers });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get drivers' });
  }
};

export const getAllRides = async (req, res) => {
  try {
    const snap = await ridesRef.get();
    const rides = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json({ rides });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get rides' });
  }
};

export const banUserOrDriver = async (req, res) => {
  try {
    const { userId, ban } = req.body;
    if (!userId || typeof ban !== 'boolean') return res.status(400).json({ error: 'Missing fields' });
    await usersRef.doc(userId).update({ isBanned: ban });
    res.json({ message: ban ? 'User banned' : 'User unbanned' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update ban status' });
  }
};

export const getAnalytics = async (req, res) => {
  try {
    const usersSnap = await usersRef.get();
    const ridesSnap = await ridesRef.get();
    let revenue = 0;
    ridesSnap.forEach(doc => {
      const ride = doc.data();
      if (ride.status === 'Completed') revenue += ride.priceEstimate || 0;
    });
    res.json({
      totalUsers: usersSnap.size,
      totalRides: ridesSnap.size,
      totalRevenue: revenue,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get analytics' });
  }
};