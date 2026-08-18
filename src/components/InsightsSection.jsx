import { InsightIcon } from './Icons'

export default function InsightsSection({ insights, visible }) {
  if (!visible) return null

  return (
    <section className="section insights">
      <h2 className="section__title section__title--center">
        Why This Recommendation?
      </h2>
      <div className="insights-grid">
        {insights.map((insight) => (
          <article key={insight.id} className="insight-card">
            <div className="insight-card__icon">
              <InsightIcon type={insight.icon} />
            </div>
            <h3 className="insight-card__title">{insight.title}</h3>
            <p className="insight-card__text">{insight.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
