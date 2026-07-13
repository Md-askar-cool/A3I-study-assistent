// backend/src/controllers/bookController.js
const prisma = require("../config/db");

// GET /api/books?standard=10  OR  ?year=2&department=CSE
exports.listBooks = async (req, res) => {
  try {
    const { standard, year, department, subject } = req.query;
    const where = {};

    if (standard) {
      where.educationType = "SCHOOL";
      where.standard = Number(standard);
    }
    if (year) {
      where.educationType = "COLLEGE";
      where.collegeYear = Number(year);
      if (department) where.department = department;
    }
    if (subject) where.subject = subject;

    const books = await prisma.book.findMany({ where, orderBy: { title: "asc" } });
    res.json({ books });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
};

// GET /api/books/:id
exports.getBook = async (req, res) => {
  try {
    const book = await prisma.book.findUnique({ where: { id: Number(req.params.id) } });
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json({ book });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch book" });
  }
};

// POST /api/books  (admin: create a book entry)
exports.createBook = async (req, res) => {
  try {
    const { title, subject, educationType, standard, collegeYear, department, fileUrl, rawText, language } = req.body;
    if (!title || !subject || !educationType || !fileUrl) {
      return res.status(400).json({ error: "title, subject, educationType and fileUrl are required" });
    }
    const book = await prisma.book.create({
      data: {
        title,
        subject,
        educationType,
        standard: standard ? Number(standard) : null,
        collegeYear: collegeYear ? Number(collegeYear) : null,
        department: department || null,
        fileUrl,
        rawText: rawText || null,
        language: language || "en"
      }
    });
    res.status(201).json({ book });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create book" });
  }
};
