import express from 'express'
import cors from 'cors'
import routes from './routes/index.js'
import { errorHandler } from './middlewares/errorHandler.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/uploads', express.static('uploads'))

app.use('/api', routes)

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server running' })
})

app.use(errorHandler)

export default app