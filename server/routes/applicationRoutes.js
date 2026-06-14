// Application routes
const express = require("express");

const router = express.Router();

const {
  createApplication,
  getApplications,
  getApplicationById,
  deleteApplication,
  updateApplicationStatus,
  searchApplicants,
  filterApplicants,
  addNote,
  deleteNote
} = require(
  "../controllers/applicationController"
);

const protect = require(
  "../middleware/authMiddleware"
);

router.post(
  "/",
  protect,
  createApplication
);

router.get(
  "/",
  protect,
  getApplications
);

router.get(
  "/:id",
  protect,
  getApplicationById
);

router.delete(
  "/:id",
  protect,
  deleteApplication
);

router.put(
  "/status/:id",
  protect,
  updateApplicationStatus
);

router.get(
  "/search/applicant",
  protect,
  searchApplicants
);

router.get(
  "/filter/:status",
  protect,
  filterApplicants
);

router.post(
  "/note/:id",
  protect,
  addNote
);

router.delete(
  "/note/:id/:noteId",
  protect,
  deleteNote
);

module.exports = router;