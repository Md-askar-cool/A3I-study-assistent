// backend/src/controllers/progressController.js
const prisma = require("../config/db");

// GET /api/progress/:userId
exports.getProgress = async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    const progress = await prisma.userProgress.findMany({
      where: { userId },
      include: { lesson: true, book: true }
    });

    const completed = progress.filter((p) => p.status === "COMPLETED").length;
    const xp = completed * 10; // simple XP model: 10 XP per completed item

    res.json({ progress, stats: { totalItems: progress.length, completed, xp } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch progress" });
  }
};

// POST /api/progress/update  { lessonId?, bookId?, status, score? }
exports.updateProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { lessonId, bookId, status, score } = req.body;

    if (!lessonId && !bookId) {
      return res.status(400).json({ error: "lessonId or bookId is required" });
    }

    const where = lessonId
      ? { userId_lessonId: { userId, lessonId: Number(lessonId) } }
      : null;

    // Prisma doesn't have a compound unique here by default, so use findFirst + create/update.
    const existing = await prisma.userProgress.findFirst({
      where: {
        userId,
        lessonId: lessonId ? Number(lessonId) : undefined,
        bookId: bookId ? Number(bookId) : undefined
      }
    });

    let record;
    if (existing) {
      record = await prisma.userProgress.update({
        where: { id: existing.id },
        data: { status: status || existing.status, score: score ?? existing.score }
      });
    } else {
      record = await prisma.userProgress.create({
        data: {
          userId,
          lessonId: lessonId ? Number(lessonId) : null,
          bookId: bookId ? Number(bookId) : null,
          status: status || "IN_PROGRESS",
          score: score ?? null
        }
      });
    }

    res.json({ progress: record });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update progress" });
  }
};
