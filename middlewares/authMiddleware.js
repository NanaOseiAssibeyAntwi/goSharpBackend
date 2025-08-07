import jwt from 'jsonwebtoken';
import { db } from '../config/firebase.js';
import config from '../config/config.js';

export const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ error: 'No token' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    const userDoc = await db.collection('users').doc(decoded.id).get();
    if (!userDoc.exists) return res.status(401).json({ error: 'User not found' });
    const user = userDoc.data();
    if (user.isBanned) return res.status(403).json({ error: 'User is banned' });
    req.user = { id: userDoc.id, ...user };
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};