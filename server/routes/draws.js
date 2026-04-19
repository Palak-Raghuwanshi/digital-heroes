const express = require('express');
const router = express.Router();
const Draw = require('../models/Draw');
const User = require('../models/User');

// Get active draw
router.get('/current', async (req, res) => {
  try {
    const currentDraw = await Draw.findOne({ status: 'active' })
      .populate('winners.userId', 'firstName lastName email');

    if (!currentDraw) {
      return res.status(404).json({ message: 'No active draw' });
    }

    res.json(currentDraw);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get draw by month
router.get('/:month', async (req, res) => {
  try {
    const date = new Date(req.params.month);
    const draw = await Draw.findOne({
      month: {
        $gte: new Date(date.getFullYear(), date.getMonth(), 1),
        $lt: new Date(date.getFullYear(), date.getMonth() + 1, 1)
      }
    }).populate('winners.userId', 'firstName lastName email');

    if (!draw) {
      return res.status(404).json({ message: 'No draw for this month' });
    }

    res.json(draw);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all draws (pagination)
router.get('/', async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;
    const skip = (page - 1) * limit;

    const draws = await Draw.find()
      .sort({ month: -1 })
      .skip(skip)
      .limit(limit)
      .populate('winners.userId', 'firstName lastName email');

    const total = await Draw.countDocuments();

    res.json({
      draws,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Check user draw eligibility
router.get('/user/:userId/eligibility', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isEligible = user.subscription.status === 'active' && user.totalScoresEntered > 0;

    res.json({
      eligible: isEligible,
      reason: isEligible ? 'User is eligible for draws' : 'Active subscription and at least one score required'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
