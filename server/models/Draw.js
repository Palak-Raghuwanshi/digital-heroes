const mongoose = require('mongoose');

const drawSchema = new mongoose.Schema(
  {
    month: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'active', 'completed', 'cancelled'],
      default: 'pending'
    },
    prizePool: {
      type: Number,
      required: true,
      default: 0
    },
    prizeBreakdown: {
      firstPlace: Number,
      secondPlace: Number,
      thirdPlace: Number,
      additionalPrizes: [
        {
          position: String,
          amount: Number
        }
      ]
    },
    eligibleParticipants: {
      type: Number,
      default: 0
    },
    winners: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        position: String,
        amountWon: Number,
        notified: {
          type: Boolean,
          default: false
        }
      }
    ],
    drawAlgorithm: {
      type: String,
      enum: ['random', 'performance-based'],
      default: 'random'
    },
    drawDate: Date,
    completedAt: Date,
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Draw', drawSchema);
