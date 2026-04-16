const express = require('express');
const router = express.Router();
const { getAll, getOne, getRelated, create, update, remove } = require('../controllers/blogController');

router.get('/', getAll);
router.get('/related/:category', getRelated);
router.get('/:slug', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
