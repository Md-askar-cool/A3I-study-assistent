// backend/src/routes/groupRoutes.js
const express = require("express");
const router = express.Router();
const { createGroup, joinGroup, listMyGroups, getGroupMessages } = require("../controllers/groupController");
const auth = require("../middleware/authMiddleware");

router.post("/create", auth, createGroup);
router.post("/:id/join", auth, joinGroup);
router.get("/", auth, listMyGroups);
router.get("/:id/messages", auth, getGroupMessages);

module.exports = router;
