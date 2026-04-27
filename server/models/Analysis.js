const mongoose = require('mongoose');

const clauseSchema = new mongoose.Schema({
  id: String,
  text: String,
  risk_level: String,
  risk_score: Number,
  explanation: String,
  improvedClause: String,
  rewrittenClause: String,
  position: {
    start: Number,
    end: Number
  }
});

const analysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  filename: String,
  risk_score: Number,
  compliance_score: Number,
  risk_level: String,
  clauses: [clauseSchema],
  overall_explanation: String,
  status: {
    type: String,
    enum: ['Processing', 'Completed', 'Pending Review', 'Needs Fix', 'Saved', 'Expired', 'Deleted', 'Failed'],
    default: 'Processing'
  },
  isSaved: {
    type: Boolean,
    default: false
  },
  isArchived: {
    type: Boolean,
    default: false
  },
  reviewRequestedAt: Date,
  tags: [String],
  tasks: [{
    title: String,
    dueDate: Date,
    completed: {
      type: Boolean,
      default: false
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Analysis', analysisSchema);
