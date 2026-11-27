const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Signup api

const signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body

        // 1. Validate fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please fill all required fields'
            })
        }

        // 2. Check existing user
        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            })
        }

        // 3. Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // 4. Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        })

        // 5. Generate JWT
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '7d'
            }
        )

        // 6. Save token in HTTP-only cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        // 7. Send response
        return res.status(201).json({
            success: true,
            message: 'Signup successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        })
    }
}

// Login api

const login = async (req, res) => {
    try {
        const { email, password } = req.body

        // 1. Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            })
        }

        // 2. Find user
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        // 3. Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        )

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        // 4. Generate JWT
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '7d'
            }
        )

        // 5. Save token in cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        // 6. Send response
        return res.status(200).json({
            success: true,
            message: 'Login successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        })
    }
}

// GetProfile api

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password')

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


// Logout api


const logout = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
    })

    return res.status(200).json({
        success: true,
        message: 'Logout successful'
    })
}
module.exports = { signup, login,  getProfile,logout }

