import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'member' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('https://team-task-manager-production-4488.up.railway.app/api/auth/signup', form)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>Register</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input style={styles.input} name="name" placeholder="Full Name"
          onChange={handleChange} />
        <input style={styles.input} name="email" placeholder="Email"
          onChange={handleChange} />
        <input style={styles.input} name="password" type="password"
          placeholder="Password" onChange={handleChange} />
        <select style={styles.input} name="role" onChange={handleChange}>
          <option value="member">Member</option>
          <option value="admin">Admin</option>
        </select>
        <button style={styles.btn} onClick={handleSubmit}>Register</button>
        <p>Have an account? <Link to="/">Login</Link></p>
      </div>
    </div>
  )
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', marginTop: '80px' },
  box: { background: '#f5f5f5', padding: '32px', borderRadius: '8px', width: '320px' },
  input: { display: 'block', width: '100%', marginBottom: '12px', padding: '10px',
    borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '10px', background: '#2ecc71', color: 'white',
    border: 'none', borderRadius: '4px', cursor: 'pointer' },
  error: { color: 'red', marginBottom: '10px' }
}

export default Register