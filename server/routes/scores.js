const express = require('express');
const router = express.Router();
const Score = require('../models/Score');
const User = require('../models/User');

// Create score
router.post('/', async (req, res) => {
  try {
    const { userId, courseDate, courseName, stablefordPoints, playerHandicap, holeByHole, notes } = req.body;

    if (!userId || !stablefordPoints || !playerHandicap) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const score = await Score.create({
      userId,
      courseDate: new Date(courseDate),
      courseName,
      stablefordPoints,
      playerHandicap,
      holeByHole,
      notes
    });

    // Update user total scores
    await User.findByIdAndUpdate(userId, {
      $inc: { totalScoresEntered: 1 }
    });

    res.status(201).json({
      success: true,
      score
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user scores
router.get('/user/:userId', async (req, res) => {
  try {
    const { month } = req.query;
    const query = { userId: req.params.userId };

    if (month) {
      const startDate = new Date(month);
      const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);
      query.courseDate = { $gte: startDate, $lte: endDate };
    }

    const scores = await Score.find(query).sort({ courseDate: -1 });
    res.json(scores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single score
router.get('/:id', async (req, res) => {
  try {
    const score = await Score.findById(req.params.id);

    if (!score) {
      return res.status(404).json({ message: 'Score not found' });
    }

    res.json(score);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update score
router.put('/:id', async (req, res) => {
  try {
    const { stablefordPoints, holeByHole, notes } = req.body;

    const score = await Score.findByIdAndUpdate(
      req.params.id,
      {
        stablefordPoints,
        holeByHole,
        notes
      },
      { new: true, runValidators: true }
    );

    if (!score) {
      return res.status(404).json({ message: 'Score not found' });
    }

    res.json(score);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete score
router.delete('/:id', async (req, res) => {
  try {
    const score = await Score.findByIdAndDelete(req.params.id);

    if (!score) {
      return res.status(404).json({ message: 'Score not found' });
    }

    // Decrement user total scores
    await User.findByIdAndUpdate(score.userId, {
      $inc: { totalScoresEntered: -1 }
    });

    res.json({ message: 'Score deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
