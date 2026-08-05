import { useApiCollection } from '../api'

const codespaceName = import.meta.env.VITE_CODESPACE_NAME
const teamsEndpoint = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/teams/`
  : 'http://localhost:8000/api/teams/'

function Teams() {
  const { items: teams, status, error, endpoint } = useApiCollection(
    'teams',
    teamsEndpoint,
  )

  return (
    <section className="view-section">
      <div className="section-heading">
        <p className="eyebrow">Teams</p>
        <h1>Training Squads</h1>
        <span className="endpoint-label">{endpoint}</span>
      </div>

      {status === 'loading' && <p className="status-text">Loading teams...</p>}
      {status === 'error' && <p className="alert alert-danger">{error}</p>}
      {status === 'ready' && (
        <div className="table-responsive data-table-wrap">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Team</th>
                <th>City</th>
                <th>Captain</th>
                <th>Members</th>
                <th>Weekly goal</th>
              </tr>
            </thead>
            <tbody>
              {teams.map((team) => (
                <tr key={team._id || team.name}>
                  <td>{team.name}</td>
                  <td>{team.city}</td>
                  <td>{team.captain}</td>
                  <td>{team.members?.join(', ')}</td>
                  <td>{team.weeklyGoalMinutes} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default Teams