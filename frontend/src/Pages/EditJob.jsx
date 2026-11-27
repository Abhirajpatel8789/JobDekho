
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../Utils/axios'

const EditJob = () => {

  const { jobId } = useParams()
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

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Fetch existing job details
  useEffect(() => {

    const fetchJob = async () => {
      try {
        const res = await API.get(`/jobs/${jobId}`)

        const job = res.data.job

        setFormData({
          title: job.title || '',
          company: job.company || '',
          location: job.location || '',
          salary: job.salary || '',
          description: job.description || '',
          requirements: job.requirements?.join('\n') || '',
          jobType: job.jobType || 'Full Time'
        })

      } catch (error) {
        setError(
          error.response?.data?.message || 'Failed to fetch job details'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchJob()

  }, [jobId])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  // Update job
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)
      setError('')

      const payload = {
        ...formData,
        requirements: formData.requirements
          .split('\n')
          .filter((item) => item.trim() !== '')
      }

      await API.put(`/jobs/${jobId}`, payload)

      alert('Job updated successfully!')
      navigate('/recruiter-dashboard')

    } catch (error) {
      setError(
        error.response?.data?.message || 'Failed to update job'
      )
    } finally {
      setSaving(false)
    }
  }

  // Loading state
  if (loading) {
    return (
      <p className="text-center mt-10">
        Loading job details...
      </p>
    )
  }

  // Main UI
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border">

        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Edit Job
        </h1>

        {error && (
          <p className="text-red-500 mb-4">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Job Title"
            required
            className="w-full border rounded-lg px-4 py-3"
          />

          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company Name"
            required
            className="w-full border rounded-lg px-4 py-3"
          />

          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Location"
            required
            className="w-full border rounded-lg px-4 py-3"
          />

          <input
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="Salary"
            required
            className="w-full border rounded-lg px-4 py-3"
          />

          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
          >
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Internship">Internship</option>
          </select>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Job Description"
            rows="5"
            required
            className="w-full border rounded-lg px-4 py-3"
          />

          <textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleChange}
            placeholder="Requirements (one per line)"
            rows="5"
            className="w-full border rounded-lg px-4 py-3"
          />

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-[#374F6E] text-white py-3 rounded-lg hover:bg-[#263b56] disabled:opacity-50"
          >
            {saving ? 'Updating...' : 'Update Job'}
          </button>

        </form>
      </div>
    </div>
  )
}

export default EditJob
