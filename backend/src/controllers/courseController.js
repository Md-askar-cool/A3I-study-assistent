// backend/src/controllers/courseController.js
const OpenAI = require("openai");
const prisma = require("../config/db");

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// GET /api/course/:level  (BEGINNER | ELEMENTARY | INTERMEDIATE)
exports.getCourseByLevel = async (req, res) => {
  try {
    const { level } = req.params;
    const course = await prisma.englishCourse.findFirst({
      where: { level: level.toUpperCase() },
      include: { lessons: { orderBy: { orderIndex: "asc" } } }
    });
    if (!course) return res.status(404).json({ error: "No course found for this level" });
    res.json({ course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch course" });
  }
};

// POST /api/course/generate  { level, nativeLanguage, topic }
exports.generateLesson = async (req, res) => {
  try {
    const { level, nativeLanguage, topic } = req.body;
    if (!level || !nativeLanguage || !topic) {
      return res.status(400).json({ error: "level, nativeLanguage and topic are required" });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{
        role: "user",
        content: `Create a beginner English lesson on "${topic}" for a ${level} level student whose native language is ${nativeLanguage}. Include: 5 vocabulary words with translation, 1 short grammar tip, and 3 practice questions. Return as JSON.`
      }],
      response_format: { type: "json_object" }
    });

    res.json(JSON.parse(completion.choices[0].message.content));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lesson generation failed" });
  }
};
