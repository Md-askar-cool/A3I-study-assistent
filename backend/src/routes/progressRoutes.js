// backend/src/routes/progressRoutes.js
const express = require("express");
const router = express.Router();
const { getProgress, updateProgress } = require("../controllers/progressController");
const auth = require("../middleware/authMiddleware");

router.get("/:userId", auth, getProgress);
router.post("/update", auth, updateProgress);

module.exports = router;
