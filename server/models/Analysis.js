const mongoose = require('mongoose');

const clauseSchema = new mongoose.Schema({
  id: String,
  text: String,
  risk_level: String,
  risk_score: Number,
  explanation: String,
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
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Analysis', analysisSchema);
