import dotenv from 'dotenv';
dotenv.config();

const config = {
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\n/g, '\n'),
  },
  paystack: {
    secretKey: process.env.PAYSTACK_SECRET_KEY,
    publicKey: process.env.PAYSTACK_PUBLIC_KEY,
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'gosharp_default_secret',
  },
  port: process.env.PORT || 5000,
};

export default config;