import express from 'express'
import { register } from '../controllers/authController.js'
import { emotionHandlers } from '../socket/emotionHandlers.js'

const router = express.Router()

router.post('/register', register)
router.post('/emote', emotionHandlers)

export default router
