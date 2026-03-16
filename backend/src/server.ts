import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import contactRoutes from './routes/contactRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/contact', contactRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'active', message: 'KMT Solutions API is running smoothly.' });
});

// Database connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kmt-solutions';

mongoose.connect(mongoURI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
    // Fallback: start server even if DB fails for demo purposes
    app.listen(PORT, () => {
       console.log(`Server is running on port ${PORT} (without DB connection)`);
    });
  });
