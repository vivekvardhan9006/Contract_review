import React from 'react'
import { getRiskColor, getRiskLevel, getRiskBgColor, getRiskTextColor } from '../../utils/constants'
import { AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react'

const RiskLevelIndicator = ({ score }) => {
  const level = getRiskLevel(score)
  const bgColor = getRiskBgColor(score)
  const textColor = getRiskTextColor(score)

  const icons = {
    'Low': <CheckCircle className="inline mr-2" size={24} />,
    'Medium': <AlertCircle className="inline mr-2" size={24} />,
    'High': <AlertTriangle className="inline mr-2" size={24} />,
  }

  return (
    <div className={`rounded-xl p-6 ${bgColor} border border-current border-opacity-20`}>
      <div className={`flex items-center ${textColor}`}>
        {icons[level]}
        <div>
          <p className="text-sm font-medium opacity-80">Overall Risk Level</p>
          <p className="text-3xl font-bold">{level}</p>
        </div>
      </div>
    </div>
  )
}

export default RiskLevelIndicator
