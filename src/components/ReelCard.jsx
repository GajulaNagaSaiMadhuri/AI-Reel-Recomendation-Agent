import { HeartIcon, BookmarkIcon, SkipIcon } from './Icons'

const categoryColors = {
  Programming: 'cat--purple',
  Career: 'cat--indigo',
  Interviews: 'cat--blue',
  Hardware: 'cat--green',
  Hype: 'cat--red',
  DSA: 'cat--violet',
  AI: 'cat--cyan',
  Gaming: 'cat--gray',
}

export default function ReelCard({ reel }) {
  const watchClass =
    reel.watchPercent >= 80
      ? 'watch--high'
      : reel.watchPercent >= 50
        ? 'watch--medium'
        : 'watch--low'

  return (
    <article className={`reel-card ${reel.skipped ? 'reel-card--skipped' : ''}`}>
      <div className="reel-card__header">
        <span className={`category-badge ${categoryColors[reel.category] || 'cat--gray'}`}>
          {reel.category}
        </span>
        <div className="reel-card__status">
          {reel.liked && (
            <span className="reel-card__icon reel-card__icon--liked" title="Liked">
              <HeartIcon filled />
            </span>
          )}
          {reel.saved && (
            <span className="reel-card__icon reel-card__icon--saved" title="Saved">
              <BookmarkIcon filled />
            </span>
          )}
          {reel.skipped && (
            <span className="reel-card__icon reel-card__icon--skipped" title="Skipped">
              <SkipIcon />
            </span>
          )}
        </div>
      </div>

      <h3 className="reel-card__title">{reel.title}</h3>
      <p className="reel-card__topic">{reel.topic}</p>

      <div className="reel-card__meta">
        <span className="reel-card__interaction">
          {reel.interaction.join(' + ')}
        </span>
        <span className={`reel-card__watch ${watchClass}`}>
          {reel.watchPercent}% watched
        </span>
      </div>

      <div className="reel-card__progress">
        <div
          className="reel-card__progress-fill"
          style={{ width: `${reel.watchPercent}%` }}
        />
      </div>
    </article>
  )
}
