# A3I — AI-Powered Multilingual Learning Platform

A full-stack web app for school/college students whose first language isn't English:
adaptive English course, translated textbooks, progress tracking, friends, and
real-time study group chat.

**Stack:** React (Vite) + Tailwind · Node.js/Express · PostgreSQL + Prisma · Socket.IO · JWT auth

## Project layout

```
a3i/
├── backend/    Express API + Prisma + Socket.IO
└── frontend/   React (Vite) + Tailwind + Redux Toolkit
```

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL running locally (or a free hosted instance — see below)
- (Optional) an OpenAI API key for AI lesson generation
- (Optional) a LibreTranslate or Google Translate endpoint for book translation

Don't have PostgreSQL installed? The easiest options on Windows:
- Install [PostgreSQL](https://www.postgresql.org/download/windows/) locally, or
- Use a free hosted Postgres from [Neon](https://neon.tech) or [Supabase](https://supabase.com) —
  just copy the connection string they give you into `DATABASE_URL`.

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in:
- `DATABASE_URL` — your Postgres connection string
- `JWT_SECRET` — any long random string
- `OPENAI_API_KEY` — only needed for AI lesson generation (`/api/course/generate`)
- `TRANSLATE_API_URL` — only needed for book translation (`/api/translate`)

Then create the database tables:

```bash
npx prisma migrate dev --name init
```

Start the backend:

```bash
npm run dev
```

You should see `A3I backend running on port 5000`. Check it's alive at
`http://localhost:5000/api/health`.

## 2. Frontend setup (new terminal)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Vite is already configured to
proxy `/api` requests to the backend on port 5000, so no extra config needed.

## 3. Try it out

1. Sign up for an account
2. Complete onboarding (native language, English level, school/college info)
3. Explore the dashboard — English course, translator, friends, study groups

Note: the book library and translator will be empty until you add books via
`POST /api/books` (see the "Core API Endpoints" section below) or build an
admin upload UI, as described in the roadmap.

## Core API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Login, returns JWT |
| GET  | `/api/auth/me` | Get current user |
| POST | `/api/onboarding` | Save language, English level, standard/year/department |
| GET  | `/api/books?standard=10` or `?year=2&department=CSE` | Fetch relevant books |
| POST | `/api/books` | Add a book (admin) |
| POST | `/api/translate` | Translate a book to native language |
| GET  | `/api/course/:level` | Get English course for level |
| POST | `/api/course/generate` | AI-generate a new lesson |
| GET  | `/api/progress/:userId` | Get progress stats |
| POST | `/api/progress/update` | Update lesson/book progress |
| POST | `/api/friends/add` | Send friend request |
| POST | `/api/friends/:id/accept` | Accept friend request |
| GET  | `/api/friends` | List friends + their progress |
| POST | `/api/groups/create` | Create study group |
| POST | `/api/groups/:id/join` | Join group |
| GET  | `/api/groups/:id/messages` | Group chat history |
| WS   | `joinGroup` / `sendMessage` | Real-time group chat |

## What's implemented vs. what's a starting point

**Fully working:** signup/login (JWT + bcrypt), onboarding, book listing by
standard/year/department, book translation (cached in DB), progress
tracking + XP, friends, study groups, real-time chat via Socket.IO.

**You'll want to build out further:**
- Admin panel UI for uploading books (the API endpoint exists, no UI yet)
- Seed data — the DB starts empty, so add some books/courses to test with
- English course seed content (the `english_courses`/`lessons` tables exist but are empty until you add rows or generate via AI)
- Role-based access control (the `POST /api/books` route currently isn't restricted to admins)

## Recommended VS Code extensions

ESLint, Prettier, Prisma, Tailwind CSS IntelliSense, Thunder Client (for testing the API).

## Troubleshooting

- **`P1001: Can't reach database server`** — Postgres isn't running, or
  `DATABASE_URL` is wrong. Double check host/port/credentials.
- **`prisma migrate dev` hangs or fails on Windows** — make sure Postgres is
  actually listening on 5432 (`psql -U postgres` should connect).
- **CORS errors in the browser** — make sure `CLIENT_URL` in backend `.env`
  matches the frontend's URL (default `http://localhost:5173`).
