const Gallery = require('../models/Gallery');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'school-gallery' },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });

exports.getAll = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'All' ? { category } : {};
    const images = await Gallery.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, total: images.length, data: images });
  } catch (err) { next(err); }
};

exports.upload = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No image file provided' });
    const result = await uploadToCloudinary(req.file.buffer);
    const image = await Gallery.create({
      title:    req.body.title || 'Untitled',
      imageUrl: result.secure_url,
      publicId: result.public_id,
      category: req.body.category || 'General',
      description: req.body.description || '',
    });
    res.status(201).json({ success: true, data: image });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const image = await Gallery.findById(req.params.id);
    if (!image) return res.status(404).json({ success: false, message: 'Image not found' });
    await cloudinary.uploader.destroy(image.publicId);
    await image.deleteOne();
    res.json({ success: true, message: 'Image deleted' });
  } catch (err) { next(err); }
};
