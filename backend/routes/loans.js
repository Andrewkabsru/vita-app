const express = require('express');
const router = express.Router();
const LoanApplication = require('../models/LoanApplication');

// Submit loan
router.post('/submit', async (req, res) => {
  try {
    const application = new LoanApplication({
      applicationId: `VMF-${Date.now()}`,
      ...req.body
    });
    await application.save();
    res.json({ success: true, applicationId: application.applicationId });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

// Get all loans
router.get('/all', async (req, res) => {
  try {
    const loans = await LoanApplication.find().sort('-createdAt');
    res.json({ success: true, loans });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

module.exports = router;
