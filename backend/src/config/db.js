// backend/src/config/db.js
const { PrismaClient } = require("@prisma/client");

// Reuse a single PrismaClient instance across the app (avoids exhausting
// DB connections when nodemon reloads in dev).
const prisma = new PrismaClient();

module.exports = prisma;
