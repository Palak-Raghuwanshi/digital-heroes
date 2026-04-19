const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get user profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate('selectedCharity');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user profile
router.put('/:id', async (req, res) => {
  try {
    const { firstName, lastName, handicap, selectedCharity } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        firstName,
        lastName,
        handicap,
        selectedCharity
      },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get leaderboard
router.get('/leaderboard/monthly', async (req, res) => {
  try {
    const users = await User.find()
      .select('firstName lastName totalScoresEntered totalCharityContribution')
      .sort({ totalScoresEntered: -1 })
      .limit(100);

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
