// Application controller
const Application = require("../models/Application");
const ActivityLog = require("../models/ActivityLog");

// Create Application
exports.createApplication = async (req, res) => {
  try {
    const application =
      await Application.create(req.body);

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get All Applications
exports.getApplications = async (req, res) => {
  try {
    const applications =
      await Application.find()
        .populate("jobId")
        .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get Application By Id
exports.getApplicationById = async (
  req,
  res
) => {
  try {
    const application =
      await Application.findById(
        req.params.id
      ).populate("jobId");

    res.json(application);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Delete Application
exports.deleteApplication = async (
  req,
  res
) => {
  try {
    await Application.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Application deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
exports.updateApplicationStatus =
  async (req, res) => {
    try {
      const { status } = req.body;

      const application =
        await Application.findById(
          req.params.id
        );

      if (!application) {
        return res.status(404).json({
          message:
            "Application not found"
        });
      }

      application.status = status;

      await application.save();

      await ActivityLog.create({
        message: `${application.candidateName}
                  moved to ${status}`
      });

      res.json(application);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };