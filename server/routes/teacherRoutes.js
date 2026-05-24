const express = require("express");
const { getTeachers } = require("../controllers/teacherController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getTeachers);

module.exports = router;
