import express from 'express'
import todoRoutes from './routes/todos.js'
import { corsMiddleware } from './middlewares/cors.js'

const app = express()

app.use(express.json())

app.use(corsMiddleware)

app.use('/todos', todoRoutes)

export default app