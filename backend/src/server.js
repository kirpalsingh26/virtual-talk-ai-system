import dotenv from 'dotenv'
import { existsSync } from 'fs'
import http from 'http'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'
import { Server } from 'socket.io'
import app from './app.js'
import { connectDB } from './config/db.js'
import { setIO } from './socket-hub.js'
import { setupSocket } from './socket.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootEnvPath = resolve(__dirname, '../../.env')
const backendEnvPath = resolve(__dirname, '../.env')

dotenv.config({
  path: existsSync(rootEnvPath) ? rootEnvPath : backendEnvPath,
  override: true,
})

const port = Number(process.env.PORT || 5001)
const allowedOrigins = String(process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://localhost:5174')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

async function startServer() {
  try {
    await connectDB()

    const server = http.createServer(app)
    const io = new Server(server, {
      cors: {
        origin: allowedOrigins,
        credentials: true,
      },
    })

    setIO(io)
    setupSocket(io)

    server.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`Backend running on http://localhost:${port}`)
    })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to start server', error)
    process.exit(1)
  }
}

startServer()
