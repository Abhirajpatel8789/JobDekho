const Job = require('../models/job')

const createJob = async (req, res) => {
    try {
        const {
            title,
            company,
            location,
            salary,
            description,
            requirements,
            jobType
        } = req.body

        const job = await Job.create({
            title,
            company,
            location,
            salary,
            description,
            requirements,
            jobType,
            postedBy: req.user.id
        })

        res.status(201).json({
            success: true,
            message: 'Job created successfully',
            job
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find()
            .populate('postedBy', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            totalJobs: jobs.length,
            jobs
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate('postedBy', 'name email')

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            })
        }

        res.status(200).json({
            success: true,
            job
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            })
        }

        if (job.postedBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'You cannot update this job'
            })
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )

        res.status(200).json({
            success: true,
            message: 'Job updated successfully',
            job: updatedJob
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            })
        }

        if (job.postedBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'You cannot delete this job'
            })
        }

        await Job.findByIdAndDelete(req.params.id)

        res.status(200).json({
            success: true,
            message: 'Job deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const getMyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({
            postedBy: req.user.id
        }).sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            totalJobs: jobs.length,
            jobs
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


module.exports = { createJob, getAllJobs, getJobById, updateJob, deleteJob, getMyJobs }