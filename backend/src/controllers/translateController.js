// backend/src/controllers/translateController.js
const axios = require("axios");
const prisma = require("../config/db");

// POST /api/translate  { bookId, targetLanguage }
exports.translateBook = async (req, res) => {
  try {
    const { bookId, targetLanguage } = req.body;
    if (!bookId || !targetLanguage) {
      return res.status(400).json({ error: "bookId and targetLanguage are required" });
    }

    const cached = await prisma.bookTranslation.findFirst({
      where: { bookId: Number(bookId), targetLanguage }
    });
    if (cached) return res.json({ content: cached.translatedContent, cached: true });

    const book = await prisma.book.findUnique({ where: { id: Number(bookId) } });
    if (!book) return res.status(404).json({ error: "Book not found" });
    if (!book.rawText) return res.status(400).json({ error: "Book has no text to translate yet" });

    // Uses a LibreTranslate-compatible endpoint (self-hosted, free) or
    // Google Cloud Translate — set TRANSLATE_API_URL in .env.
    const response = await axios.post(process.env.TRANSLATE_API_URL, {
      q: book.rawText,
      source: "en",
      target: targetLanguage
    });

    const translated = response.data.translatedText;

    await prisma.bookTranslation.create({
      data: { bookId: book.id, targetLanguage, translatedContent: translated }
    });

    res.json({ content: translated, cached: false });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Translation failed" });
  }
};
