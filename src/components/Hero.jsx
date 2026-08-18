import { TargetIcon } from './Icons'

export default function Hero({ onAnalyze, analysisState }) {
  const isLoading = analysisState === 'loading'

  return (
    <section className="hero">
      <div className="hero__content">
        <span className="hero__eyebrow">Context-aware interest inference</span>
        <h2 className="hero__heading">
          Discover what your Reels really say about your interests.
        </h2>
        <p className="hero__description">
          ReelMind AI understands context and behavior across multiple Reels —
          not simple keyword matching. It combines watch patterns, likes, saves,
          and skips to infer broader technology interests and recommend meaningful
          content.
        </p>
        <button
          type="button"
          className="btn btn--primary"
          onClick={onAnalyze}
          disabled={isLoading}
        >
          <TargetIcon className="btn__icon" />
          {isLoading ? 'Analyzing…' : 'Analyze My Interests'}
        </button>
      </div>
      <div className="hero__visual" aria-hidden="true">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__card-preview">
          <div className="hero__card-line hero__card-line--short" />
          <div className="hero__card-line" />
          <div className="hero__card-line hero__card-line--medium" />
          <div className="hero__card-bar">
            <span style={{ width: '86%' }} />
          </div>
          <span className="hero__card-tag">Software Engineering</span>
        </div>
      </div>
    </section>
  )
}
