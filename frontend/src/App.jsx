import React from 'react'
import { Route, Routes } from 'react-router-dom'

import Home from './Pages/Home'
import JobDetails from './Pages/JobDetails'
import Jobs from './Pages/Jobs'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import MyApplications from './Pages/MyApplications'
import RecruiterDashboard from './Pages/RecruiterDashboard'
import PostJob from './Pages/PostJob'
import JobApplications from './Pages/JobApplications'
import EditJob from './Pages/EditJob'

import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import ProtectedRoute from './Component/ProtectedRoute'

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>

        {/* Public Routes */}
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login />} />
        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/job-applications/:jobId" element={<JobApplications />} />
        <Route path="/edit-job/:jobId" element={<EditJob />} />

        {/* Protected Routes */}
        <Route
          path='/jobs'
          element={
            <ProtectedRoute>
              <Jobs />
            </ProtectedRoute>
          }
        />

        <Route
          path='/jobdetails/:id'
          element={
            <ProtectedRoute>
              <JobDetails />
            </ProtectedRoute>
          }
        />

      </Routes>

      <Footer />
    </div>
  )
}

export default App
