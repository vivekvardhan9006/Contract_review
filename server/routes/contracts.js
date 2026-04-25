const express = require('express');
const authMiddleware = require('../middleware/auth');
const Analysis = require('../models/Analysis');
const analyzeContract = require('../services/aiService');

const router = express.Router();

// Analyze contract (file)
router.post('/analyze', authMiddleware, async (req, res) => {
  try {
    const { file, filename } = req.body;
    const userId = req.user.id;

    if (!file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    // Call AI service to analyze contract
    const analysisResult = await analyzeContract(file, filename);

    // Save analysis to database
    const analysis = new Analysis({
      userId,
      filename,
      ...analysisResult
    });

    await analysis.save();

    res.json({
      analysisId: analysis._id,
      ...analysisResult
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Contract analysis failed' });
  }
});

// Analyze contract (text)
router.post('/analyze-text', authMiddleware, async (req, res) => {
  try {
    const { text, filename } = req.body;
    const userId = req.user.id;

    if (!text) {
      return res.status(400).json({ error: 'No text provided' });
    }

    // Call AI service to analyze contract
    const analysisResult = await analyzeContract(text, filename);

    // Save analysis to database
    const analysis = new Analysis({
      userId,
      filename,
      ...analysisResult
    });

    await analysis.save();

    res.json({
      analysisId: analysis._id,
      ...analysisResult
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Contract analysis failed' });
  }
});

// Get analysis history (optional)
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const analyses = await Analysis.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(10);

    res.json(analyses);
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// Get specific analysis
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    res.json(analysis);
  } catch (error) {
    console.error('Get analysis error:', error);
    res.status(500).json({ error: 'Failed to fetch analysis' });
  }
});

module.exports = router;
