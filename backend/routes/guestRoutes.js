const express = require('express');
const router = express.Router();
const { addGuest, getGuestsByEvent } = require('../controllers/guestController');

// POST /api/guest
router.post('/', addGuest);

// GET /api/guest/:eventId
router.get('/:eventId', getGuestsByEvent);

module.exports = router;
