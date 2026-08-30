const Guest = require('../models/Guest');

// @desc    Get all guests
// @route   GET /api/guests
exports.getGuests = async (req, res, next) => {
  try {
    const guests = await Guest.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: guests.length, data: guests });
  } catch (error) {
    next(error);
  }
};

// @desc    Add single guest
// @route   POST /api/guests
exports.addGuest = async (req, res, next) => {
  try {
    const { name, email, phone, status, event } = req.body;
    const guest = await Guest.create({ name, email, phone, status, event });
    res.status(201).json({ success: true, data: guest });
  } catch (error) {
    next(error);
  }
};

// @desc    Import batch of contacts/guests
// @route   POST /api/guests/batch
exports.importBatchGuests = async (req, res, next) => {
  try {
    const { guests } = req.body; // array of { name, phone, email }
    if (!Array.isArray(guests) || guests.length === 0) {
      return res.status(400).json({ success: false, message: 'Provide an array of guests' });
    }
    const createdGuests = await Guest.insertMany(guests);
    res.status(201).json({ success: true, count: createdGuests.length, data: createdGuests });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle check-in status
// @route   PATCH /api/guests/:id/checkin
exports.toggleCheckIn = async (req, res, next) => {
  try {
    const guest = await Guest.findById(req.params.id);
    if (!guest) {
      return res.status(404).json({ success: false, message: 'Guest not found' });
    }
    guest.checkedIn = !guest.checkedIn;
    guest.checkedInAt = guest.checkedIn ? new Date() : null;
    await guest.save();
    res.status(200).json({ success: true, data: guest });
  } catch (error) {
    next(error);
  }
};
