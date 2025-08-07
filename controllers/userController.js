import { db } from '../config/firebase.js';

export const getProfile = async (req, res) => {
  try {
    const userDoc = await db.collection('users').doc(req.user.id).get();
    if (!userDoc.exists) return res.status(404).json({ error: 'User not found' });
    const user = userDoc.data();
    delete user.password;
    res.json({ id: userDoc.id, ...user });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get profile' });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    delete updates.password;
    await db.collection('users').doc(req.user.id).update(updates);
    res.json({ message: 'Profile updated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

export const uploadPhoto = async (req, res) => {
  // Placeholder for photo upload logic
  res.json({ message: 'Photo upload placeholder' });
};