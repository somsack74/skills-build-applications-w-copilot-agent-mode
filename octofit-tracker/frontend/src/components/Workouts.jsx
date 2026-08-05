import { useApiCollection } from '../api'

const codespaceName = import.meta.env.VITE_CODESPACE_NAME
const workoutsEndpoint = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/workouts/`
  : 'http://localhost:8000/api/workouts/'

function Workouts() {
  const { items: workouts, status, error, endpoint } = useApiCollection(
    'workouts',
    workoutsEndpoint,
  )

  return (
    <section className="view-section">
      <div className="section-heading">
        <p className="eyebrow">Suggestions</p>
        <h1>Workout Plans</h1>
        <span className="endpoint-label">{endpoint}</span>
      </div>

      {status === 'loading' && <p className="status-text">Loading workouts...</p>}
      {status === 'error' && <p className="alert alert-danger">{error}</p>}
      {status === 'ready' && (
        <div className="data-grid workout-grid">
          {workouts.map((workout) => (
            <article className="data-card workout-card" key={workout._id || workout.title}>
              <div>
                <h2>{workout.title}</h2>
                <p className="muted">{workout.focus}</p>
              </div>
              <div className="metric-row">
                <span>{workout.difficulty}</span>
                <strong>{workout.durationMinutes} min</strong>
              </div>
              <ul className="exercise-list">
                {workout.exercises?.map((exercise) => (
                  <li key={exercise}>{exercise}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Workouts