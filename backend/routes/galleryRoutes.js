const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getAll, upload, remove } = require('../controllers/galleryController');

const uploader = multer({ storage: multer.memoryStorage() });

router.get('/', getAll);
router.post('/', uploader.single('image'), upload);
router.delete('/:id', remove);

module.exports = router;
