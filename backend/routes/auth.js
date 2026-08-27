const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    
    const existing = await User.findOne({ email });
    if (existing) {
      return res.json({ success: false, error: 'User exists' });
    }
    
    const user = new User({ name, email, password, phone, role });
    await user.save();
    
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
    
    res.json({ success: true, token, user: { name, email, role } });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.json({ success: false, error: 'User not found' });
    }
    
    const match = await user.comparePassword(password);
    if (!match) {
      return res.json({ success: false, error: 'Wrong password' });
    }
    
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
    
    res.json({ success: true, token, user: { name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

module.exports = router;
