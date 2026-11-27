import API from '../Utils/axios'
import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { loginUser } from '../Redux/authSlice'
import { useSelector } from 'react-redux'

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight
} from 'react-icons/fi'

const Login = () => {

  const { user, isAuthenticated, loadingji } = useSelector(
    (state) => state.auth
)

console.log({
    user,
    isAuthenticated,
    loadingji
})



  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData({
        ...formData,
        [name]: type === 'checkbox' ? checked : value
    })

    setError('')
}

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
        setLoading(true)
        setError('')

        const res = await API.post('/auth/login', {
            email: formData.email,
            password: formData.password
        })

        console.log(res.data)

        dispatch(loginUser(res.data.user))

        navigate('/home')

    } catch (error) {
        setError(
            error.response?.data?.message || 'Login failed!'
        )
    } finally {
        setLoading(false)
    }
}

  return (
    <div className="min-h-screen bg-[#f7f8fa] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Side */}
        <div className="hidden md:flex bg-[#374F6E] p-12 flex-col justify-between text-white">

          <div>
            <Link to="/home" className="text-2xl font-bold">
              JobDekho<span className="text-blue-300">.</span>
            </Link>

            <div className="mt-20">
              <p className="text-blue-200 text-sm font-medium tracking-widest uppercase">
                Your Career Starts Here
              </p>

              <h1 className="text-4xl font-bold leading-tight mt-4">
                Find the job that matches your ambition.
              </h1>

              <p className="text-blue-100 mt-5 leading-7">
                Discover exciting opportunities, connect with top companies
                and take the next step in your professional journey.
              </p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6">
            <p className="text-sm text-blue-100">
              Find opportunities. Build your future.
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="p-7 sm:p-10 md:p-12">

          <div className="mb-9">
            <Link to="/home" className="md:hidden text-xl font-bold text-[#374F6E]">
              JobDekho.
            </Link>

            <p className="text-sm font-semibold text-[#526375] mt-7 md:mt-0">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold text-[#172033] mt-2">
              Login to your account
            </h2>

            <p className="text-gray-500 text-sm mt-3">
              Enter your details to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#374F6E] transition">
                <FiMail className="text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full py-3.5 px-3 outline-none text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#374F6E] transition">
                <FiLock className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full py-3.5 px-3 outline-none text-sm"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-700"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between gap-2">

              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  className="accent-[#374F6E]"
                />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="text-sm font-semibold text-[#374F6E] hover:underline"
              >
                Forgot Password?
              </Link>

            </div>


            {error && (
             <p className="text-sm text-red-500">
             {error}
             </p>
            )}

            {/* Login Button */}
            <button
             type="submit"
             disabled={loading}
             className="w-full bg-[#374F6E] text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#263b56] transition duration-300 disabled:opacity-50"
>
             {loading ? 'Logging in...' : 'Login to Account'}
             {!loading && <FiArrowRight />}
            </button>

          </form>

          {/* Signup Link */}
          <p className="text-center text-sm text-gray-500 mt-8">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="font-bold text-[#374F6E] hover:underline"
            >
              Create Account
            </Link>
          </p>

        </div>

      </div>
    </div>
  )
}

export default Login
