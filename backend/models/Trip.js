const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: [true, 'Tytuł podróży jest wymagany'],
      trim: true
    },
    destination: {
      type: String,
      required: [true, 'Cel podróży jest wymagany'],
      trim: true
    },
    startDate: {
      type: Date
    },
    endDate: {
      type: Date
    },
    budget: {
      category: {
        type: String,
        enum: ['low', 'medium', 'high', 'luxury', 'custom'],
        default: 'medium'
      },
      amount: {
        type: Number,
        default: 0
      },
      currency: {
        type: String,
        default: 'PLN'
      }
    },
    travelStyle: {
      type: String,
      enum: ['backpacking', 'relaxation', 'adventure', 'cultural', 'family', 'other'],
      default: 'adventure'
    },
    interests: [
      {
        type: String
      }
    ],
    status: {
      type: String,
      enum: ['planning', 'ongoing', 'completed'],
      default: 'planning'
    },
    itinerary: [
      {
        day: Number,
        title: String,
        description: String,
        activities: [String]
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Trip', TripSchema);
