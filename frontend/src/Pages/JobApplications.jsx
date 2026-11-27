import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../Utils/axios";

const JobApplications = () => {
  const { jobId } = useParams();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await API.get(`/applications/${jobId}`);
        setApplications(res.data.applications);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to fetch applications",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [jobId]);

  const handleStatusUpdate = async (applicationId, status) => {
    try {
      setUpdatingId(applicationId);

      const res = await API.put(`/applications/${applicationId}/status`, {
        status,
      });

      setApplications((prev) =>
        prev.map((application) =>
          application._id === applicationId
            ? { ...application, status: res.data.application.status }
            : application,
        ),
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading applications...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900">Job Applications</h1>

        <p className="text-gray-500 mt-2">
          Total Applications: {applications.length}
        </p>

        {applications.length === 0 ? (
          <p className="text-center mt-10 text-gray-500">
            No applications received yet.
          </p>
        ) : (
          <div className="grid gap-5 mt-8">
            {applications.map((application) => (
              <div
                key={application._id}
                className="bg-white p-6 rounded-xl border border-gray-200"
              >
                <h2 className="text-xl font-bold">
                  {application.applicant?.name}
                </h2>

                <p className="text-gray-500 mt-1">
                  {application.applicant?.email}
                </p>

                <p className="mt-4">
                  <strong>Status:</strong> {application.status}
                </p>

                <p className="mt-3 text-gray-600">
                  <strong>Cover Letter:</strong>{" "}
                  {application.coverLetter || "No cover letter provided"}
                </p>

                <div className="flex items-center gap-3 mt-5 flex-wrap">
                  <select
                    defaultValue={application.status}
                    id={`status-${application._id}`}
                    className="border border-gray-300 rounded-lg px-3 py-2"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                  <button
                    onClick={() => {
                      const status = document.getElementById(
                        `status-${application._id}`,
                      ).value;

                      handleStatusUpdate(application._id, status);
                    }}
                    disabled={updatingId === application._id}
                    className="bg-[#374F6E] text-white px-4 py-2 rounded-lg hover:bg-[#263b56] disabled:opacity-50"
                  >
                    {updatingId === application._id
                      ? "Updating..."
                      : "Update Status"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobApplications;
