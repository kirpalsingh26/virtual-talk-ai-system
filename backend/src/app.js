import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import morgan from 'morgan'
import authRoutes from './routes/auth.routes.js'
import chatRoutes from './routes/chat.routes.js'
import commentRoutes from './routes/comment.routes.js'
import feedRoutes from './routes/feed.routes.js'
import inviteRoutes from './routes/invite.routes.js'
import notificationRoutes from './routes/notification.routes.js'
import postRoutes from './routes/post.routes.js'
import searchRoutes from './routes/search.routes.js'
import socialUserRoutes from './routes/social-user.routes.js'
import storyRoutes from './routes/story.routes.js'
import whatsappRoutes from './routes/whatsapp.routes.js'

const app = express()

const allowedOrigins = String(process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://localhost:5174')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
        return
      }
      callback(new Error('Not allowed by CORS'))
    },
    credentials: true,
  })
)
app.use(express.json())
app.use(morgan('dev'))

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
})

app.use('/api', apiLimiter)

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/feed', feedRoutes)
app.use('/api/users', socialUserRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/comments', commentRoutes)
app.use('/api/stories', storyRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/search', searchRoutes)
app.use('/api/invite', inviteRoutes)
app.use('/api/whatsapp', whatsappRoutes)

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err)
  res.status(500).json({ message: 'Internal server error' })
})

export default app
