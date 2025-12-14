import express from 'express'
import { authUser } from '../middleware/authMiddleware.js'
import { addComment, getComment } from '../controllers/commentController.js'

const router = express.Router()

//router
router.post('/add', authUser, addComment)
router.post('/get', getComment)

export default router;