import { SparkIcon } from './Icons'

export default function Header() {
  return (
    <header className="header">
      <div className="header__brand">
        <div className="header__logo">
          <SparkIcon className="header__logo-icon" />
        </div>
        <div>
          <h1 className="header__title">ReelMind AI</h1>
          <p className="header__subtitle">
            Turn your scrolling habits into smarter tech discovery.
          </p>
        </div>
      </div>
      <span className="badge badge--accent">AI Recommendation Agent</span>
    </header>
  )
}
