const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, trim: true, default: '' },
  imageUrl:    { type: String, required: true },
  publicId:    { type: String, required: true },
  category:    { type: String, enum: ['General', 'Sports', 'Events', 'Academics', 'Arts', 'Graduation'], default: 'General' },
  featured:    { type: Boolean, default: false },
  width:       { type: Number },
  height:      { type: Number },
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);
