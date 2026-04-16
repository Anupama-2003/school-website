const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth',         require('./routes/authRoutes'));
app.use('/api/contact',      require('./routes/contactRoutes'));
app.use('/api/admission',    require('./routes/admissionRoutes'));
app.use('/api/testimonials', require('./routes/testimonialRoutes'));
app.use('/api/blog',         require('./routes/blogRoutes'));
app.use('/api/gallery',      require('./routes/galleryRoutes'));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
