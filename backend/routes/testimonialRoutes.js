const express = require('express');
const router = express.Router();
const { getAll, getStats, create, update, remove } = require('../controllers/testimonialController');

router.get('/', getAll);
router.get('/stats', getStats);
router.post('/', create);
router.patch('/:id', update);
router.delete('/:id', remove);

module.exports = router;
