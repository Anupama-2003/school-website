const Gallery = require('../models/Gallery');
const cloudinary = require('../config/cloudinary');

exports.getAll = async (req, res, next) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (err) { next(err); }
};

exports.upload = async (req, res, next) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, { folder: 'school-gallery' });
    const image = await Gallery.create({
      title: req.body.title,
      imageUrl: result.secure_url,
      publicId: result.public_id,
      category: req.body.category,
    });
    res.status(201).json(image);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const image = await Gallery.findById(req.params.id);
    if (!image) return res.status(404).json({ message: 'Image not found' });
    await cloudinary.uploader.destroy(image.publicId);
    await image.deleteOne();
    res.json({ message: 'Image deleted' });
  } catch (err) { next(err); }
};
