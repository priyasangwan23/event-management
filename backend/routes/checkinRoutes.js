const express = require('express');
const router = express.Router();
const { checkIn } = require('../controllers/guestController');

// POST /api/checkin
router.post('/', checkIn);

module.exports = router;
