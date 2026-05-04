import { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import TaskCard from '../components/TaskCard'

function ProjectDetail() {
  const { id } = useParams() // gets project id from URL
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState({ title: '', description: '', due_date: '' })
  const [error, setError] = useState('')
  const token = localStorage.getItem('token')

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`https://team-task-manager-production-4488.up.railway.app/api/tasks/${id}`, {
        headers: { authorization: token }
      })
      setTasks(res.data)
    } catch (err) {
      setError('Could not load tasks')
    }
  }

useEffect(() => {
    fetchTasks()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const createTask = async () => {
    try {
      await axios.post('https://team-task-manager-production-4488.up.railway.app/api/tasks',
        { ...form, project_id: id },
        { headers: { authorization: token } }
      )
      setForm({ title: '', description: '', due_date: '' })
      fetchTasks()
    } catch (err) {
      setError('Could not create task')
    }
  }

  const updateStatus = async (taskId, status) => {
    try {
      await axios.patch(`https://team-task-manager-production-4488.up.railway.app/api/tasks/${taskId}/status`,
        { status },
        { headers: { authorization: token } }
      )
      fetchTasks()
    } catch (err) {
      setError('Could not update task')
    }
  }

  return (
    <div style={styles.container}>
      <h2>Project Tasks</h2>
      {error && <p style={styles.error}>{error}</p>}

      {/* Create task form */}
      <div style={styles.form}>
        <input style={styles.input} placeholder="Task Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })} />
        <input style={styles.input} placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })} />
        <input style={styles.input} type="date"
          value={form.due_date}
          onChange={e => setForm({ ...form, due_date: e.target.value })} />
        <button style={styles.btn} onClick={createTask}>+ Add Task</button>
      </div>

      {/* Task list */}
      <div>
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} onStatusChange={updateStatus} />
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '32px', maxWidth: '800px', margin: '0 auto' },
  form: { display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 },
  btn: { padding: '10px 20px', background: '#2ecc71', color: 'white',
    border: 'none', borderRadius: '4px', cursor: 'pointer' },
  error: { color: 'red' }
}

export default ProjectDetail