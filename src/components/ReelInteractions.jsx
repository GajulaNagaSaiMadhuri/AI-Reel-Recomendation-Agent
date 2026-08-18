import ReelCard from './ReelCard'
import { PlayIcon } from './Icons'

export default function ReelInteractions({ reels }) {
  return (
    <section className="section reel-interactions">
      <div className="section__header">
        <div className="section__title-group">
          <PlayIcon className="section__icon" />
          <div>
            <h2 className="section__title">Recent Reel Interactions</h2>
            <p className="section__subtitle">
              Sample anonymized viewing data used to infer broader interests
            </p>
          </div>
        </div>
        <span className="badge">{reels.length} Reels</span>
      </div>
      <div className="reel-grid">
        {reels.map((reel) => (
          <ReelCard key={reel.id} reel={reel} />
        ))}
      </div>
    </section>
  )
}
