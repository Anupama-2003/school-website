const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  role:     { type: String, trim: true, default: 'Parent' },
  message:  { type: String, required: true, trim: true },
  image:    { type: String, default: '' },
  rating:   { type: Number, min: 1, max: 5, required: true },
  approved: { type: Boolean, default: false },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
