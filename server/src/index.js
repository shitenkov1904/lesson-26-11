import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import { errorHandler } from './middlewares/errorMiddleware.js'
import http from 'http'
import authRouter from './routes/authRotes.js'
import cookieParser from 'cookie-parser'

dotenv.config()

// подключение к mongo

const app = express()

app.use(
	cors({
		origin: [process.env.CLIENT_URL],
		credentials: true,
		methods: ['GET', 'POST', 'PUT', 'DELETE'],
		allowedHeaders: ['Content-Type', 'Authorization', 'Cookie']
	})
)

app.use(express.json())
app.use(cookieParser())

// routes:

app.use('/auth', authRouter)
// app.use('/users', userRouter)
// app.use('/chats', chatRouter)

app.use(errorHandler)

// socket

const port = process.env.PORT || 3000
const server = http.createServer(app)

server.listen(port, () => {
	console.log(`server is running on PORT: ${port}`)
})
