const express = require('express')
const router = express.Router()
const pool = require('../db')
const authMiddleware = require('../middleware/auth')

// GET projects — admins see all, members see their assigned ones
router.get('/', authMiddleware, async (req, res) => {
  try {
    let result

    if (req.user.role === 'admin') {
      // Admin sees all projects
      result = await pool.query('SELECT * FROM projects')
    } else {
      // Member sees only projects they are added to
      result = await pool.query(
        `SELECT projects.* FROM projects
         JOIN project_members ON projects.id = project_members.project_id
         WHERE project_members.user_id = $1`,
        [req.user.id]
      )
    }

    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// CREATE a new project (admin only)
router.post('/', authMiddleware, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Only admins can create projects' })
  }

  const { name, description } = req.body
  try {
    const result = await pool.query(
      'INSERT INTO projects (name, description, created_by) VALUES ($1, $2, $3) RETURNING *',
      [name, description, req.user.id]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ADD a member to a project (admin only)
router.post('/:projectId/members', authMiddleware, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Only admins can add members' })
  }

  const { userId } = req.body
  try {
    await pool.query(
      'INSERT INTO project_members (project_id, user_id) VALUES ($1, $2)',
      [req.params.projectId, userId]
    )
    res.json({ message: 'Member added successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router