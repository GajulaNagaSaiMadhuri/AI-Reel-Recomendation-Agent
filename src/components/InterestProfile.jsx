export default function InterestProfile({ profile, visible }) {
  if (!visible) return null

  return (
    <section className="section interest-profile">
      <div className="section__header section__header--center">
        <div>
          <h2 className="section__title">Interest Profile</h2>
          <p className="section__subtitle">
            Aggregated strength across detected technology themes
          </p>
        </div>
      </div>
      <div className="interest-profile__list">
        {profile.map((item) => (
          <div key={item.label} className="interest-bar">
            <div className="interest-bar__header">
              <span className="interest-bar__label">{item.label}</span>
              <span className="interest-bar__percent">{item.percent}%</span>
            </div>
            <div className="interest-bar__track">
              <div
                className="interest-bar__fill"
                style={{
                  width: `${item.percent}%`,
                  background: `linear-gradient(90deg, ${item.color}, ${item.color}cc)`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
