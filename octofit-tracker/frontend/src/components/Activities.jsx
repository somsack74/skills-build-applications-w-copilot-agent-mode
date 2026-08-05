import { useApiCollection } from '../api'

const codespaceName = import.meta.env.VITE_CODESPACE_NAME
const activitiesEndpoint = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/activities/`
  : 'http://localhost:8000/api/activities/'

function Activities() {
  const { items: activities, status, error, endpoint } = useApiCollection(
    'activities',
    activitiesEndpoint,
  )

  return (
    <section className="view-section">
      <div className="section-heading">
        <p className="eyebrow">Activity Log</p>
        <h1>Recent Efforts</h1>
        <span className="endpoint-label">{endpoint}</span>
      </div>

      {status === 'loading' && <p className="status-text">Loading activities...</p>}
      {status === 'error' && <p className="alert alert-danger">{error}</p>}
      {status === 'ready' && (
        <div className="timeline-list">
          {activities.map((activity) => (
            <article className="timeline-item" key={activity._id}>
              <div>
                <h2>{activity.type}</h2>
                <p className="muted">{activity.userName} · {activity.teamName}</p>
              </div>
              <div className="activity-metrics">
                <span>{activity.durationMinutes} min</span>
                <span>{activity.caloriesBurned} cal</span>
                <span>{new Date(activity.completedAt).toLocaleDateString()}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Activities