const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getAll, getOne, getRelated, uploadImage, create, update, remove } = require('../controllers/blogController');
const uploader = multer({ storage: multer.memoryStorage() });

router.get('/', getAll);
router.get('/related/:category', getRelated);
router.post('/upload', uploader.single('image'), uploadImage);
router.get('/:slug', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
