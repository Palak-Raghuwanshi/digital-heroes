const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Draw = require('../models/Draw');
const Subscription = require('../models/Subscription');

// Dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeSubscriptions = await Subscription.countDocuments({ status: 'active' });
    const totalRevenue = await Subscription.aggregate([
      { $group: { _id: null, total: { $sum: '$price' } } }
    ]);

    const completedDraws = await Draw.countDocuments({ status: 'completed' });

    res.json({
      totalUsers,
      activeSubscriptions,
      totalRevenue: totalRevenue[0]?.total || 0,
      completedDraws
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all users (admin)
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .skip(skip)
      .limit(limit)
      .select('-password')
      .sort({ createdAt: -1 });

    const total = await User.countDocuments();

    res.json({
      users,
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

// Create draw (admin only)
router.post('/draws/create', async (req, res) => {
  try {
    const { month, prizePool, drawAlgorithm = 'random' } = req.body;

    const draw = await Draw.create({
      month: new Date(month),
      prizePool,
      drawAlgorithm,
      status: 'pending'
    });

    res.status(201).json(draw);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Execute draw (admin only)
router.put('/draws/:id/execute', async (req, res) => {
  try {
    const draw = await Draw.findById(req.params.id);

    if (!draw) {
      return res.status(404).json({ message: 'Draw not found' });
    }

    // Get eligible users
    const eligibleUsers = await User.find({
      'subscription.status': 'active',
      totalScoresEntered: { $gt: 0 }
    });

    if (eligibleUsers.length === 0) {
      return res.status(400).json({ message: 'No eligible participants' });
    }

    // Select winners (random for now, can be performance-based)
    const winners = [];
    const numWinners = Math.min(3, eligibleUsers.length);

    for (let i = 0; i < numWinners; i++) {
      const randomIndex = Math.floor(Math.random() * eligibleUsers.length);
      const winner = eligibleUsers[randomIndex];
      
      winners.push({
        userId: winner._id,
        position: i === 0 ? 'First' : i === 1 ? 'Second' : 'Third',
        amountWon: draw.prizePool * (0.5 - i * 0.15)
      });

      eligibleUsers.splice(randomIndex, 1);
    }

    draw.winners = winners;
    draw.status = 'completed';
    draw.completedAt = new Date();
    await draw.save();

    res.json(draw);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get pending draws
router.get('/draws/pending', async (req, res) => {
  try {
    const draws = await Draw.find({ status: 'pending' }).sort({ month: -1 });
    res.json(draws);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
