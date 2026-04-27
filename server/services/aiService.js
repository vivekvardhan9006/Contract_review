// Mock AI analysis service
// Replace this with actual AI API call (OpenAI, Google, etc.)

const analyzeContract = async (fileContent, filename) => {
  try {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Parse the file content (assuming text)
    const text = typeof fileContent === 'string' 
      ? fileContent 
      : Buffer.from(fileContent, 'base64').toString('utf-8');

    // Mock analysis logic
    const clauses = extractClauses(text);
    const analysis = generateAnalysis(clauses);

    return analysis;
  } catch (error) {
    console.error('AI Service Error:', error);
    throw new Error('Failed to analyze contract');
  }
};

const extractClauses = (text) => {
  // Simple clause extraction - split by common patterns
  const clausePatterns = [
    /\d+\.\s+[^.\n]+\./g,
    /Section\s+\d+[^.]*/g,
    /Clause\s+\d+[^.]*/g
  ];

  let clauses = [];
  let position = 0;

  const sentences = text.split(/(?<=[.!?])\s+/).slice(0, 8); // Limit to 8 clauses for demo

  sentences.forEach((sentence, idx) => {
    const endPos = position + sentence.length;
    clauses.push({
      id: `clause-${idx + 1}`,
      text: sentence.substring(0, 150),
      position: { start: position, end: endPos }
    });
    position = endPos + 1;
  });

  return clauses;
};

const generateAnalysis = (clauses) => {
  const riskLevels = ['Low', 'Medium', 'High'];
  
  // Generate mock risk scores and explanations
  const analyzedClauses = clauses.map((clause, idx) => {
    const riskScore = Math.floor(Math.random() * 100);
    const riskLevel = riskScore < 40 ? 'Low' : riskScore < 70 ? 'Medium' : 'High';
    
    return {
      ...clause,
      risk_score: riskScore,
      risk_level: riskLevel,
      explanation: `This clause contains ${riskLevel.toLowerCase()} risk factors. ${getRiskExplanation(riskLevel)}`,
      improvedClause: `[Improved Version]: ${clause.text.substring(0, Math.floor(clause.text.length / 2))} to ensure safer bounds and clearer liabilities.`,
      rewrittenClause: `[Rewritten for Clarity]: ${clause.text} (Rewritten to standard plain English to remove ambiguity).`
    };
  });

  const riskScores = analyzedClauses.map(c => c.risk_score);
  const avgRiskScore = Math.round(riskScores.reduce((a, b) => a + b) / riskScores.length);
  const overallRiskLevel = avgRiskScore < 40 ? 'Low' : avgRiskScore < 70 ? 'Medium' : 'High';

  return {
    risk_score: avgRiskScore,
    compliance_score: Math.max(0, 100 - avgRiskScore),
    risk_level: overallRiskLevel,
    clauses: analyzedClauses,
    overall_explanation: `This contract has an overall ${overallRiskLevel.toLowerCase()} risk level with a risk score of ${avgRiskScore}/100. Key areas of concern include liability limitations, termination clauses, and intellectual property rights.`,
    timestamp: new Date().toISOString()
  };
};

const getRiskExplanation = (level) => {
  const explanations = {
    'Low': 'Standard legal language with minimal exposure.',
    'Medium': 'Some concerning terms that may need negotiation.',
    'High': 'Significant risks that should be reviewed by legal counsel.'
  };
  return explanations[level] || '';
};

module.exports = analyzeContract;
