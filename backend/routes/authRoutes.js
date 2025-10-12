const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, gmail, password, year, role } = req.body;

    if (!username || !gmail || !password || !year)
      return res.status(400).json({ error: 'Missing required fields' });

    const existingUser = await User.findOne({ $or: [{ username }, { gmail }] });
    if (existingUser)
      return res.status(400).json({ error: 'Username or Gmail already exists' });

    const hashed = await bcrypt.hash(password, 8);

    const user = new User({
      username,
      gmail,
      password: hashed,
      year,
      role: role || 'student',
    });

    await user.save();
    res.json({ message: 'User registered successfully', userId: user._id });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({ error: 'Missing fields' });

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: 'Invalid credentials' });

    res.json({
      message: 'Login successful',
      user: {
        id: user._id,
        username: user.username,
        gmail: user.gmail,
        year: user.year,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
