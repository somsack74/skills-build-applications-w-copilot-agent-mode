import { useApiCollection } from '../api'

const codespaceName = import.meta.env.VITE_CODESPACE_NAME
const usersEndpoint = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/users/`
  : 'http://localhost:8000/api/users/'

function Users() {
  const { items: users, status, error, endpoint } = useApiCollection(
    'users',
    usersEndpoint,
  )

  return (
    <section className="view-section">
      <div className="section-heading">
        <p className="eyebrow">Profiles</p>
        <h1>Members</h1>
        <span className="endpoint-label">{endpoint}</span>
      </div>

      {status === 'loading' && <p className="status-text">Loading users...</p>}
      {status === 'error' && <p className="alert alert-danger">{error}</p>}
      {status === 'ready' && (
        <div className="data-grid users-grid">
          {users.map((user) => (
            <article className="data-card" key={user._id || user.username}>
              <div>
                <h2>{user.displayName || user.username}</h2>
                <p className="muted">@{user.username}</p>
              </div>
              <p>{user.fitnessGoal}</p>
              <div className="metric-row">
                <span>Weekly goal</span>
                <strong>{user.weeklyMinutesGoal} min</strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Users