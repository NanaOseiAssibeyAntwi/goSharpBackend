import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { db } from './config/firebase.js';
import config from './config/config.js';

// Route imports (to be implemented)
import authRoutes from './routes/auth.js';
import userRoutes from './routes/user.js';
import rideRoutes from './routes/ride.js';
import driverRoutes from './routes/driver.js';
import paymentRoutes from './routes/payment.js';
import adminRoutes from './routes/admin.js';
import historyRoutes from './routes/history.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/ride', rideRoutes);
app.use('/api/driver', driverRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/history', historyRoutes);

// Health check
app.get('/', (req, res) => res.send('GoSharp Backend API running'));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});