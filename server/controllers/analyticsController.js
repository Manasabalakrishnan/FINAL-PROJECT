const Job = require("../models/Job");
const Application =
  require("../models/Application");

exports.getAnalytics =
  async (req, res) => {
    try {
      const totalJobs =
        await Job.countDocuments();

      const activeJobs =
        await Job.countDocuments({
          status: "Open"
        });

      const closedJobs =
        await Job.countDocuments({
          status: "Closed"
        });

      const totalApplicants =
        await Application.countDocuments();

      const shortlisted =
        await Application.countDocuments({
          status: "Shortlisted"
        });

      const rejected =
        await Application.countDocuments({
          status: "Rejected"
        });

      const hired =
        await Application.countDocuments({
          status: "Hired"
        });

      res.json({
        totalJobs,
        activeJobs,
        closedJobs,
        totalApplicants,
        shortlisted,
        rejected,
        hired
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };