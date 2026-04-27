const express = require('express');
const authMiddleware = require('../middleware/auth');
const Analysis = require('../models/Analysis');

const router = express.Router();

// Get all uploads for the logged-in user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, limit } = req.query;
    const query = { userId: req.user.id };
    
    if (status) {
      query.status = status;
    }

    let dbQuery = Analysis.find(query)
      .sort({ createdAt: -1 })
      .select('filename status isSaved createdAt risk_score contractStatus');
      
    if (limit) {
      dbQuery = dbQuery.limit(parseInt(limit));
    }

    const uploads = await dbQuery;
      
    res.json(uploads);
  } catch (error) {
    console.error('Fetch uploads error:', error);
    res.status(500).json({ error: 'Failed to fetch uploads' });
  }
});

// Delete an upload
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const analysis = await Analysis.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!analysis) {
      return res.status(404).json({ error: 'Upload not found' });
    }

    res.json({ message: 'Upload deleted successfully' });
  } catch (error) {
    console.error('Delete upload error:', error);
    res.status(500).json({ error: 'Failed to delete upload' });
  }
});

// Save an upload as a contract
router.patch('/:id/save', authMiddleware, async (req, res) => {
  try {
    const analysis = await Analysis.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { 
        $set: { 
          isSaved: true,
          status: 'Saved',
          contractStatus: 'Active', // Kept for backward compatibility
          startDate: new Date()
        } 
      },
      { new: true }
    );

    if (!analysis) {
      return res.status(404).json({ error: 'Upload not found' });
    }

    res.json(analysis);
  } catch (error) {
    console.error('Save contract error:', error);
    res.status(500).json({ error: 'Failed to save contract' });
  }
});

module.exports = router;
