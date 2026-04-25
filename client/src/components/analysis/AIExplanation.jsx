import React from 'react'
import { Lightbulb } from 'lucide-react'

const AIExplanation = ({ explanation = '' }) => {
  const parseExplanation = (text) => {
    // Split by numbers followed by closing parenthesis for numbered recommendations
    const parts = text.split(/(\d+\))/g).filter(Boolean)
    
    const items = []
    for (let i = 0; i < parts.length; i += 2) {
      if (parts[i] && parts[i + 1]) {
        items.push({
          number: parts[i].trim(),
          text: parts[i + 1].trim()
        })
      }
    }

    return items.length > 0 ? items : null
  }

  const recommendations = parseExplanation(explanation)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 hover-lift">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
          <Lightbulb className="text-blue-600 dark:text-blue-400" size={24} />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          AI Analysis & Recommendations
        </h3>
      </div>

      {recommendations ? (
        <div className="space-y-4">
          {recommendations.map((item, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 font-semibold text-sm">
                  {item.number.replace(')', '')}
                </div>
              </div>
              <div className="flex-1 pt-1">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {explanation}
          </p>
        </div>
      )}

      {/* Key Takeaways */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Takeaways</h4>
        <ul className="space-y-2">
          <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
            <span className="text-blue-600 dark:text-blue-400 font-bold mt-0.5">•</span>
            <span>Review high-risk clauses immediately with legal counsel</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
            <span className="text-yellow-600 dark:text-yellow-400 font-bold mt-0.5">•</span>
            <span>Negotiate medium-risk items for better protection</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
            <span className="text-green-600 dark:text-green-400 font-bold mt-0.5">•</span>
            <span>Ensure compliance with local and international regulations</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default AIExplanation
