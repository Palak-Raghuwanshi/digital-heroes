const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    plan: {
      type: String,
      enum: ['monthly', 'yearly'],
      required: true
    },
    status: {
      type: String,
      enum: ['active', 'paused', 'cancelled', 'expired'],
      default: 'active'
    },
    price: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'USD'
    },
    startDate: {
      type: Date,
      default: Date.now
    },
    renewalDate: Date,
    cancellationDate: Date,
    stripeSubscriptionId: String,
    stripeCustomerId: String,
    charityContributionPercentage: {
      type: Number,
      default: 10
    },
    charityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Charity'
    },
    paymentMethod: {
      type: String,
      enum: ['credit_card', 'debit_card', 'paypal'],
      default: 'credit_card'
    },
    autoRenew: {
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

module.exports = mongoose.model('Subscription', subscriptionSchema);
