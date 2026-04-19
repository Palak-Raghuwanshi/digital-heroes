const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    courseDate: {
      type: Date,
      required: [true, 'Please provide the date of the score']
    },
    courseName: {
      type: String,
      required: [true, 'Please provide the course name']
    },
    stablefordPoints: {
      type: Number,
      required: [true, 'Please provide the Stableford points'],
      min: 0
    },
    holes: {
      type: Number,
      enum: [9, 18],
      default: 18
    },
    holeByHole: [
      {
        holeNumber: Number,
        par: Number,
        score: Number,
        stablefordPoints: Number
      }
    ],
    playerHandicap: {
      type: Number,
      required: true
    },
    courseRating: {
      type: Number
    },
    slopeRating: {
      type: Number
    },
    notes: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Index for efficient queries
scoreSchema.index({ userId: 1, courseDate: -1 });

module.exports = mongoose.model('Score', scoreSchema);
