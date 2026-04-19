const express = require('express');
const router = express.Router();
const Charity = require('../models/Charity');

// Get all charities
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    const query = { isActive: true };

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const charities = await Charity.find(query).sort({ supporters: -1 });
    res.json(charities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get charity by ID
router.get('/:id', async (req, res) => {
  try {
    const charity = await Charity.findById(req.params.id);

    if (!charity) {
      return res.status(404).json({ message: 'Charity not found' });
    }

    res.json(charity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create charity (admin only)
router.post('/', async (req, res) => {
  try {
    const { name, description, website, logo, category, registrationNumber } = req.body;

    if (!name || !category) {
      return res.status(400).json({ message: 'Name and category are required' });
    }

    const charity = await Charity.create({
      name,
      description,
      website,
      logo,
      category,
      registrationNumber
    });

    res.status(201).json(charity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update charity (admin only)
router.put('/:id', async (req, res) => {
  try {
    const charity = await Charity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!charity) {
      return res.status(404).json({ message: 'Charity not found' });
    }

    res.json(charity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
