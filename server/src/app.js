import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

// Import Routes
import UserRouter from './routes/userRoute.js'
import BlogRouter from './routes/blogRoute.js'
import commentRouter from './routes/commentRoute.js'

const app = express()

// Middlewares
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(cookieParser());

// Route Declaration
app.use('/api/user', UserRouter)
app.use('/api/blog', BlogRouter)
app.use('/api/comment', commentRouter)

export { app }
