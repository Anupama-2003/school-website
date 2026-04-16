const Testimonial = require('../models/Testimonial');

// GET /api/testimonials — only approved, public
exports.getAll = async (req, res, next) => {
  try {
    const { featured } = req.query;
    const filter = { approved: true };
    if (featured === 'true') filter.featured = true;
    const testimonials = await Testimonial.find(filter).sort({ featured: -1, createdAt: -1 });
    res.json({ success: true, total: testimonials.length, data: testimonials });
  } catch (err) { next(err); }
};

// GET /api/testimonials/stats
exports.getStats = async (req, res, next) => {
  try {
    const approved = await Testimonial.find({ approved: true });
    const total = approved.length;
    const avgRating = total
      ? (approved.reduce((sum, t) => sum + t.rating, 0) / total).toFixed(1)
      : 0;
    const breakdown = [5, 4, 3, 2, 1].map((r) => ({
      rating: r,
      count: approved.filter((t) => t.rating === r).length,
    }));
    res.json({ success: true, data: { total, avgRating, breakdown } });
  } catch (err) { next(err); }
};

// POST /api/testimonials — public submission (pending approval)
exports.create = async (req, res, next) => {
  try {
    const { name, role, message, image, rating } = req.body;
    if (!name || !message || !rating) {
      return res.status(400).json({ success: false, message: 'Name, message and rating are required' });
    }
    const testimonial = await Testimonial.create({ name, role, message, image, rating, approved: false });
    res.status(201).json({ success: true, message: 'Thank you! Your testimonial is pending review.', data: testimonial });
  } catch (err) { next(err); }
};

// PATCH /api/testimonials/:id — approve / feature / update
exports.update = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!testimonial) return res.status(404).json({ success: false, message: 'Testimonial not found' });
    res.json({ success: true, data: testimonial });
  } catch (err) { next(err); }
};

// DELETE /api/testimonials/:id
exports.remove = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) return res.status(404).json({ success: false, message: 'Testimonial not found' });
    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (err) { next(err); }
};
