const express = require("express");
const {
  submitFeedback,
  getMyFeedback,
  getAllFeedback,
  getTeacherFeedback,
} = require("../controllers/feedbackController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware("student"), submitFeedback);
router.get("/my", authMiddleware, roleMiddleware("student"), getMyFeedback);
router.get("/", authMiddleware, roleMiddleware("admin"), getAllFeedback);
router.get("/teacher/:id", authMiddleware, getTeacherFeedback);

module.exports = router;
