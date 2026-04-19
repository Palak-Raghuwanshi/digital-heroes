const express = require('express');
const router = express.Router();
const Subscription = require('../models/Subscription');
const User = require('../models/User');

// Create subscription
router.post('/', async (req, res) => {
  try {
    const { userId, plan, charityId } = req.body;

    if (!userId || !plan) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const pricing = {
      monthly: 9.99,
      yearly: 99.99
    };

    const subscription = await Subscription.create({
      userId,
      plan,
      price: pricing[plan],
      charityId,
      renewalDate: new Date(Date.now() + (plan === 'monthly' ? 30 : 365) * 24 * 60 * 60 * 1000)
    });

    // Update user subscription status
    await User.findByIdAndUpdate(userId, {
      'subscription.status': 'active',
      'subscription.plan': plan,
      'subscription.startDate': new Date(),
      'subscription.renewalDate': subscription.renewalDate
    });

    res.status(201).json({
      success: true,
      subscription
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get subscription
router.get('/:userId', async (req, res) => {
  try {
    const subscription = await Subscription.findOne({ userId: req.params.userId });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Cancel subscription
router.put('/:id/cancel', async (req, res) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      {
        status: 'cancelled',
        cancellationDate: new Date()
      },
      { new: true }
    );

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    // Update user subscription status
    await User.findByIdAndUpdate(subscription.userId, {
      'subscription.status': 'cancelled'
    });

    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
