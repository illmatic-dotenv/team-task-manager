import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

  const user = JSON.parse(localStorage.getItem('user') || 'null')

  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>TaskManager</span>
      <div>
        {user ? (
          <>
            <span style={styles.welcome}>Hi, {user.name}</span>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <button onClick={logout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '12px 24px', background: '#1e1e2e', color: 'white' },
  brand: { fontWeight: 'bold', fontSize: '20px' },
  link: { color: 'white', marginRight: '16px', textDecoration: 'none' },
  welcome: { marginRight: '16px', color: '#aaa' },
  btn: { background: '#e74c3c', color: 'white', border: 'none',
    padding: '6px 14px', cursor: 'pointer', borderRadius: '4px' }
}

export default Navbar