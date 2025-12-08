const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const path = require('path');
const cors = require('cors'); // << add this

dotenv.config();
connectDB();

const app = express();

// Allow CORS from frontend
app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
  credentials: true,               // allow sending cookies/tokens if needed
}));

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

app.use('/api/users', require('./routes/authRoutes'));
app.use('/api/recipes', require('./routes/recipes'));

app.use((err, req, res, next) => {
  const status = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(status).json({ message: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
