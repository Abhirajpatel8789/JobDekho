
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../Utils/axios'

const PostJob = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: '',
    requirements: '',
    jobType: 'Full Time'
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      const payload = {
        ...formData,
        requirements: formData.requirements
          .split('\n')
          .map(item => item.trim())
          .filter(Boolean)
      }

      await API.post('/jobs', payload)

      navigate('/recruiter-dashboard')

    } catch (error) {
      setError(
        error.response?.data?.message || 'Failed to post job'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-200">

        <h1 className="text-3xl font-bold text-gray-900">
          Post a New Job
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Fill in the details to publish your job opening.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2">Job Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g. Frontend Developer"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#374F6E]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Company Name</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
              placeholder="e.g. Google"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#374F6E]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="e.g. Bangalore"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#374F6E]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Salary</label>
            <input
              type="text"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              required
              placeholder="e.g. 8-12 LPA"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#374F6E]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Job Type</label>
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#374F6E]"
            >
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Job Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Describe the job role..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#374F6E]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Requirements (one per line)
            </label>
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              required
              rows="5"
              placeholder={'React.js\nJavaScript\nTailwind CSS'}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#374F6E]"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#374F6E] text-white py-3 rounded-xl font-medium hover:bg-[#263b56] transition disabled:opacity-50"
          >
            {loading ? 'Publishing...' : 'Publish Job'}
          </button>

        </form>

      </div>

    </div>
  )
}

export default PostJob
