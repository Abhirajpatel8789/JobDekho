
import React, { useState, useEffect } from 'react'
import API from '../Utils/axios'
import JobCard from '../Component/JobCard'

import {
  FiSearch,
  FiMapPin,
  FiSliders,
  FiBriefcase
} from 'react-icons/fi'

const Jobs = () => {

  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [jobType, setJobType] = useState('All')

  // Fetch Jobs from Backend
  useEffect(() => {

    const fetchJobs = async () => {
      try {

        const res = await API.get('/jobs')

        setJobs(res.data.jobs)

      } catch (error) {

        console.log(error)
        setError('Failed to fetch jobs')

      } finally {

        setLoading(false)

      }
    }

    fetchJobs()

  }, [])

  // Filter Jobs
  const filteredJobs = jobs.filter((job) => {

    const matchSearch =
      job.title?.toLowerCase().includes(search.toLowerCase()) ||
      job.company?.toLowerCase().includes(search.toLowerCase())

    const matchLocation =
      job.location?.toLowerCase().includes(location.toLowerCase())

    const matchType =
        jobType === 'All' || job.jobType === jobType

    return matchSearch && matchLocation && matchType

  })

  // Clear Filters
  const clearFilters = () => {
    setSearch('')
    setLocation('')
    setJobType('All')
  }

  return (

    <div className="min-h-screen bg-[#f7f8fa] px-4 md:px-8 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">

          <p className="text-sm text-[#526375] font-medium mb-2">
            FIND YOUR NEXT OPPORTUNITY
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#172033]">
            Explore Jobs
          </h1>

          <p className="text-gray-500 mt-2">
            Discover opportunities that match your skills and career goals.
          </p>

        </div>

        {/* Search Bar */}
        <div className="bg-white border border-gray-200 rounded-2xl p-3 flex flex-col md:flex-row gap-3 mb-8">

          <div className="flex items-center gap-3 flex-1 px-3">

            <FiSearch className="text-gray-400" size={20} />

            <input
              type="text"
              placeholder="Job title or company"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none py-2 text-sm"
            />

          </div>

          <div className="hidden md:block w-px bg-gray-200"></div>

          <div className="flex items-center gap-3 flex-1 px-3">

            <FiMapPin className="text-gray-400" size={20} />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full outline-none py-2 text-sm"
            />

          </div>

          <button
            onClick={() => {}}
            className="bg-[#374F6E] text-white px-7 py-3 rounded-xl hover:bg-[#263b56] transition"
          >
            Search Jobs
          </button>

        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-7">

          {/* Sidebar */}
          <aside className="bg-white border border-gray-200 rounded-2xl p-5 h-fit">

            <div className="flex items-center justify-between mb-6">

              <h2 className="font-bold text-lg text-[#172033]">
                Filters
              </h2>

              <FiSliders className="text-gray-500" />

            </div>

            {/* Job Type Filter */}
            <div className="mb-6">

              <h3 className="font-semibold text-sm mb-3">
                Job Type
              </h3>

              {['All', 'Full Time','Part Time', 'Internship'].map((type) => (

                <label
                  key={type}
                  className="flex items-center gap-2 mb-3 text-sm text-gray-600 cursor-pointer"
                >

                  <input
                    type="radio"
                    name="jobType"
                    value={type}
                    checked={jobType === type}
                    onChange={(e) => setJobType(e.target.value)}
                    className="accent-[#374F6E]"
                  />

                  {type}

                </label>

              ))}

            </div>

            {/* Clear Filters */}
            <div className="border-t border-gray-100 pt-5">

              <button
                onClick={clearFilters}
                className="text-sm font-semibold text-[#374F6E] hover:underline"
              >
                Clear All Filters
              </button>

            </div>

          </aside>

          {/* Job Listings */}
          <div className="lg:col-span-3">

            {/* Listing Heading */}
            <div className="flex items-center justify-between mb-5">

              <div>

                <h2 className="text-xl font-bold text-[#172033]">
                  Recommended Jobs
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {loading ? 'Loading...' : `${filteredJobs.length} jobs found`}
                </p>

              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">

                <FiBriefcase />
                Latest Jobs

              </div>

            </div>

            {/* Job Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {loading ? (

                <p>Loading jobs...</p>

              ) : error ? (

                <p className="text-red-500">{error}</p>

              ) : filteredJobs.length > 0 ? (

                filteredJobs.map((job) => (

                  <JobCard
                    key={job._id}
                    info={job}
                  />

                ))

              ) : (

                <div className="col-span-full bg-white rounded-2xl border border-gray-200 p-10 text-center">

                  <h3 className="font-bold text-lg text-gray-800">
                    No Jobs Found
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    Try changing your search or filters.
                  </p>

                </div>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default Jobs
