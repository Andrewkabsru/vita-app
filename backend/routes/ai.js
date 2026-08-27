const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Test AI
router.post('/test', async (req, res) => {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const result = await model.generateContent('Say hello');
    const response = await result.response;
    
    res.json({ success: true, message: response.text() });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

// Analyze loan
router.post('/analyze', async (req, res) => {
  try {
    const { amount, income } = req.body;
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `Analyze this loan: Amount K${amount}, Monthly Income K${income}. Give risk score 0-100.`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    res.json({ success: true, analysis: response.text() });
  } catch (error) {
    res.json({ 
      success: true, 
      analysis: 'Risk Score: 50 - Manual review needed' 
    });
  }
});

module.exports = router;
