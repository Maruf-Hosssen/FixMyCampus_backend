import express, { Application, Request, Response } from 'express'
import cors from 'cors'

import globalErrorHandler from './app/middleware/globalErrorHandlers.js'
import { notfound } from './app/middleware/notFound.js'
import router from './routes/index.js'
import cookieParser from 'cookie-parser'

const app: Application = express()

// CORS Configuration
const allowedOrigins = [
  'http://localhost:5173',
  'https://your-frontend-domain.vercel.app',
  'https://fixmycampusfrontend.vercel.app'
]

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
      } else {
        callback(new Error('Not allowed by CORS'))
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
)

// Middleware
app.use(express.json())
app.use(cookieParser())

// Routes
app.use('/api/v1', router)

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
})

// Not Found middleware
app.use(notfound)

// Global Error Handler
app.use(globalErrorHandler)

export default app