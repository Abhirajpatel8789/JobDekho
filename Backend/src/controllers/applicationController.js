const Application = require('../models/Application')
const Job = require('../models/job')

const applyJob = async (req, res) => {
    try {
        const { jobId } = req.params
        const { coverLetter } = req.body

        // Check job exists
        const job = await Job.findById(jobId)

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            })
        }

        // Check duplicate application
        const alreadyApplied = await Application.findOne({
            job: jobId,
            applicant: req.user.id
        })

        if (alreadyApplied) {
            return res.status(400).json({
                success: false,
                message: 'You have already applied for this job'
            })
        }

        // Create application
        const application = await Application.create({
            job: jobId,
            applicant: req.user.id,
            coverLetter
        })

        res.status(201).json({
            success: true,
            message: 'Job application submitted successfully',
            application
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getJobApplications = async (req, res) => {
    try {
        const { jobId } = req.params

        // Check job exists
        const job = await Job.findById(jobId)

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            })
        }

        // Check job ownership
        if (job.postedBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'You cannot view these applications'
            })
        }

        // Get applications
        const applications = await Application.find({
            job: jobId
        })
        .populate('applicant', 'name email')
        .populate('job', 'title company')
        .sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            totalApplications: applications.length,
            applications
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const updateApplicationStatus = async (req, res) => {
    try {
        const { applicationId } = req.params
        const { status } = req.body

        const allowedStatus = ['Pending', 'Accepted', 'Rejected']

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid application status'
            })
        }

        const application = await Application.findById(applicationId)
            .populate('job')

        if (!application) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            })
        }

        if (application.job.postedBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'You cannot update this application'
            })
        }

        application.status = status
        await application.save()

        res.status(200).json({
            success: true,
            message: 'Application status updated successfully',
            application
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            applicant: req.user.id
        })
        .populate('job', 'title company location salary jobType')
        .sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            totalApplications: applications.length,
            applications
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const getDashboardStats = async (req, res) => {
    try {
        // Recruiter ke total jobs
        const totalJobs = await Job.countDocuments({
            postedBy: req.user.id
        })

        // Recruiter ke saare jobs ki IDs
        const myJobs = await Job.find({
            postedBy: req.user.id
        }).select('_id')

        const jobIds = myJobs.map(job => job._id)

        // Total applications
        const totalApplications = await Application.countDocuments({
            job: { $in: jobIds }
        })

        // Pending applications
        const pendingApplications = await Application.countDocuments({
            job: { $in: jobIds },
            status: 'Pending'
        })

        // Accepted applications
        const acceptedApplications = await Application.countDocuments({
            job: { $in: jobIds },
            status: 'Accepted'
        })

        res.status(200).json({
            success: true,
            stats: {
                totalJobs,
                totalApplications,
                pendingApplications,
                acceptedApplications
            }
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


module.exports = { applyJob, getJobApplications,updateApplicationStatus, getMyApplications,getDashboardStats }