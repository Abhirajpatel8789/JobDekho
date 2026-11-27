const express = require('express')
const router = express.Router()

const { applyJob, getJobApplications,updateApplicationStatus, getMyApplications, getDashboardStats} = require('../controllers/applicationController')
const authMiddleware = require('../middlewares/authMiddleware')
const authorizeRoles = require('../middlewares/roleMiddleware')

router.post(
    '/:jobId',
    authMiddleware,
    authorizeRoles('Job Seeker'),
    applyJob
)

router.get(
    '/my-applications',
    authMiddleware,
    authorizeRoles('Job Seeker'),
    getMyApplications
)

router.get(
    '/recruiter-stats',
    authMiddleware,
    authorizeRoles('Recruiter'),
    getDashboardStats
)

router.get(
    '/:jobId',
    authMiddleware,
    authorizeRoles('Recruiter'),
    getJobApplications
)


router.put(
    '/:applicationId/status',
    authMiddleware,
    authorizeRoles('Recruiter'),
    updateApplicationStatus
)




module.exports = router