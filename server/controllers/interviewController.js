// Interview controller
const Interview =
  require("../models/Interview");

const ActivityLog =
  require("../models/ActivityLog");

// Schedule Interview
exports.scheduleInterview =
  async (req, res) => {
    try {
      const interview =
        await Interview.create(
          req.body
        );

      await ActivityLog.create({
        message:
          "Interview Scheduled"
      });

      res.status(201).json(
        interview
      );
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

// Get Interviews
exports.getInterviews =
  async (req, res) => {
    try {
      const interviews =
        await Interview.find()
          .populate(
            "applicationId"
          );

      res.json(interviews);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

// Update Interview
exports.updateInterview =
  async (req, res) => {
    try {
      const interview =
        await Interview.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true }
        );

      res.json(interview);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

// Cancel Interview
exports.cancelInterview =
  async (req, res) => {
    try {
      await Interview.findByIdAndDelete(
        req.params.id
      );

      await ActivityLog.create({
        message:
          "Interview Cancelled"
      });

      res.json({
        message:
          "Interview cancelled"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };