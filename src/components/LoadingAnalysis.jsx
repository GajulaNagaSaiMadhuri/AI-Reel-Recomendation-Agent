export default function LoadingAnalysis() {
  return (
    <div className="analysis-loading" role="status" aria-live="polite">
      <div className="analysis-loading__spinner">
        <div className="analysis-loading__ring" />
        <div className="analysis-loading__ring analysis-loading__ring--delay" />
      </div>
      <p className="analysis-loading__text">Analyzing your Reel interactions...</p>
      <div className="analysis-loading__steps">
        <span className="analysis-loading__step">Reading engagement patterns</span>
        <span className="analysis-loading__step">Combining topic signals</span>
        <span className="analysis-loading__step">Filtering low-quality hype</span>
      </div>
    </div>
  )
}
