// backend/src/routes/friendRoutes.js
const express = require("express");
const router = express.Router();
const { addFriend, acceptFriend, listFriends } = require("../controllers/friendController");
const auth = require("../middleware/authMiddleware");

router.post("/add", auth, addFriend);
router.post("/:id/accept", auth, acceptFriend);
router.get("/", auth, listFriends);

module.exports = router;
