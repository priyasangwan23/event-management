const Event = require('../models/Event');

// @desc    Create a new event
// @route   POST /api/event
exports.createEvent = async (req, res, next) => {
  try {
    const { name, date, latitude, longitude } = req.body;

    if (!name || !date || latitude == null || longitude == null) {
      return res.status(400).json({ success: false, message: 'name, date, latitude and longitude are required' });
    }

    const event = await Event.create({ name, date, latitude, longitude });
    res.status(201).json({ success: true, data: event });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all events
// @route   GET /api/event
exports.getEvents = async (req, res, next) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: events.length, data: events });
  } catch (error) {
    next(error);
  }
};
