import { ChartIcon } from './Icons'

export default function EmptyAnalysisState() {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">
        <ChartIcon />
      </div>
      <h3 className="empty-state__title">Ready to analyze your interests</h3>
      <p className="empty-state__text">
        Click <strong>Analyze My Interests</strong> above to let ReelMind AI
        combine signals from your recent Reel interactions and infer your
        broader technology interests.
      </p>
      <ul className="empty-state__list">
        <li>Combines watch time, likes, saves &amp; skips</li>
        <li>Infers broader interests — not single keywords</li>
        <li>Filters out skipped hype content</li>
      </ul>
    </div>
  )
}
