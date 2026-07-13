// backend/src/controllers/groupController.js
const prisma = require("../config/db");

// POST /api/groups/create  { name, subject }
exports.createGroup = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, subject } = req.body;
    if (!name || !subject) return res.status(400).json({ error: "name and subject are required" });

    const group = await prisma.studyGroup.create({
      data: {
        name,
        subject,
        createdBy: userId,
        members: { create: { userId } }
      },
      include: { members: true }
    });

    res.status(201).json({ group });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create group" });
  }
};

// POST /api/groups/:id/join
exports.joinGroup = async (req, res) => {
  try {
    const userId = req.user.id;
    const groupId = Number(req.params.id);

    const member = await prisma.groupMember.create({ data: { groupId, userId } });
    res.status(201).json({ member });
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(400).json({ error: "Already a member of this group" });
    }
    console.error(err);
    res.status(500).json({ error: "Failed to join group" });
  }
};

// GET /api/groups  -- list groups the user belongs to
exports.listMyGroups = async (req, res) => {
  try {
    const userId = req.user.id;
    const groups = await prisma.studyGroup.findMany({
      where: { members: { some: { userId } } },
      include: { members: { include: { user: { select: { id: true, name: true } } } } }
    });
    res.json({ groups });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch groups" });
  }
};

// GET /api/groups/:id/messages
exports.getGroupMessages = async (req, res) => {
  try {
    const groupId = Number(req.params.id);
    const messages = await prisma.groupMessage.findMany({
      where: { groupId },
      include: { user: { select: { id: true, name: true } } },
      orderBy: { createdAt: "asc" }
    });
    res.json({ messages });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
};
