# All In Cards

> **One tap. One identity.**

A full-stack NFC digital business card platform built with **Next.js 16**, **Express 5**, and **Supabase**. Share a single link (or tap an NFC card) to display a public digital profile with one-tap contact saving (`.vcf`), quick actions, and social links—all managed through a protected admin dashboard.

[![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=000)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-5.2-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%26%20Auth-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

---

## Features

### Public Experience
- **Landing Page (`/`)**: Showcase sections for NFC tap experience, live card preview, sharing options, CTA, and footer.
- **Dynamic Public Profiles (`/:username`)**: Server-rendered digital business card pages loaded directly from the backend API (only profiles with `is_public = true` are visible).
- **One-Tap Save Contact (vCard)**: Generates and downloads a valid vCard 3.0 (`.vcf`) file via `GET /api/profiles/:username/contact`.
- **Quick Contact Actions**: Direct Call (`tel:`), Email (`mailto:`), and WhatsApp (`wa.me`) buttons.
- **Social Links**: Supports LinkedIn, GitHub, Instagram, X, YouTube, and personal Website links.
- **Light & Dark Theme**: Theme persistence using `localStorage` (`all-in-theme`) with dual brand logos.

### Admin Dashboard
- **Protected Authentication**: Supabase Auth sign-in at `/admin/login` with JWT Bearer token verification and `ADMIN_EMAIL` allow-list enforcement on every admin API route.
- **Dashboard Overview (`/admin/dashboard`)**: Live stats for total, public, and private profiles plus recently updated profiles.
- **Profile Management (`/admin/profiles`)**: Full CRUD workflow—list profiles, create new profiles (`/admin/profiles/new`), edit existing ones (`/admin/profiles/:username`), toggle public/private visibility, and delete profiles.
- **Settings (`/admin/settings`)**: Administrator, application, tech stack, and security overview.
- **Input Validation**: Backend validates username format (`^[a-z0-9][a-z0-9_-]{2,29}$`), required fields, lengths, and duplicate usernames (`409 Conflict`).

---

## Architecture

```text
Browser
  │
  ▼
Next.js Frontend (App Router)
  ├── Public Pages (/, /:username)
  ├── Admin Panel (/admin/*)
  ├── Services (profileService, adminService, authService)
  └── Supabase Client (Auth sessions)
  │
  │  HTTP / JSON  (+ Authorization: Bearer <token> for admin routes)
  ▼
Express Backend (REST API)
  ├── CORS & JSON body limit (50kb)
  ├── Routes (profileRoutes, adminAuthRoutes, adminProfileRoutes)
  ├── Middleware (requireAdmin → verifies JWT + ADMIN_EMAIL)
  └── Controllers (profileController, contactController, adminProfileController)
  │
  ▼
Supabase (PostgreSQL & Auth)
```

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js 16.2 (App Router), React 19.2, React Icons, CSS |
| **Backend** | Node.js (ESM), Express 5.2, CORS, dotenv, Nodemon |
| **Database & Auth** | Supabase PostgreSQL (`@supabase/supabase-js`), Supabase Auth |
| **Linting** | ESLint 9 (`eslint-config-next`) |

---

## Project Structure

```text
all-in-cards/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── supabase.js             # Supabase service-role client & health check
│   │   ├── controllers/
│   │   │   ├── adminProfileController.js
│   │   │   ├── contactController.js    # vCard (.vcf) generator
│   │   │   └── profileController.js
│   │   ├── middleware/
│   │   │   └── requireAdmin.js         # JWT + ADMIN_EMAIL verification
│   │   ├── routes/
│   │   │   ├── adminAuthRoutes.js
│   │   │   ├── adminProfileRoutes.js
│   │   │   └── profileRoutes.js
│   │   ├── app.js                      # Express app, CORS, routes, error handlers
│   │   └── server.js                   # Server entry point (default port 5000)
│   └── package.json
├── frontend/
│   ├── public/
│   │   ├── brand/                      # Light & dark SVG logos
│   │   ├── contacts/                   # Sample static contact file
│   │   └── profiles/
│   ├── src/
│   │   ├── app/
│   │   │   ├── [username]/             # Public digital profile route
│   │   │   ├── admin/
│   │   │   │   ├── (protected)/        # dashboard, profiles, settings
│   │   │   │   ├── login/              # Admin sign-in page
│   │   │   │   └── page.js             # Redirects /admin → /admin/dashboard
│   │   │   ├── layout.js               # Root layout & initial theme script
│   │   │   └── page.js                 # Landing page
│   │   ├── components/                 # Home, Profile, Admin, ThemeToggle UI
│   │   ├── constants/
│   │   │   └── socialPlatforms.js      # Icon & metadata map for contact/social links
│   │   ├── lib/
│   │   │   └── supabaseClient.js       # Browser Supabase Auth client
│   │   └── services/                   # profileService, adminService, authService
│   ├── next.config.mjs                 # Remote image patterns for Supabase Storage
│   └── package.json
├── docs/                               # Architecture, schema, flow & roadmap notes
├── LICENSE                             # MIT License
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended, v20+ preferred for Next.js 16)
- **npm**
- A **Supabase** project with PostgreSQL and Email/Password Auth enabled

### 1. Clone the Repository

```bash
git clone https://github.com/ridam27/All-In-Demo-Website.git
cd All-In-Demo-Website
```

### 2. Set Up Supabase Database & Admin User

Create a `profiles` table in your Supabase SQL Editor matching the columns queried by the backend:

```sql
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  full_name text not null,
  professional_title text not null,
  bio text,
  phone text,
  email text,
  whatsapp text,
  profile_photo_url text,
  banner_image_url text,
  linkedin_url text,
  github_url text,
  instagram_url text,
  x_url text,
  youtube_url text,
  website_url text,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Then create an admin user in **Supabase → Authentication → Users** using the email you will set as `ADMIN_EMAIL`.

> **Note:** If you use your own Supabase Storage bucket for profile/banner images, update `images.remotePatterns[0].hostname` in [frontend/next.config.mjs](./frontend/next.config.mjs) to match your Supabase project hostname.

### 3. Configure Environment Variables

**Backend** (`backend/.env`):

```env
PORT=5000
FRONTEND_URL=http://localhost:3000

SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

ADMIN_EMAIL=admin@example.com
```

**Frontend** (`frontend/.env`):

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api

NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-anon-or-publishable-key
```

> **Security:** Never expose `SUPABASE_SERVICE_ROLE_KEY` in the frontend or commit `.env` files to version control.

### 4. Install Dependencies & Run Locally

Open two terminals from the repository root:

**Terminal 1 — Backend API**

```bash
cd backend
npm install
npm run dev
```

The backend runs a Supabase connectivity check on startup and listens on `http://localhost:5000` (or the value of `PORT`). Use `npm start` for production mode without Nodemon.

**Terminal 2 — Frontend App**

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:3000`.

### Available Scripts

| Directory | Command | Description |
| :--- | :--- | :--- |
| `backend/` | `npm run dev` | Start Express API with Nodemon |
| `backend/` | `npm start` | Start Express API with Node.js |
| `frontend/` | `npm run dev` | Start Next.js development server |
| `frontend/` | `npm run build` | Build Next.js production bundle |
| `frontend/` | `npm start` | Serve built Next.js app |
| `frontend/` | `npm run lint` | Run ESLint |

---

## Frontend Routes

| Route | Access | Description |
| :--- | :--- | :--- |
| `/` | Public | Product landing page |
| `/:username` | Public | Digital business card for a public profile |
| `/admin/login` | Public | Administrator login (Supabase Auth) |
| `/admin` | Redirect | Redirects to `/admin/dashboard` |
| `/admin/dashboard` | Protected | Profile statistics & recently updated profiles |
| `/admin/profiles` | Protected | List and manage all profiles |
| `/admin/profiles/new` | Protected | Create a new profile |
| `/admin/profiles/:username` | Protected | Edit or delete an existing profile |
| `/admin/settings` | Protected | App info, stack, and security summary |

---

## API Reference

All JSON responses follow the envelope `{ "success": boolean, "data"?: ..., "message"?: string }`.

### Public Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check (`{ status: "ok" }`) |
| `GET` | `/api/profiles/:username` | Fetch a public profile (`404` if private or missing) |
| `GET` | `/api/profiles/:username/contact` | Download vCard 3.0 (`text/vcard`, `<username>.vcf`) |

### Admin Endpoints

Require header: `Authorization: Bearer <supabase-access-token>` for a user matching `ADMIN_EMAIL`.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/admin/auth/session` | Verify current admin session |
| `GET` | `/api/admin/profiles` | List all profiles (ordered by `updated_at` desc) |
| `GET` | `/api/admin/profiles/:username` | Fetch any profile (public or private) |
| `POST` | `/api/admin/profiles` | Create a new profile (`201`, `409` on duplicate) |
| `PUT` | `/api/admin/profiles/:username` | Update a profile (supports renaming `username`) |
| `DELETE` | `/api/admin/profiles/:username` | Delete a profile |

### Validation Rules
- `username`: required, lowercase, 3–30 characters (`a-z`, `0-9`, `-`, `_`, starting with letter/number).
- `fullName`: required, 2–100 characters.
- `professionalTitle`: required, 2–120 characters.
- `bio`: optional, up to 500 characters.
- `email`: optional, up to 254 characters.
- `isPublic`: optional boolean (defaults to `true`).

---

## Additional Documentation

More notes are available in the [`docs/`](./docs/) directory:
- [01_PROJECT_ARCHITECTURE.md](./docs/01_PROJECT_ARCHITECTURE.md)
- [02_DATABASE_SCHEMA.md](./docs/02_DATABASE_SCHEMA.md)
- [03_API_REFERENCE.md](./docs/03_API_REFERENCE.md)
- [04_SYSTEM_FLOW.md](./docs/04_SYSTEM_FLOW.md)
- [05_FRONTEND_STRUCTURE.md](./docs/05_FRONTEND_STRUCTURE.md)
- [06_BACKEND_STRUCTURE.md](./docs/06_BACKEND_STRUCTURE.md)
- [07_DEPLOYMENT.md](./docs/07_DEPLOYMENT.md)
- [08_FUTURE_ROADMAP.md](./docs/08_FUTURE_ROADMAP.md)

> **Tip:** The SQL schema in this README reflects the exact columns currently queried by the Express controllers (`profile_photo_url`, `banner_image_url`, and flat social URL columns).

---

## Roadmap

- Image uploads via Supabase Storage
- Profile analytics
- QR code generation
- Theme customization
- Multiple admin roles
- Audit logs
- Profile templates
- Deployment hardening

---

## License

Licensed under the [MIT License](./LICENSE) — Copyright (c) 2026 Ridam Vitthal Satkar.
