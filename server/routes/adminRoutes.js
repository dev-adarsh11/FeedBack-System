const express = require("express");
const { getDashboard, updateSettings } = require("../controllers/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/dashboard", authMiddleware, roleMiddleware("admin"), getDashboard);
router.patch("/settings", authMiddleware, roleMiddleware("admin"), updateSettings);

module.exports = router;
