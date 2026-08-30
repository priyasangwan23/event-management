const express = require('express');
const router = express.Router();
const {
  getGuests,
  addGuest,
  importBatchGuests,
  toggleCheckIn,
} = require('../controllers/guestController');

router.route('/').get(getGuests).post(addGuest);
router.post('/batch', importBatchGuests);
router.patch('/:id/checkin', toggleCheckIn);

module.exports = router;
