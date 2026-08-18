export default function RecommendationCard({ recommendation, visible }) {
  if (!visible || !recommendation) return null

  return (
    <article className="recommendation-card">
      <header className="recommendation-card__header">
        <span className="recommendation-card__eyebrow">Personalized Recommendation</span>
        <h3 className="recommendation-card__title">{recommendation.recommendedReel}</h3>
      </header>

      <div className="recommendation-card__grid">
        <div className="recommendation-card__field">
          <span className="recommendation-card__field-label">Current Reel</span>
          <p>{recommendation.currentReel}</p>
        </div>
        <div className="recommendation-card__field">
          <span className="recommendation-card__field-label">Interest Detected</span>
          <p className="recommendation-card__highlight">{recommendation.interestDetected}</p>
        </div>
      </div>

      <div className="recommendation-card__block">
        <span className="recommendation-card__field-label">Why</span>
        <p>{recommendation.why}</p>
      </div>

      <div className="recommendation-card__featured">
        <span className="recommendation-card__featured-label">Recommended Tech Reel</span>
        <p className="recommendation-card__featured-title">
          {recommendation.recommendedReel}
        </p>
        <div className="recommendation-card__tags">
          <span className="category-badge cat--violet">{recommendation.category}</span>
          <span className="meta-tag">{recommendation.difficulty}</span>
          <span className="meta-tag meta-tag--success">{recommendation.confidence} Confidence</span>
        </div>
      </div>

      <div className="recommendation-card__block">
        <span className="recommendation-card__field-label">Why This Recommendation</span>
        <p>{recommendation.whyThisRecommendation}</p>
      </div>
    </article>
  )
}
