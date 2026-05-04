const jwt = require('jsonwebtoken')

// This runs before any protected route
// It checks if the user has a valid token
module.exports = (req, res, next) => {
  const token = req.headers['authorization']

  if (!token) return res.status(401).json({ message: 'No token, access denied' })

  try {
    // Decode the token and attach user info to the request
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next() // move on to the actual route
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' })
  }
}