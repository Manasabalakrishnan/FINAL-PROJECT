const Job = require("../models/Job");
const ActivityLog = require("../models/ActivityLog");

// Create Job
exports.createJob = async (req, res) => {
  try {
    const job = await Job.create(req.body);

    await ActivityLog.create({
      message: `Created Job: ${job.title}`
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Jobs
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Job
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Job
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Job
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    await job.deleteOne();

    await ActivityLog.create({
      message: `Deleted Job: ${job.title}`
    });

    res.json({
      message: "Job deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Change Status
exports.changeJobStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    job.status = status;

    await job.save();

    await ActivityLog.create({
      message: `${job.title} changed to ${status}`
    });

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};