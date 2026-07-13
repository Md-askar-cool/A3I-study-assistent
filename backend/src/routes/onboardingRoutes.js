// backend/src/routes/onboardingRoutes.js
const express = require("express");
const router = express.Router();
const { completeOnboarding } = require("../controllers/onboardingController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, completeOnboarding);

module.exports = router;
