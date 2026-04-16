const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title:     { type: String, required: true, trim: true },
  slug:      { type: String, required: true, unique: true, lowercase: true, trim: true },
  excerpt:   { type: String, required: true, trim: true },
  content:   { type: String, required: true },
  image:     { type: String, default: '' },
  category:  { type: String, enum: ['News', 'Events', 'Academic', 'Sports', 'Alumni', 'General'], default: 'General' },
  author:    { type: String, default: 'Admin' },
  readTime:  { type: Number, default: 3 },
  published: { type: Boolean, default: true },
  views:     { type: Number, default: 0 },
}, { timestamps: true });

// Auto-generate slug from title before save
blogSchema.pre('validate', function (next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
  next();
});

module.exports = mongoose.model('Blog', blogSchema);
