
import React from 'react'
import { Link } from 'react-router-dom'
import { FiBriefcase, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <FiBriefcase className="text-blue-400" />
              JobDekho
            </h2>
            <p className="text-gray-400 mt-4 text-sm leading-6">
              Discover opportunities, explore careers and find your
              dream job with JobDekho.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <Link to="/home" className="hover:text-white">Home</Link>
              <Link to="/jobs" className="hover:text-white">Find Jobs</Link>
              <Link to="/login" className="hover:text-white">Login</Link>
              <Link to="/signup" className="hover:text-white">Signup</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Job Seekers</h3>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <Link to="/jobs" className="hover:text-white">Browse Jobs</Link>
              <Link to="/signup" className="hover:text-white">Create Account</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4 text-gray-400">
              <a href="#" aria-label="GitHub"><FiGithub size={20} /></a>
              <a href="#" aria-label="LinkedIn"><FiLinkedin size={20} /></a>
              <a href="#" aria-label="Twitter"><FiTwitter size={20} /></a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} JobDekho. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
