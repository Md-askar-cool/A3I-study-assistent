// backend/src/routes/bookRoutes.js
const express = require("express");
const router = express.Router();
const { listBooks, getBook, createBook } = require("../controllers/bookController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, listBooks);
router.get("/:id", auth, getBook);
router.post("/", auth, createBook); // admin-only in a real app — add a role check

module.exports = router;
