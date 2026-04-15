const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getAll, upload, remove } = require('../controllers/galleryController');
const protect = require('../middleware/authMiddleware');

const storage = multer.diskStorage({});
const uploader = multer({ storage });

router.get('/', getAll);
router.post('/', protect, uploader.single('image'), upload);
router.delete('/:id', protect, remove);

module.exports = router;
