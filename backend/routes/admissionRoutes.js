const express = require('express');
const router = express.Router();
const { createAdmission, getAllAdmissions, updateStatus } = require('../controllers/admissionController');

router.post('/', createAdmission);
router.get('/', getAllAdmissions);
router.patch('/:id/status', updateStatus);

module.exports = router;
