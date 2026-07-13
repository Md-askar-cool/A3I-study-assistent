// backend/src/routes/courseRoutes.js
const express = require("express");
const router = express.Router();
const { getCourseByLevel, generateLesson } = require("../controllers/courseController");
const auth = require("../middleware/authMiddleware");

router.get("/:level", auth, getCourseByLevel);
router.post("/generate", auth, generateLesson);

module.exports = router;
