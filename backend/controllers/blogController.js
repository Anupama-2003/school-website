const Blog = require('../models/Blog');
const cloudinary = require('../config/cloudinary');

const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      { folder: 'school-blog' },
      (err, result) => (err ? reject(err) : resolve(result))
    ).end(buffer);
  });

// POST /api/blog/upload
exports.uploadImage = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No image provided' });
    const result = await uploadToCloudinary(req.file.buffer);
    res.json({ success: true, imageUrl: result.secure_url });
  } catch (err) { next(err); }
};

// GET /api/blog?category=&search=&page=&limit=
exports.getAll = async (req, res, next) => {
  try {
    const { category, search, page = 1, limit = 9 } = req.query;
    const filter = { published: true };
    if (category && category !== 'All') filter.category = category;
    if (search) filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
    ];
    const total = await Blog.countDocuments(filter);
    const blogs = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('-content');
    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), data: blogs });
  } catch (err) { next(err); }
};

// GET /api/blog/:slug
exports.getOne = async (req, res, next) => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug, published: true },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!blog) return res.status(404).json({ success: false, message: 'Post not found' });
    res.json({ success: true, data: blog });
  } catch (err) { next(err); }
};

// GET /api/blog/related/:category
exports.getRelated = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ category: req.params.category, published: true })
      .sort({ createdAt: -1 }).limit(3).select('-content');
    res.json({ success: true, data: blogs });
  } catch (err) { next(err); }
};

// POST /api/blog
exports.create = async (req, res, next) => {
  try {
    const { title, excerpt, content, image, category, author, readTime } = req.body;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const exists = await Blog.findOne({ slug });
    const finalSlug = exists ? `${slug}-${Date.now()}` : slug;
    const blog = await Blog.create({ title, slug: finalSlug, excerpt, content, image, category, author, readTime });
    res.status(201).json({ success: true, data: blog });
  } catch (err) { next(err); }
};

// PUT /api/blog/:id
exports.update = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!blog) return res.status(404).json({ success: false, message: 'Post not found' });
    res.json({ success: true, data: blog });
  } catch (err) { next(err); }
};

// DELETE /api/blog/:id
exports.remove = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Post not found' });
    res.json({ success: true, message: 'Post deleted' });
  } catch (err) { next(err); }
};
