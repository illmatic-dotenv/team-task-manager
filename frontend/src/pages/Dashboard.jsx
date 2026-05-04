import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Get token from localStorage to send with requests
  const token = localStorage.getItem('token')

  const fetchProjects = async () => {
    try {
      const res = await axios.get('https://team-task-manager-production-4488.up.railway.app/api/projects', {
        headers: { authorization: token }
      })
      setProjects(res.data)
    } catch (err) {
      setError('Could not load projects')
    }
  }

  // Runs when page loads
  useEffect(() => {
    if (!token) navigate('/')
    fetchProjects()
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  const createProject = async () => {
    try {
      await axios.post('https://team-task-manager-production-4488.up.railway.app/api/projects',
        { name, description },
        { headers: { authorization: token } }
      )
      setName('')
      setDescription('')
      fetchProjects()
    } catch (err) {
      setError('Could not create project')
    }
  }

  return (
    <div style={styles.container}>
      <h2>My Projects</h2>
      {error && <p style={styles.error}>{error}</p>}

      {/* Create project form */}
      <div style={styles.form}>
        <input style={styles.input} placeholder="Project Name"
          value={name} onChange={e => setName(e.target.value)} />
        <input style={styles.input} placeholder="Description"
          value={description} onChange={e => setDescription(e.target.value)} />
        <button style={styles.btn} onClick={createProject}>+ Create Project</button>
      </div>

      {/* List of projects */}
      <div style={styles.grid}>
        {projects.map(project => (
          <div key={project.id} style={styles.card}
            onClick={() => navigate(`/project/${project.id}`)}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span style={styles.link}>View Tasks →</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '32px', maxWidth: '900px', margin: '0 auto' },
  form: { display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 },
  btn: { padding: '10px 20px', background: '#3498db', color: 'white',
    border: 'none', borderRadius: '4px', cursor: 'pointer' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '16px' },
  card: { background: '#f5f5f5', padding: '20px', borderRadius: '8px',
    cursor: 'pointer', border: '1px solid #ddd' },
  link: { color: '#3498db', fontSize: '14px' },
  error: { color: 'red' }
}

export default Dashboard