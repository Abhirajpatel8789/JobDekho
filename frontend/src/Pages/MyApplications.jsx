
import React, { useEffect, useState } from 'react'
import API from '../Utils/axios'

const MyApplications = () => {

  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    const fetchApplications = async () => {
      try {
        const res = await API.get('/applications/my-applications')
        setApplications(res.data.applications)

      } catch (error) {
        setError(
          error.response?.data?.message || 'Failed to fetch applications'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()

  }, [])

  if (loading) {
    return <p className="text-center mt-10">Loading applications...</p>
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900">
          My Applications
        </h1>

        <p className="text-gray-500 mt-2">
          Track all your job applications in one place.
        </p>

        {applications.length === 0 ? (

          <div className="bg-white rounded-xl p-10 text-center mt-8">
            <h2 className="text-xl font-semibold text-gray-800">
              No Applications Yet
            </h2>

            <p className="text-gray-500 mt-2">
              You haven't applied for any jobs yet.
            </p>
          </div>

        ) : (

          <div className="grid gap-5 mt-8">

            {applications.map((item) => (

              <div
                key={item._id}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
              >

                <div className="flex justify-between items-start">

                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {item.job?.title}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      {item.job?.company}
                    </p>
                  </div>

                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                    {item.status}
                  </span>

                </div>

                <div className="flex flex-wrap gap-5 mt-5 text-sm text-gray-600">

                  <p>{item.job?.location}</p>

                  <p>{item.job?.salary}</p>

                  <p>{item.job?.jobType}</p>

                </div>

                <p className="text-xs text-gray-400 mt-5">
                  Applied on: {new Date(item.createdAt).toLocaleDateString()}
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}

export default MyApplications
