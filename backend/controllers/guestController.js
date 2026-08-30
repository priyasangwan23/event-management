const Guest = require('../models/Guest');

// @desc    Add a guest to an event
// @route   POST /api/guest
exports.addGuest = async (req, res, next) => {
  try {
    const { name, phone, eventId } = req.body;

    if (!name || !eventId) {
      return res.status(400).json({ success: false, message: 'name and eventId are required' });
    }

    const guest = await Guest.create({ name, phone, eventId });
    res.status(201).json({ success: true, data: guest });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all guests for a specific event
// @route   GET /api/guest/:eventId
exports.getGuestsByEvent = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const guests = await Guest.find({ eventId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: guests.length, data: guests });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark a guest as checked in
// @route   POST /api/checkin
exports.checkIn = async (req, res, next) => {
  try {
    const { guestId } = req.body;

    if (!guestId) {
      return res.status(400).json({ success: false, message: 'guestId is required' });
    }

    const guest = await Guest.findById(guestId);
    if (!guest) {
      return res.status(404).json({ success: false, message: 'Guest not found' });
    }

    if (guest.checkedIn) {
      return res.status(200).json({ success: true, message: 'Guest already checked in', data: guest });
    }

    guest.checkedIn = true;
    await guest.save();

    res.status(200).json({ success: true, message: 'Guest checked in successfully', data: guest });
  } catch (error) {
    next(error);
  }
};
