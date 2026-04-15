const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title:    { type: String, required: true },
  imageUrl: { type: String, required: true },
  publicId: { type: String },
  category: { type: String, default: 'general' },
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);
