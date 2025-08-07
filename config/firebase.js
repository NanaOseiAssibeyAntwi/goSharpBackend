import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import dotenv from 'dotenv';
dotenv.config();

const serviceAccount = {
  projectId: process.env.FIREBASE_ADMIN_PROJECT_ID.replace(/"/g, ''),
  clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL.replace(/"|,/g, ''),
  privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/"/g, '').replace(/\\n/g, '\n'),
  privateKeyId: process.env.FIREBASE_ADMIN_PRIVATE_KEY_ID.replace(/"/g, ''),
};

const app = initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore(app);

export { db };