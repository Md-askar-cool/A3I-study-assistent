// backend/src/routes/translateRoutes.js
const express = require("express");
const router = express.Router();
const { translateBook } = require("../controllers/translateController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, translateBook);

module.exports = router;
