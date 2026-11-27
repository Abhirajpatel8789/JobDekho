import API from '../Utils/axios'
import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { loginUser } from '../Redux/authSlice'
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight
} from 'react-icons/fi'

const Signup = () => {

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()


  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Job Seeker'
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })

    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match!')
        return
    }

    try {
        setLoading(true)
        setError('')

        const { confirmPassword, ...signupData } = formData

        const res = await API.post('/auth/signup', signupData)

        console.log(res.data)
        dispatch(loginUser(res.data.user))

        navigate('/home')

    } catch (error) {
        setError(
            error.response?.data?.message || 'Signup failed!'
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
              <p className="text-sm text-blue-200 font-medium tracking-widest">
                START YOUR JOURNEY
              </p>

              <h1 className="text-4xl font-bold leading-tight mt-4">
                Your next opportunity is waiting for you.
              </h1>

              <p className="text-blue-100 mt-5 leading-7">
                Create your account, explore opportunities and
                connect with companies that match your career goals.
              </p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6">
            <p className="text-sm text-blue-100">
              Create your profile. Discover your future.
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="p-7 sm:p-10 md:p-12">

          <div className="mb-7">

            <Link to="/home" className="md:hidden text-xl font-bold text-[#374F6E]">
              JobDekho.
            </Link>

            <p className="text-sm font-semibold text-[#526375] mt-7 md:mt-0">
              GET STARTED
            </p>

            <h2 className="text-3xl font-bold text-[#172033] mt-2">
              Create your account
            </h2>

            <p className="text-gray-500 text-sm mt-3">
              Join JobDekho and find your next opportunity.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#374F6E]">
                <FiUser className="text-gray-400" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full py-3 px-3 outline-none text-sm"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#374F6E]">
                <FiMail className="text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full py-3 px-3 outline-none text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#374F6E]">
                <FiLock className="text-gray-400" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  minLength={6}
                  className="w-full py-3 px-3 outline-none text-sm"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#374F6E]">
                <FiLock className="text-gray-400" />

                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  className="w-full py-3 px-3 outline-none text-sm"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-gray-400"
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Register As
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none text-sm bg-white focus:border-[#374F6E]"
              >
                <option value="Job Seeker">Job Seeker</option>
                <option value="Recruiter">Recruiter</option>
              </select>
            </div>

            {/* Error */}
            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#374F6E] text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#263b56] transition disabled:opacity-50"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <FiArrowRight />}
            </button>

          </form>

          <p className="text-center text-sm text-gray-500 mt-7">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-[#374F6E] hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Signup
