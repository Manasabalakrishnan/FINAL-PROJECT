// Interview routes
const express = require("express");

const router = express.Router();

const {
  scheduleInterview,
  getInterviews,
  updateInterview,
  cancelInterview
} = require(
  "../controllers/interviewController"
);

const protect = require(
  "../middleware/authMiddleware"
);

router.post(
  "/",
  protect,
  scheduleInterview
);

router.get(
  "/",
  protect,
  getInterviews
);

router.put(
  "/:id",
  protect,
  updateInterview
);

router.delete(
  "/:id",
  protect,
  cancelInterview
);

module.exports = router;