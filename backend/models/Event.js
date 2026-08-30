const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    date: {
      type: String,
      required: [true, 'Event date is required'],
    },
    time: {
      type: String,
      default: '09:00 AM',
    },
    location: {
      name: { type: String, default: 'Convention Center' },
      latitude: { type: Number, default: 12.9716 },
      longitude: { type: Number, default: 77.5946 },
    },
    capacity: {
      type: Number,
      default: 100,
    },
    category: {
      type: String,
      enum: ['Conference', 'Launch', 'Workshop', 'Retreat', 'Meeting', 'Social'],
      default: 'Conference',
    },
    status: {
      type: String,
      enum: ['Upcoming', 'Completed', 'Cancelled'],
      default: 'Upcoming',
    },
    description: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Event', eventSchema);
