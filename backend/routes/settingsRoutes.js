const express = require('express');
const User = require('../models/User');
const router = express.Router();

// Update settings
router.put('/:id', async (req, res) => {
  try {
    const { settings } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { settings }, { new: true });
    res.json({ message: 'Settings updated', settings: user.settings });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get settings
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user.settings || {});
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
