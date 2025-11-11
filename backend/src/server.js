const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDb = require('./config/db');
const authRoutes = require('./routes/auth');
const wellnessRoutes = require('./routes/wellness');

const app = express();
// app.use(cors());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get('/', (req, res) => res.json({ ok: true, message: 'OCD Self-Help Backend' }));

app.use('/api/auth', authRoutes);
app.use('/api/wellness', wellnessRoutes);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to start:', err);
});
