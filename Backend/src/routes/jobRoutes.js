const express = require('express')
const router = express.Router()

const { createJob, getAllJobs, getJobById, updateJob, deleteJob, getMyJobs } = require('../controllers/jobController')
const authMiddleware = require('../middlewares/authMiddleware')
const authorizeRoles = require('../middlewares/roleMiddleware')

router.post(
    '/',
    authMiddleware,
    authorizeRoles('Recruiter'),
    createJob
)

router.get(
    '/',
    // authMiddleware,
    getAllJobs
)


router.put(
    '/:id',
    authMiddleware,
    authorizeRoles('Recruiter'),
    updateJob
)

router.delete(
    '/:id',
    authMiddleware,
    authorizeRoles('Recruiter'),
    deleteJob
)

router.get(
    '/my-jobs',
    authMiddleware,
    authorizeRoles('Recruiter'),
    getMyJobs
)

router.get('/:id', getJobById)
module.exports = router