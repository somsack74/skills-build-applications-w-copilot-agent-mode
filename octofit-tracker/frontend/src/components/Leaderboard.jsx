import { useApiCollection } from '../api'

const codespaceName = import.meta.env.VITE_CODESPACE_NAME
const leaderboardEndpoint = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/leaderboard/`
  : 'http://localhost:8000/api/leaderboard/'

function Leaderboard() {
  const { items: leaderboard, status, error, endpoint } = useApiCollection(
    'leaderboard',
    leaderboardEndpoint,
  )

  return (
    <section className="view-section">
      <div className="section-heading">
        <p className="eyebrow">Competition</p>
        <h1>Leaderboard</h1>
        <span className="endpoint-label">{endpoint}</span>
      </div>

      {status === 'loading' && <p className="status-text">Loading leaderboard...</p>}
      {status === 'error' && <p className="alert alert-danger">{error}</p>}
      {status === 'ready' && (
        <div className="leaderboard-list">
          {leaderboard.map((entry) => (
            <article className="leaderboard-row" key={entry._id || entry.rank}>
              <span className="rank-badge">#{entry.rank}</span>
              <div>
                <h2>{entry.userName}</h2>
                <p className="muted">{entry.teamName}</p>
              </div>
              <div className="score-block">
                <strong>{entry.points}</strong>
                <span>{entry.weeklyMinutes} min</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Leaderboard