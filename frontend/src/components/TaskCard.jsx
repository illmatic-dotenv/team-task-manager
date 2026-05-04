function TaskCard({ task, onStatusChange }) {
  const statusColors = {
    todo: '#e74c3c',
    inprogress: '#f39c12',
    done: '#2ecc71'
  }

  return (
    <div style={styles.card}>
      <div style={styles.top}>
        <h4 style={styles.title}>{task.title}</h4>
        <span style={{ ...styles.badge, background: statusColors[task.status] }}>
          {task.status}
        </span>
      </div>
      <p style={styles.desc}>{task.description}</p>
      {task.due_date && (
        <p style={styles.due}>Due: {new Date(task.due_date).toLocaleDateString()}</p>
      )}

      {/* Status update buttons */}
      <div style={styles.actions}>
        <button style={styles.actionBtn} onClick={() => onStatusChange(task.id, 'todo')}>
          Todo
        </button>
        <button style={styles.actionBtn} onClick={() => onStatusChange(task.id, 'inprogress')}>
          In Progress
        </button>
        <button style={styles.actionBtn} onClick={() => onStatusChange(task.id, 'done')}>
          Done
        </button>
      </div>
    </div>
  )
}

const styles = {
  card: { background: '#f9f9f9', border: '1px solid #ddd', borderRadius: '8px',
    padding: '16px', marginBottom: '12px' },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { margin: 0 },
  badge: { padding: '4px 10px', borderRadius: '12px', color: 'white', fontSize: '12px' },
  desc: { color: '#666', margin: '8px 0' },
  due: { fontSize: '13px', color: '#999' },
  actions: { display: 'flex', gap: '8px', marginTop: '10px' },
  actionBtn: { padding: '4px 12px', border: '1px solid #ccc', borderRadius: '4px',
    cursor: 'pointer', background: 'white' }
}

export default TaskCard