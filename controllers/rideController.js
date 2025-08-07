import { db } from '../config/firebase.js';

const ridesRef = db.collection('rides');

export const bookRide = async (req, res) => {
  try {
    const { origin, destination, priceEstimate } = req.body;
    if (!origin || !destination || !priceEstimate) return res.status(400).json({ error: 'Missing fields' });
    const ride = {
      riderId: req.user.id,
      origin,
      destination,
      priceEstimate,
      status: 'Pending',
      createdAt: Date.now(),
    };
    const docRef = await ridesRef.add(ride);
    res.status(201).json({ id: docRef.id, ...ride });
  } catch (err) {
    res.status(500).json({ error: 'Failed to book ride' });
  }
};

export const cancelRide = async (req, res) => {
  try {
    const { rideId } = req.body;
    if (!rideId) return res.status(400).json({ error: 'Missing rideId' });
    await ridesRef.doc(rideId).update({ status: 'Cancelled' });
    res.json({ message: 'Ride cancelled' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to cancel ride' });
  }
};

export const getRideStatus = async (req, res) => {
  try {
    const { rideId } = req.params;
    const rideDoc = await ridesRef.doc(rideId).get();
    if (!rideDoc.exists) return res.status(404).json({ error: 'Ride not found' });
    res.json({ id: rideDoc.id, ...rideDoc.data() });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get ride status' });
  }
};

export const matchDriver = async (req, res) => {
  // Placeholder for driver matching logic
  res.json({ message: 'Driver matching placeholder' });
};