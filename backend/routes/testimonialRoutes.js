const express = require('express');
const router = express.Router();
const { getAll, create, remove } = require('../controllers/testimonialController');
const protect = require('../middleware/authMiddleware');

router.get('/', getAll);
router.post('/', protect, create);
router.delete('/:id', protect, remove);

module.exports = router;
