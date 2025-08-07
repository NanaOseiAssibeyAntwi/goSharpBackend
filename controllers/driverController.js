import { db } from '../config/firebase.js';

const driversRef = db.collection('drivers');
const ridesRef = db.collection('rides');

export const goOnline = async (req, res) => {
  try {
    await driversRef.doc(req.user.id).set({ online: true }, { merge: true });
    res.json({ message: 'Driver is online' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to go online' });
  }
};

export const goOffline = async (req, res) => {
  try {
    await driversRef.doc(req.user.id).set({ online: false }, { merge: true });
    res.json({ message: 'Driver is offline' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to go offline' });
  }
};

export const acceptRide = async (req, res) => {
  try {
    const { rideId } = req.body;
    if (!rideId) return res.status(400).json({ error: 'Missing rideId' });
    await ridesRef.doc(rideId).update({ driverId: req.user.id, status: 'Accepted' });
    res.json({ message: 'Ride accepted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to accept ride' });
  }
};

export const rejectRide = async (req, res) => {
  try {
    const { rideId } = req.body;
    if (!rideId) return res.status(400).json({ error: 'Missing rideId' });
    await ridesRef.doc(rideId).update({ status: 'Pending', driverId: null });
    res.json({ message: 'Ride rejected' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reject ride' });
  }
};

export const updateLocation = async (req, res) => {
  try {
    const { lat, lng } = req.body;
    if (lat == null || lng == null) return res.status(400).json({ error: 'Missing location' });
    await driversRef.doc(req.user.id).set({ location: { lat, lng } }, { merge: true });
    res.json({ message: 'Location updated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update location' });
  }
};

export const getEarnings = async (req, res) => {
  try {
    const ridesSnap = await ridesRef.where('driverId', '==', req.user.id).where('status', '==', 'Completed').get();
    let total = 0;
    ridesSnap.forEach(doc => {
      const ride = doc.data();
      total += ride.priceEstimate || 0;
    });
    res.json({ earnings: total });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get earnings' });
  }
};