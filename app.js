import express from 'express'
import todoRoutes from './routes/todos.js'
import { corsMiddleware } from './middlewares/cors.js'
import { currentUserMiddleware } from './middlewares/currentUser.js'

const app = express()

app.use(corsMiddleware)

app.use(express.json())

app.use(currentUserMiddleware)

app.use('/todos', todoRoutes)

export default app