# Hasar Academy LMS

A full-stack Learning Management System for voice dubbing artists and visual illustrators.

## Tech Stack

- **Frontend**: React + Vite + TypeScript + shadcn/ui
- **Backend**: Express + TypeScript
- **Database**: PostgreSQL (Neon)
- **Auth**: JWT with HTTP-only cookies
- **Deployment**: Vercel

## Project Structure

```
├── client/               # Frontend React app
│   └── src/
│       ├── api/         # API clients
│       ├── contexts/    # Auth context
│       ├── pages/       # Route pages
│       └── components/  # Reusable components
├── server/              # Backend Express API
│   └── src/
│       ├── db/          # Database schema
│       ├── middleware/  # Auth middleware
│       ├── modules/     # API handlers
│       └── routes/      # Route definitions
└── package.json         # Root package (frontend)
```

## Local Development

### Prerequisites
- Node.js 18+
- PostgreSQL (or Neon account)

### Setup

1. **Install dependencies:**
```bash
# Frontend
cd client && npm install

# Backend
cd server && npm install
```

2. **Configure environment:**
```bash
# Edit server/.env
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key
PORT=3001
CLIENT_URL=http://localhost:5173
```

3. **Push database schema:**
```bash
cd server
npm run db:push
```

4. **Run development servers:**

**Terminal 1 (Backend):**
```bash
cd server && npm run dev
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

5. Open http://localhost:5173

## Deployment to Vercel

### Backend
1. Create new project on Vercel
2. Import GitHub repo
3. Framework Preset: Other
4. Root Directory: `server`
5. Add Environment Variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `CLIENT_URL` (frontend URL)

### Frontend
1. Create new project on Vercel
2. Import GitHub repo
3. Framework Preset: Vite
4. Root Directory: `.`
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Add Environment Variable:
   - `VITE_API_URL` (backend URL)

## Features

- User authentication (register/login/logout)
- Course catalog with filtering
- Lesson player with progress tracking
- Course enrollment
- Portfolio management (CRUD)
- Role-based access (student/instructor)

## API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/courses` - List courses
- `GET /api/courses/:id` - Get course details
- `POST /api/enrollments` - Enroll in course
- `GET /api/progress` - Get user progress
- `POST /api/progress` - Update progress
- `GET /api/portfolios` - List portfolios
- `POST /api/portfolios` - Create portfolio