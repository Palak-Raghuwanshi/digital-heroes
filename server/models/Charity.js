const mongoose = require('mongoose');

const charitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide charity name'],
      unique: true
    },
    description: String,
    website: String,
    logo: String,
    category: {
      type: String,
      enum: ['healthcare', 'education', 'environment', 'social', 'sports'],
      required: true
    },
    registrationNumber: String,
    totalContributions: {
      type: Number,
      default: 0
    },
    supporters: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Charity', charitySchema);
