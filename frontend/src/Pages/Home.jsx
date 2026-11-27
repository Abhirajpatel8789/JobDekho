
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../Utils/axios'

import {
  FiSearch,
  FiMapPin,
  FiArrowUpRight,
  FiBriefcase,
  FiCode,
  FiTrendingUp,
  FiPenTool,
  FiDatabase,
  FiBarChart2,
  FiDollarSign,
  FiUsers,
  FiCheckCircle,
  FiArrowRight
} from 'react-icons/fi'

const categoryIcons = [
  FiCode,
  FiPenTool,
  FiDatabase,
  FiTrendingUp,
  FiBarChart2,
  FiBriefcase
]

const Home = () => {

  const navigate = useNavigate()

  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')

  const [jobs, setJobs] = useState([])
  const [allJobs, setAllJobs] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch Jobs
  useEffect(() => {

    const fetchJobs = async () => {
      try {
        const res = await API.get('/jobs')

        const jobData = res.data.jobs || []

        setAllJobs(jobData)
        setJobs(jobData.slice(0, 4))

      } catch (error) {
        console.log('Error fetching jobs:', error)
        setError('Unable to load jobs. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()

  }, [])

  // Dynamic Categories
  const categories = allJobs.reduce((acc, job) => {

    const category = job.category

    if (category) {
      const existing = acc.find(
        item => item.name === category
      )

      if (existing) {
        existing.count++
      } else {
        acc.push({
          name: category,
          count: 1
        })
      }
    }

    return acc

  }, [])

  // Dynamic Companies Count
  const companiesCount = new Set(
    allJobs.map(job => job.company?.trim().toLowerCase()).filter(Boolean)
  ).size

  // Search Jobs
  const handleSearch = (e) => {
    e.preventDefault()

    const params = new URLSearchParams()

    if (keyword.trim()) {
      params.set('keyword', keyword.trim())
    }

    if (location.trim()) {
      params.set('location', location.trim())
    }

    navigate(`/jobs?${params.toString()}`)
  }

  return (

    <main className="bg-[#FCFCFC] text-[#050505]">

      {/* HERO SECTION */}

      <section className="max-w-350 mx-auto px-6 lg:px-12 pt-20 pb-24">

        <div className="max-w-4xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#374F6E]/10 text-[#374F6E] text-xs sm:text-sm font-medium mb-7">

            <span className="w-2 h-2 rounded-full bg-[#374F6E]"></span>

            Find Your Next Opportunity

            <FiArrowUpRight />

          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight leading-tight">

            Discover Your

            <span className="block text-[#526375]">
              Dream Career
            </span>

          </h1>

          <p className="max-w-2xl mx-auto mt-6 text-[#677489] text-base sm:text-lg leading-relaxed">

            Explore opportunities and find the perfect
            role that matches your skills, passion and career goals.

          </p>

          {/* SEARCH FORM */}

          <form
            onSubmit={handleSearch}
            className="mt-10 max-w-4xl mx-auto bg-white border border-[#A1A5AE]/30 rounded-2xl p-3 shadow-[0_10px_40px_rgba(55,79,110,0.07)] flex flex-col md:flex-row gap-3"
          >

            <div className="flex items-center gap-3 px-4 py-3 flex-1">

              <FiSearch className="text-[#677489] text-xl shrink-0" />

              <input
                type="text"
                placeholder="Job title or keyword"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full outline-none text-sm text-[#050505] placeholder:text-[#A1A5AE]"
              />

            </div>

            <div className="hidden md:block w-px bg-[#A1A5AE]/30 my-2"></div>

            <div className="flex items-center gap-3 px-4 py-3 flex-1">

              <FiMapPin className="text-[#677489] text-xl shrink-0" />

              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full outline-none text-sm text-[#050505] placeholder:text-[#A1A5AE]"
              />

            </div>

            <button
              type="submit"
              className="bg-[#374F6E] text-white px-8 py-4 rounded-xl text-sm font-medium hover:bg-[#050505] transition duration-300 flex items-center justify-center gap-2"
            >

              Search Jobs

              <FiSearch />

            </button>

          </form>

        </div>

        {/* HERO STATS */}

        <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-20 pt-10 border-t border-[#A1A5AE]/20">

          {[
            {
              value: loading ? '...' : allJobs.length,
              label: 'Active Jobs'
            },
            {
              value: loading ? '...' : companiesCount,
              label: 'Companies'
            }
          ].map((item, index) => (

            <div key={index} className="text-center">

              <h3 className="text-3xl font-semibold tracking-tight">
                {item.value}
              </h3>

              <p className="text-sm text-[#677489] mt-2">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* CATEGORIES SECTION */}

      <section className="bg-[#F5F6F7] py-20">

        <div className="max-w-350 mx-auto px-6 lg:px-12">

          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-10">

            <div>

              <p className="text-sm font-medium text-[#526375] mb-3">
                EXPLORE OPPORTUNITIES
              </p>

              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Browse by Category
              </h2>

              <p className="text-[#677489] mt-3">
                Find opportunities across different industries.
              </p>

            </div>

            <Link
              to="/jobs"
              className="text-sm font-semibold text-[#374F6E] flex items-center gap-2 hover:gap-3 transition-all"
            >

              View All Jobs

              <FiArrowRight />

            </Link>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {loading ? (

              <p>Loading categories...</p>

            ) : categories.length === 0 ? (

              <p className="text-[#677489]">
                No categories available yet.
              </p>

            ) : (

              categories.map((category, index) => {

                const Icon = categoryIcons[index % categoryIcons.length]

                return (

                  <Link
                    to={`/jobs?category=${encodeURIComponent(category.name)}`}
                    key={category.name}
                    className="bg-white border border-[#A1A5AE]/20 p-6 rounded-2xl flex items-center justify-between hover:border-[#374F6E]/50 hover:shadow-lg transition duration-300 group"
                  >

                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-xl bg-[#374F6E]/10 flex items-center justify-center group-hover:bg-[#374F6E] transition">

                        <Icon className="text-xl text-[#374F6E] group-hover:text-white transition" />

                      </div>

                      <div>

                        <h3 className="font-semibold text-[#050505]">
                          {category.name}
                        </h3>

                        <p className="text-sm text-[#677489] mt-1">
                          {category.count} Jobs
                        </p>

                      </div>

                    </div>

                    <FiArrowUpRight className="text-[#677489] text-xl group-hover:text-[#374F6E] transition" />

                  </Link>

                )

              })

            )}

          </div>

        </div>

      </section>


      {/* FEATURED JOBS */}

      <section className="max-w-350 mx-auto px-6 lg:px-12 py-24">

        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-10">

          <div>

            <p className="text-sm font-medium text-[#526375] mb-3">
              LATEST OPPORTUNITIES
            </p>

            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Featured Opportunities
            </h2>

            <p className="text-[#677489] mt-3">
              Discover the latest job opportunities.
            </p>

          </div>

          <Link
            to="/jobs"
            className="text-sm font-semibold text-[#374F6E] flex items-center gap-2 hover:gap-3 transition-all"
          >

            Explore All Jobs

            <FiArrowRight />

          </Link>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {loading ? (

            <p className="text-[#677489]">
              Loading jobs...
            </p>

          ) : error ? (

            <p className="text-red-500">
              {error}
            </p>

          ) : jobs.length === 0 ? (

            <p className="text-[#677489]">
              No jobs available yet.
            </p>

          ) : (

            jobs.map((job) => (

              <div
                key={job._id}
                className="bg-white border border-[#A1A5AE]/25 p-6 sm:p-7 rounded-2xl hover:shadow-[0_12px_35px_rgba(55,79,110,0.08)] hover:border-[#374F6E]/40 transition duration-300"
              >

                <div className="flex justify-between items-start gap-3">

                  <div className="flex items-center gap-4">

                    <div className="w-14 h-14 rounded-xl bg-[#374F6E]/10 text-[#374F6E] flex items-center justify-center text-2xl font-bold">
                      {job.company?.charAt(0)?.toUpperCase() || 'C'}
                    </div>

                    <div>

                      <h3 className="font-semibold text-lg">
                        {job.title}
                      </h3>

                      <p className="text-sm text-[#677489] mt-1">
                        {job.company}
                      </p>

                    </div>

                  </div>

                  <span className="text-xs bg-[#F5F6F7] text-[#526375] px-3 py-2 rounded-full">
                    {job.jobType}
                  </span>

                </div>

                <div className="flex flex-wrap items-center gap-4 mt-7 text-sm text-[#677489]">

                  <span className="flex items-center gap-2">
                    <FiMapPin />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-2">
                    <FiBriefcase />
                    {job.jobType}
                  </span>

                </div>

                <div className="flex justify-between items-center mt-7 pt-5 border-t border-[#A1A5AE]/20">

                  <div className="flex items-center gap-2 text-sm font-semibold">

                    <FiDollarSign className="text-[#374F6E]" />

                    {job.salary || 'Not specified'}

                  </div>

                  <Link
                    to={`/jobdetails/${job._id}`}
                    className="flex items-center gap-2 text-sm font-semibold text-[#374F6E] hover:text-black transition"
                  >

                    View Details

                    <FiArrowUpRight />

                  </Link>

                </div>

              </div>

            ))

          )}

        </div>

      </section>


      {/* WHY CHOOSE US */}

      <section className="bg-[#F5F6F7] py-20">

        <div className="max-w-350 mx-auto px-6 lg:px-12">

          <div className="text-center max-w-2xl mx-auto mb-14">

            <p className="text-sm font-medium text-[#526375] mb-3">
              WHY JOBDEKHO
            </p>

            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Your Career Journey Starts Here
            </h2>

            <p className="text-[#677489] mt-4 leading-relaxed">
              We make finding your next opportunity simple,
              transparent and accessible.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {[
              {
                icon: FiSearch,
                title: 'Easy Job Search',
                desc: 'Find relevant opportunities with powerful search and filtering options.'
              },
              {
                icon: FiUsers,
                title: 'Top Companies',
                desc: 'Explore opportunities from companies across different industries.'
              },
              {
                icon: FiCheckCircle,
                title: 'Track Applications',
                desc: 'Keep track of your applications and stay updated on your progress.'
              }
            ].map((item, index) => {

              const Icon = item.icon

              return (

                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl border border-[#A1A5AE]/20"
                >

                  <div className="w-12 h-12 bg-[#374F6E]/10 rounded-xl flex items-center justify-center mb-6">

                    <Icon className="text-2xl text-[#374F6E]" />

                  </div>

                  <h3 className="text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-[#677489] text-sm leading-relaxed mt-3">
                    {item.desc}
                  </p>

                </div>

              )

            })}

          </div>

        </div>

      </section>


      {/* CTA SECTION */}

      <section className="max-w-350 mx-auto px-6 lg:px-12 py-20">

        <div className="bg-[#374F6E] rounded-3xl px-7 py-14 sm:p-16 text-center text-white">

          <p className="text-sm text-white/70 font-medium mb-4">
            YOUR NEXT CHAPTER BEGINS HERE
          </p>

          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl mx-auto">
            Ready to Find Your Dream Job?
          </h2>

          <p className="text-white/70 mt-5 max-w-xl mx-auto leading-relaxed">
            Create your account and start exploring opportunities
            that match your career goals.
          </p>

          <Link
            to="/signup"
            className="inline-flex items-center gap-2 mt-8 bg-white text-[#374F6E] px-7 py-4 rounded-full text-sm font-semibold hover:bg-[#050505] hover:text-white transition duration-300"
          >

            Get Started

            <FiArrowUpRight />

          </Link>

        </div>

      </section>

    </main>
  )
}

export default Home
