require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://ai-smart-notes-lime.vercel.app',
    process.env.FRONTEND_URL
  ].filter(Boolean)
}));
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const notesRouter = require('./routes/notes');
app.use('/api/notes', notesRouter);

app.get('/', (req, res) => {
  res.json({ message: 'AI Smart Notes API is running!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
