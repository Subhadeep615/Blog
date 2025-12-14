import express from 'express'
import { upload } from '../middleware/multerMiddleware.js';
import { authUser } from '../middleware/authMiddleware.js';
import { registerUser, loginUser, userById, profileUser, editProfileUser, logoutUser } from '../controllers/userController.js';

const router = express.Router()

//router
router.post('/register', registerUser)
router.post('/login', loginUser)
router.post('/id', userById)
router.get('/profile', authUser, profileUser)
router.post('/profile-edit', authUser, upload.single('profile_picture'), editProfileUser)
router.get('/logout', authUser, logoutUser)

export default router;