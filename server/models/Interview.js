// Interview model
const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true
    },

    interviewDate: {
      type: Date,
      required: true
    },

    mode: {
      type: String,
      enum: ["Online", "Offline"],
      required: true
    },

    meetingLink: {
      type: String
    },

    remarks: {
      type: String
    },

    status: {
      type: String,
      enum: [
        "Scheduled",
        "Completed",
        "Cancelled"
      ],
      default: "Scheduled"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Interview",
  interviewSchema
);