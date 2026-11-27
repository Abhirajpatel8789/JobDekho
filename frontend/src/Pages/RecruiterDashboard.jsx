
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../Utils/axios";

const RecruiterDashboard = () => {

  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    pendingApplications: 0,
    acceptedApplications: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchDashboardData = async () => {
      try {

        // Fetch Recruiter's Jobs
        const jobsRes = await API.get("/jobs/my-jobs");
        setJobs(jobsRes.data.jobs);

        // Fetch Dashboard Statistics
        const statsRes = await API.get(
          "/applications/recruiter-stats"
        );

        setStats(statsRes.data.stats);

      } catch (error) {

        setError(
          error.response?.data?.message ||
          "Failed to fetch dashboard data"
        );

      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();

  }, []);

  // Delete Job
  const handleDeleteJob = async (jobId) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {

      await API.delete(`/jobs/${jobId}`);

      setJobs((prev) =>
        prev.filter((job) => job._id !== jobId)
      );

      // Update total jobs after deletion
      setStats((prev) => ({
        ...prev,
        totalJobs: Math.max(0, prev.totalJobs - 1)
      }));

      alert("Job deleted successfully!");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to delete job"
      );

    }
  };

  if (loading) {
    return (
      <p className="text-center mt-10">
        Loading dashboard...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-10 text-red-500">
        {error}
      </p>
    );
  }

  return (

    <div className="min-h-screen bg-gray-50 px-6 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center flex-wrap gap-4">

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Recruiter Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your job postings and applications.
            </p>
          </div>

          <Link
            to="/post-job"
            className="bg-[#374F6E] text-white px-5 py-3 rounded-xl hover:bg-[#263b56] transition"
          >
            + Post New Job
          </Link>

        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

          {/* Total Jobs */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200">

            <p className="text-gray-500 text-sm">
              Total Jobs Posted
            </p>

            <h2 className="text-3xl font-bold text-[#374F6E] mt-2">
              {stats.totalJobs}
            </h2>

          </div>

          {/* Total Applications */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200">

            <p className="text-gray-500 text-sm">
              Total Applications
            </p>

            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {stats.totalApplications}
            </h2>

          </div>

          {/* Pending Applications */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200">

            <p className="text-gray-500 text-sm">
              Pending Applications
            </p>

            <h2 className="text-3xl font-bold text-yellow-500 mt-2">
              {stats.pendingApplications}
            </h2>

          </div>

          {/* Accepted Applications */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200">

            <p className="text-gray-500 text-sm">
              Accepted Applications
            </p>

            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {stats.acceptedApplications}
            </h2>

          </div>

        </div>

        {/* My Jobs */}
        <div className="mt-10">

          <h2 className="text-2xl font-bold text-gray-900 mb-5">
            My Posted Jobs
          </h2>

          {jobs.length === 0 ? (

            <div className="bg-white p-10 rounded-2xl text-center border border-gray-200">

              <h3 className="text-lg font-semibold">
                No Jobs Posted Yet
              </h3>

              <p className="text-gray-500 mt-2">
                Start by posting your first job.
              </p>

            </div>

          ) : (

            <div className="grid gap-5">

              {jobs.map((job) => (

                <div
                  key={job._id}
                  className="bg-white p-6 rounded-2xl border border-gray-200 flex justify-between items-center flex-wrap gap-4"
                >

                  <div>

                    <h3 className="text-xl font-bold text-gray-900">
                      {job.title}
                    </h3>

                    <p className="text-gray-500 mt-1">
                      {job.company} • {job.location}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                      {job.jobType} • {job.salary}
                    </p>

                  </div>

                  <Link
                    to={`/jobdetails/${job._id}`}
                    className="text-[#374F6E] font-semibold hover:underline"
                  >
                    View Job
                  </Link>

                  <Link
                    to={`/job-applications/${job._id}`}
                    className="bg-[#374F6E] text-white px-4 py-2 rounded-lg hover:bg-[#263b56] transition"
                  >
                    View Applications
                  </Link>

                  <Link
                    to={`/edit-job/${job._id}`}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
                  >
                    Edit Job
                  </Link>

                  <button
                    onClick={() => handleDeleteJob(job._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    Delete Job
                  </button>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </div>

  );
};

export default RecruiterDashboard;
