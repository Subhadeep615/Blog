import express from 'express'
import { upload } from '../middleware/multerMiddleware.js';
import { authUser } from '../middleware/authMiddleware.js'
import { addBlog, listBlog } from '../controllers/blogController.js'

const router = express.Router()

//router
router.post('/add', authUser, upload.single('image'), addBlog)
router.get('/list', listBlog)

export default router;