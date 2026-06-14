// Activity log model
const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema(
  {
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recruiter"
    },

    message: {
      type: String,
      required: true
    },

    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "ActivityLog",
  activityLogSchema
);