// backend/src/controllers/friendController.js
const prisma = require("../config/db");

// POST /api/friends/add  { friendId }
exports.addFriend = async (req, res) => {
  try {
    const userId = req.user.id;
    const { friendId } = req.body;
    if (!friendId) return res.status(400).json({ error: "friendId is required" });
    if (Number(friendId) === userId) return res.status(400).json({ error: "You can't friend yourself" });

    const request = await prisma.friend.create({
      data: { userId, friendId: Number(friendId), status: "PENDING" }
    });
    res.status(201).json({ request });
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(400).json({ error: "Friend request already exists" });
    }
    console.error(err);
    res.status(500).json({ error: "Failed to send friend request" });
  }
};

// POST /api/friends/:id/accept
exports.acceptFriend = async (req, res) => {
  try {
    const request = await prisma.friend.update({
      where: { id: Number(req.params.id) },
      data: { status: "ACCEPTED" }
    });
    res.json({ request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to accept friend request" });
  }
};

// GET /api/friends  -- list friends + their progress
exports.listFriends = async (req, res) => {
  try {
    const userId = req.user.id;
    const relations = await prisma.friend.findMany({
      where: {
        status: "ACCEPTED",
        OR: [{ userId }, { friendId: userId }]
      },
      include: {
        user: { select: { id: true, name: true } },
        friend: { select: { id: true, name: true } }
      }
    });

    const friends = relations.map((r) => (r.userId === userId ? r.friend : r.user));

    const friendsWithProgress = await Promise.all(
      friends.map(async (f) => {
        const progress = await prisma.userProgress.findMany({ where: { userId: f.id } });
        const completed = progress.filter((p) => p.status === "COMPLETED").length;
        return { ...f, xp: completed * 10, completedCount: completed };
      })
    );

    res.json({ friends: friendsWithProgress });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch friends" });
  }
};
