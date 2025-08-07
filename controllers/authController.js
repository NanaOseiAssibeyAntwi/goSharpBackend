import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../config/firebase.js';
import config from '../config/config.js';

const usersRef = db.collection('users');

async function ensureUsersCollection() {
  // Firestore is schemaless, but we can ensure at least one doc exists
  const snap = await usersRef.limit(1).get();
  if (snap.empty) {
    await usersRef.doc('_init').set({ init: true, createdAt: Date.now() });
    console.log('Created users collection with _init doc');
  }
}

export const signup = async (req, res) => {
  try {
    await ensureUsersCollection();
    const { email, password, role } = req.body;
    if (!email || !password || !role) return res.status(400).json({ error: 'Missing fields' });
    const userSnap = await usersRef.where('email', '==', email).get();
    if (!userSnap.empty) return res.status(400).json({ error: 'Email already exists' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = { email, password: hashedPassword, role, createdAt: Date.now(), isBanned: false };
    const docRef = await usersRef.add(user);
    const token = jwt.sign({ id: docRef.id, role }, config.jwt.secret, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: docRef.id, email, role } });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Signup failed' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
    const userSnap = await usersRef.where('email', '==', email).get();
    if (userSnap.empty) return res.status(400).json({ error: 'Invalid credentials' });
    const userDoc = userSnap.docs[0];
    const user = userDoc.data();
    if (user.isBanned) return res.status(403).json({ error: 'User is banned' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: userDoc.id, role: user.role }, config.jwt.secret, { expiresIn: '7d' });
    res.json({ token, user: { id: userDoc.id, email: user.email, role: user.role } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
};