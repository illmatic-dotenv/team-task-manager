const express = require('express')
const router = express.Router()
const pool = require('../db')
const authMiddleware = require('../middleware/auth')

// GET all tasks for a project
router.get('/:projectId', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE project_id = $1',
      [req.params.projectId]
    )
    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// CREATE a task
router.post('/', authMiddleware, async (req, res) => {
  const { title, description, project_id, assigned_to, due_date } = req.body
  try {
    const result = await pool.query(
      'INSERT INTO tasks (title, description, project_id, assigned_to, due_date) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, description, project_id, assigned_to, due_date]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// UPDATE task status
router.patch('/:id/status', authMiddleware, async (req, res) => {
  const { status } = req.body
  try {
    const result = await pool.query(
      'UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    )
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router