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
      status: 'Completed',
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
      status: 'Completed',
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



// Get saved contracts
router.get('/saved/all', authMiddleware, async (req, res) => {
  try {
    const contracts = await Analysis.find({ 
      userId: req.user.id,
      isSaved: true
      // We will handle filtering out archived in the frontend or allow a query param, but to be simple we send all and filter frontend
    }).sort({ createdAt: -1 });

    res.json(contracts);
  } catch (error) {
    console.error('Fetch saved contracts error:', error);
    res.status(500).json({ error: 'Failed to fetch saved contracts' });
  }
});

// Get requests (contracts needing review or fix)
router.get('/requests', authMiddleware, async (req, res) => {
  try {
    const contracts = await Analysis.find({ 
      userId: req.user.id,
      status: { $in: ['Pending Review', 'Needs Fix'] }
    }).sort({ createdAt: -1 });

    res.json(contracts);
  } catch (error) {
    console.error('Fetch requests error:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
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

// Request Review
router.patch('/:id/request-review', authMiddleware, async (req, res) => {
  try {
    const contract = await Analysis.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { 
        $set: { 
          status: 'Pending Review',
          reviewRequestedAt: new Date()
        } 
      },
      { new: true }
    );

    if (!contract) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json(contract);
  } catch (error) {
    console.error('Request review error:', error);
    res.status(500).json({ error: 'Failed to request review' });
  }
});

// Resolve Review
router.patch('/:id/resolve', authMiddleware, async (req, res) => {
  try {
    const contract = await Analysis.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { 
        $set: { 
          status: 'Completed',
          reviewRequestedAt: null
        } 
      },
      { new: true }
    );

    if (!contract) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json(contract);
  } catch (error) {
    console.error('Resolve review error:', error);
    res.status(500).json({ error: 'Failed to resolve review' });
  }
});

// Update contract status and fields (Legacy/Generic)
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status, isArchived, tags } = req.body;
    const updateData = {};
    if (status !== undefined) {
      updateData.status = status;
      if (status === 'Pending Review') {
        updateData.reviewRequestedAt = new Date();
      }
    }
    if (isArchived !== undefined) updateData.isArchived = isArchived;
    if (tags !== undefined) updateData.tags = tags;

    const contract = await Analysis.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $set: updateData },
      { new: true }
    );

    if (!contract) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json(contract);
  } catch (error) {
    console.error('Update contract error:', error);
    res.status(500).json({ error: 'Failed to update contract' });
  }
});

// Delete Contract
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const contract = await Analysis.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $set: { status: 'Deleted' } },
      { new: true }
    );

    if (!contract) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json({ message: 'Contract deleted successfully', contract });
  } catch (error) {
    console.error('Delete contract error:', error);
    res.status(500).json({ error: 'Failed to delete contract' });
  }
});

// Add task to contract
router.post('/:id/tasks', authMiddleware, async (req, res) => {
  try {
    const { title, dueDate } = req.body;
    
    if (!title) {
      return res.status(400).json({ error: 'Task title is required' });
    }

    const contract = await Analysis.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id, isSaved: true },
      { 
        $push: { 
          tasks: { title, dueDate, completed: false }
        }
      },
      { new: true }
    );

    if (!contract) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json(contract);
  } catch (error) {
    console.error('Add task error:', error);
    res.status(500).json({ error: 'Failed to add task' });
  }
});

// Update task
router.patch('/:id/tasks/:taskId', authMiddleware, async (req, res) => {
  try {
    const { completed, title, dueDate } = req.body;
    const updateData = {};
    
    if (completed !== undefined) updateData['tasks.$.completed'] = completed;
    if (title !== undefined) updateData['tasks.$.title'] = title;
    if (dueDate !== undefined) updateData['tasks.$.dueDate'] = dueDate;

    const contract = await Analysis.findOneAndUpdate(
      { 
        _id: req.params.id, 
        userId: req.user.id,
        'tasks._id': req.params.taskId 
      },
      { $set: updateData },
      { new: true }
    );

    if (!contract) {
      return res.status(404).json({ error: 'Contract or task not found' });
    }

    res.json(contract);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

module.exports = router;
