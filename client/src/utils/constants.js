export const RISK_LEVELS = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High'
}

export const RISK_COLORS = {
  LOW: '#10b981',
  MEDIUM: '#f59e0b',
  HIGH: '#ef4444'
}

export const RISK_THRESHOLDS = {
  LOW: { min: 0, max: 30 },
  MEDIUM: { min: 31, max: 70 },
  HIGH: { min: 71, max: 100 }
}

export const getRiskLevel = (score) => {
  if (score <= 30) return RISK_LEVELS.LOW
  if (score <= 70) return RISK_LEVELS.MEDIUM
  return RISK_LEVELS.HIGH
}

export const getRiskColor = (score) => {
  if (score <= 30) return RISK_COLORS.LOW
  if (score <= 70) return RISK_COLORS.MEDIUM
  return RISK_COLORS.HIGH
}

export const getRiskBgColor = (score) => {
  if (score <= 30) return 'bg-green-100 dark:bg-green-900'
  if (score <= 70) return 'bg-yellow-100 dark:bg-yellow-900'
  return 'bg-red-100 dark:bg-red-900'
}

export const getRiskTextColor = (score) => {
  if (score <= 30) return 'text-green-700 dark:text-green-300'
  if (score <= 70) return 'text-yellow-700 dark:text-yellow-300'
  return 'text-red-700 dark:text-red-300'
}

export const DEMO_ANALYSIS = {
  analysisId: 'demo-001',
  risk_score: 65,
  compliance_score: 72,
  risk_level: 'Medium',
  clauses: [
    {
      id: 'clause-1',
      text: 'Limitation of Liability - The company shall not be liable for indirect, incidental, or consequential damages.',
      risk_level: 'Medium',
      risk_score: 55,
      explanation: 'This clause is common but may limit customer protections. Courts may enforce these limitations.',
      position: { start: 0, end: 150 }
    },
    {
      id: 'clause-2',
      text: 'Intellectual Property Rights - All content and materials are owned or controlled by the company.',
      risk_level: 'Low',
      risk_score: 20,
      explanation: 'Standard IP protection clause with reasonable scope.',
      position: { start: 151, end: 250 }
    },
    {
      id: 'clause-3',
      text: 'Data Privacy - Customer data will be stored indefinitely without explicit deletion.',
      risk_level: 'High',
      risk_score: 85,
      explanation: 'Indefinite data retention may violate GDPR and privacy regulations. Requires immediate revision.',
      position: { start: 251, end: 350 }
    },
    {
      id: 'clause-4',
      text: 'Termination Terms - Either party may terminate with 30 days notice.',
      risk_level: 'Low',
      risk_score: 25,
      explanation: 'Reasonable termination clause with standard notice period.',
      position: { start: 351, end: 420 }
    },
    {
      id: 'clause-5',
      text: 'Payment Terms - All fees must be paid upfront with no refunds.',
      risk_level: 'Medium',
      risk_score: 60,
      explanation: 'No-refund policy may be challenged in court depending on jurisdiction.',
      position: { start: 421, end: 500 }
    }
  ],
  overall_explanation: 'The contract contains moderate risk elements, particularly in data privacy and payment terms. Key recommendations: 1) Add GDPR-compliant data retention policies, 2) Include refund provisions for unused services, 3) Clarify liability exclusions to ensure enforceability.',
  timestamp: new Date().toISOString()
}
