
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import API from '../Utils/axios'

import {
  FiMapPin,
  FiBriefcase,
  FiArrowLeft,
  FiArrowUpRight,
  FiCheckCircle
} from 'react-icons/fi'

const JobDetails = () => {

  const { id } = useParams()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [applying, setApplying] = useState(false)
  const [applyMessage, setApplyMessage] = useState('')
  const [applyError, setApplyError] = useState(false)

  // Fetch Job Details
  useEffect(() => {

    const fetchJob = async () => {
      try {
        const res = await API.get(`/jobs/${id}`)
        setJob(res.data.job)
      } catch (error) {
        setError(
          error.response?.data?.message ||
          'Failed to fetch job details'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchJob()

  }, [id])

  // Apply For Job
  const handleApply = async () => {

    try {
      setApplying(true)
      setApplyMessage('')
      setApplyError(false)

      const res = await API.post(
        `/applications/${job._id}`,
        { coverLetter: '' }
      )

      setApplyMessage(
        res.data.message || 'Applied successfully!'
      )

    } catch (error) {

      setApplyError(true)

      setApplyMessage(
        error.response?.data?.message ||
        'Failed to apply for this job'
      )

    } finally {
      setApplying(false)
    }
  }

  if (loading) {
    return (
      <p className="text-center mt-10">
        Loading job details...
      </p>
    )
  }

  if (error || !job) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Job Not Found
        </h1>

        <p className="text-gray-500 mt-2">
          {error || 'This job does not exist.'}
        </p>

        <Link
          to="/jobs"
          className="mt-5 bg-[#374F6E] text-white px-6 py-3 rounded-xl"
        >
          Back to Jobs
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f7f8fa] px-4 md:px-8 py-10">

      <div className="max-w-5xl mx-auto">

        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#374F6E] mb-7"
        >
          <FiArrowLeft />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">

            <div className="flex items-start gap-4">

              <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#eef1f5] flex items-center justify-center text-2xl font-bold text-[#374F6E]">
                {job.company?.charAt(0)}
              </div>

              <div>

                <p className="text-sm text-gray-500">
                  {job.company}
                </p>

                <h1 className="text-2xl md:text-3xl font-bold text-[#172033] mt-1">
                  {job.title}
                </h1>

                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">

                  <span className="flex items-center gap-1.5">
                    <FiMapPin />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <FiBriefcase />
                    {job.jobType}
                  </span>

                </div>

              </div>

            </div>

            <button
              onClick={handleApply}
              disabled={applying}
              className="bg-[#374F6E] text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#263b56] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {applying ? 'Applying...' : 'Apply Now'}
              {!applying && <FiArrowUpRight />}
            </button>

          </div>

          {/* Apply Message */}
          {applyMessage && (
            <p className={`mt-5 text-sm font-medium ${
              applyError ? 'text-red-600' : 'text-green-600'
            }`}>
              {applyMessage}
            </p>
          )}

          <div className="border-t border-gray-100 mt-7 pt-5">

            <p className="text-sm text-gray-500">
              Annual Salary
            </p>

            <h2 className="text-2xl font-bold text-[#374F6E] mt-1">
              {job.salary}
            </h2>

          </div>

        </div>

        {/* Job Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

          <div className="md:col-span-2 space-y-6">

            {/* Description */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">

              <h2 className="text-xl font-bold text-[#172033] mb-4">
                About This Job
              </h2>

              <p className="text-gray-600 leading-7">
                {job.description}
              </p>

            </div>

            {/* Requirements */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">

              <h2 className="text-xl font-bold text-[#172033] mb-5">
                Job Requirements
              </h2>

              <div className="space-y-4">

                {job.requirements?.length > 0 ? (

                  job.requirements.map((item, index) => (

                    <div key={index} className="flex gap-3">

                      <FiCheckCircle className="text-[#526375] mt-1 shrink-0" />

                      <p className="text-gray-600 text-sm leading-6">
                        {item}
                      </p>

                    </div>

                  ))

                ) : (

                  <p className="text-gray-500 text-sm">
                    No specific requirements provided.
                  </p>

                )}

              </div>

            </div>

          </div>

          {/* Job Overview */}
          <div className="space-y-6">

            <div className="bg-white border border-gray-200 rounded-2xl p-6">

              <h2 className="text-lg font-bold text-[#172033] mb-5">
                Job Overview
              </h2>

              <div className="space-y-5">

                <div>
                  <p className="text-xs text-gray-500">Company</p>
                  <p className="font-semibold text-gray-800 mt-1">
                    {job.company}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="font-semibold text-gray-800 mt-1">
                    {job.location}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Job Type</p>
                  <p className="font-semibold text-gray-800 mt-1">
                    {job.jobType}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Salary</p>
                  <p className="font-semibold text-gray-800 mt-1">
                    {job.salary}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Posted By</p>
                  <p className="font-semibold text-gray-800 mt-1">
                    {job.postedBy?.name || 'Recruiter'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Posted On</p>
                  <p className="font-semibold text-gray-800 mt-1">
                    {job.createdAt
                      ? new Date(job.createdAt).toLocaleDateString()
                      : 'Not available'}
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default JobDetails
