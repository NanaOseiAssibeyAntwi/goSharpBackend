import { db } from '../config/firebase.js';

const ridesRef = db.collection('rides');

export const getRiderHistory = async (req, res) => {
  try {
    const snap = await ridesRef.where('riderId', '==', req.user.id).orderBy('createdAt', 'desc').get();
    const history = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json({ history });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get ride history' });
  }
};

export const getDriverHistory = async (req, res) => {
  try {
    const snap = await ridesRef.where('driverId', '==', req.user.id).where('status', '==', 'Completed').orderBy('createdAt', 'desc').get();
    const history = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json({ history });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get driver history' });
  }
};