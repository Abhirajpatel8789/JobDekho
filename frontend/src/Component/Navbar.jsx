
import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { logoutUser } from '../Redux/authSlice'
import API from '../Utils/axios'

const Navbar = () => {

  const { user, isAuthenticated, loading } = useSelector(
    (state) => state.auth
  )

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
  { name: 'Home', path: '/home' },
  { name: 'Find Jobs', path: '/jobs' },

  ...(isAuthenticated && user?.role === 'Job Seeker'
    ? [{ name: 'My Applications', path: '/my-applications' }]
    : []),

  ...(isAuthenticated && user?.role === 'Recruiter'
    ? [{ name: 'Recruiter Dashboard', path: '/recruiter-dashboard' }]
    : [])
  ]

  // Logout Function
  const handleLogout = async () => {
    try {
      await API.post('/auth/logout')

      dispatch(logoutUser())
      setMenuOpen(false)
      navigate('/login')

    } catch (error) {
      console.log('Logout failed:', error)
    }
  }

  // Navigation Link Styling
  const navStyle = ({ isActive }) =>
    `px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-[#050505] text-white'
        : 'text-[#677489] hover:text-[#050505]'
    }`

  return (
    <nav className="w-full bg-[#FCFCFC] border-b border-[#A1A5AE]/20">

      <div className="max-w-350 mx-auto px-6 lg:px-12">

        <div className="h-20.5 flex items-center justify-between">

          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2">

            <div className="w-9 h-9 rounded-full bg-[#050505] flex items-center justify-center">
              <span className="text-white text-xs font-bold">
                JD
              </span>
            </div>

            <h1 className="text-xl font-bold tracking-tight text-[#050505]">
              JobDekho
            </h1>

          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                className={navStyle}
              >
                {link.name}
              </NavLink>
            ))}

          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-5">

            {!loading && (
              <>
                {isAuthenticated ? (
                  <>
                    <span className="text-sm font-semibold text-[#374F6E]">
                      Welcome, {user?.name}
                    </span>

                    <button
                      onClick={handleLogout}
                      className="bg-[#374F6E] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#050505] transition duration-300"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="text-sm font-medium text-[#374F6E] hover:text-black transition"
                    >
                      Log in
                    </Link>

                    <Link
                      to="/signup"
                      className="bg-[#374F6E] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#050505] transition duration-300"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-[#050505]"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden pb-6 flex flex-col gap-4">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                onClick={() => setMenuOpen(false)}
                className={navStyle}
              >
                {link.name}
              </NavLink>
            ))}

            {!loading && (
              <>
                {isAuthenticated ? (
                  <>
                    <div className="px-5 text-sm font-semibold text-[#374F6E]">
                      Welcome, {user?.name}
                    </div>

                    <button
                      onClick={handleLogout}
                      className="bg-[#374F6E] text-white px-5 py-3 rounded-full text-sm text-center"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                      className="px-5 py-2 text-sm font-medium text-[#374F6E]"
                    >
                      Log in
                    </Link>

                    <Link
                      to="/signup"
                      onClick={() => setMenuOpen(false)}
                      className="bg-[#374F6E] text-white px-5 py-3 rounded-full text-sm text-center"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </>
            )}

          </div>
        )}

      </div>

    </nav>
  )
}

export default Navbar
