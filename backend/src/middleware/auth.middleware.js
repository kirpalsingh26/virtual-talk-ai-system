import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || ''
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7)
      : null

    if (!token) {
      return res.status(401).json({ message: 'Unauthorized: token missing' })
    }

    const secret = process.env.JWT_SECRET
    const decoded = jwt.verify(token, secret)

    const user = await User.findById(decoded.sub).select('-passwordHash').lean()
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized: invalid user' })
    }

    req.user = user
    return next()
  } catch {
    return res.status(401).json({ message: 'Unauthorized: invalid token' })
  }
}
