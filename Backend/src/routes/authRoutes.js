const express = require('express')
const router = express.Router()

const { signup, login,  getProfile,logout } = require('../controllers/authController')
const authMiddleware = require('../middlewares/authMiddleware')
const authorizeRoles = require('../middlewares/roleMiddleware')

router.post('/signup', signup)

router.post('/login', login)

router.get('/profile', authMiddleware, getProfile)

router.post('/logout', logout)

router.get(
    '/recruiter-dashboard',
    authMiddleware,
    authorizeRoles('Recruiter'),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: 'Welcome to Recruiter Dashboard'
        })
    }
)

module.exports = router