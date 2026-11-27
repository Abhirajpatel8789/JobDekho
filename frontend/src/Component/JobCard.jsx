
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiMapPin,
  FiBriefcase,
  FiArrowUpRight,
  FiBookmark
} from 'react-icons/fi'
import API from '../Utils/axios'

const JobCard = ({ info }) => {

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleApply = async () => {
    try {
      setLoading(true)
      setMessage('')

      const res = await API.post(`/applications/${info._id}`, {
        coverLetter: ''
      })

      setMessage(res.data.message)

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Something went wrong'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-lg hover:border-gray-300 transition-all duration-300">

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#eef1f5] flex items-center justify-center text-[#374F6E] font-bold text-lg">
            {info.company?.charAt(0)}
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              {info.company}
            </h3>
            <p className="text-sm text-gray-500">Company</p>
          </div>
        </div>

        <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500">
          <FiBookmark size={19} />
        </button>
      </div>

      <div className="mt-5">
        <h2 className="text-xl font-bold text-[#172033]">
          {info.title}
        </h2>

        <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <FiMapPin />
            {info.location}
          </span>

          <span className="flex items-center gap-1.5">
            <FiBriefcase />
            {info.jobType}
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500">Salary</p>
          <p className="text-lg font-bold text-[#374F6E]">
            {info.salary}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link to={`/jobdetails/${info._id}`}>
            Details
          </Link>

          <button
            onClick={handleApply}
            disabled={loading}
            className="flex items-center gap-2 bg-[#374F6E] text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#263b56] transition disabled:opacity-50"
          >
            {loading ? 'Applying...' : 'Apply Now'}
            <FiArrowUpRight />
          </button>
        </div>
      </div>

      {message && (
        <p className="mt-3 text-sm text-center text-blue-700">
          {message}
        </p>
      )}

    </div>
  )
}

export default JobCard
