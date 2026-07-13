# A3I Backend

Express + PostgreSQL (Prisma) + Socket.IO API for the A3I platform.

## Quick start

```bash
npm install
cp .env.example .env   # then fill in your values
npx prisma migrate dev --name init
npm run dev
```

Runs on `http://localhost:5000` by default. Health check: `GET /api/health`.

See the top-level `README.md` for full setup instructions and the API endpoint list.
