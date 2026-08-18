import { SparkIcon } from './Icons'

export default function AnalysisSection({ result, visible }) {
  if (!visible || !result) return null

  return (
    <div className="analysis-result">
      <div className="analysis-result__header">
        <SparkIcon className="analysis-result__icon" />
        <h3 className="analysis-result__label">Interest Detected</h3>
      </div>

      <p className="analysis-result__primary">{result.primaryInterest}</p>

      <div className="analysis-result__secondary">
        <span className="analysis-result__secondary-label">Secondary interests</span>
        <ul className="tag-list">
          {result.secondaryInterests.map((interest) => (
            <li key={interest} className="tag-list__item">
              {interest}
            </li>
          ))}
        </ul>
      </div>

      <div className="confidence-badge">
        <span className="confidence-badge__score">{result.confidence}%</span>
        <span className="confidence-badge__label">{result.confidenceLabel}</span>
      </div>

      <p className="analysis-result__explanation">{result.explanation}</p>
    </div>
  )
}
