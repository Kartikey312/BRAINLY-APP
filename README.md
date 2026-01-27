# BRAINLY-APP

A small full-stack example application consisting of:
- A backend API built with Node + Express (TypeScript).
- A frontend built with Vite + React (TypeScript) and an alternate JS example located in `frontend/my-project`.

This README explains what is in the repository, how to run the app locally, environment variables, and development notes.

---

## Table of contents

- [Project overview](#project-overview)
- [Repository layout](#repository-layout)
- [Features](#features)
- [Requirements](#requirements)
- [Local development — Quickstart](#local-development---quickstart)
- [Backend notes / API](#backend-notes--api)
- [Frontend notes](#frontend-notes)
- [Environment variables](#environment-variables)
- [Security & TODOs](#security--todos)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## Project overview

BRAINLY-APP is a small example application combining an Express-based backend and a Vite + React frontend. The backend exposes REST endpoints (signup and content/brain operations) and uses JSON Web Tokens for auth. The frontend includes a TypeScript React app (in `frontend/`) and a JavaScript example in `frontend/my-project/`.

I scanned the repository and key files while drafting this README (notably `backend/src/index.ts`, `backend/src/config.ts`, and frontend Vite projects). Use this README as a starting point and adjust scripts/commands to match your preferred package manager or CI.

---

## Repository layout

- backend/
  - src/
    - index.ts        — Express server entry (routes like `/api/v1/signup`, `/api/v1/brain/share` referenced)
    - config.ts       — currently contains a `JWT_SECRET` constant
    - db.ts           — database models (UserModel, ContentModel, LinkModel referenced)
    - utils.ts        — helper function(s) (e.g., `random`)
    - middleware.ts   — authentication middleware
  - package.json (expected)
- frontend/
  - src/             — React + TypeScript app (Vite)
  - index.html
  - vite.config.ts
- frontend/my-project/
  - src/             — React + JavaScript example app (Vite)
  - index.html
  - vite.config.js

---

## Features

- Express-based REST API with JWT-based flows
- React frontend using Vite (TypeScript)
- Example JS frontend variant (for comparison or quick prototyping)
- Simple utilities and models to manage content and user data
- Example of sharing functionality (`/api/v1/brain/share` is used by frontend to generate shareable URLs)

---

## Requirements

- Node.js (v16+ recommended)
- npm or yarn or pnpm
- A database (if backend uses a persistent DB) — check `backend/src/db.ts` for details (the repo may use an in-memory or file-based store during development)

---

## Local development — Quickstart

These steps assume you use `npm`. If you prefer `yarn` or `pnpm`, swap commands accordingly.

1. Clone the repo
   ```bash
   git clone https://github.com/Kartikey312/BRAINLY-APP.git
   cd BRAINLY-APP
   ```

2. Backend
   ```bash
   cd backend
   npm install
   # start the backend in dev mode (adjust if your project uses ts-node/nodemon or a different script)
   npm run dev
   ```
   The backend in the repository starts a server on port 3000 in the included example (`app.listen(3000)`).

3. Frontend (TypeScript)
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   Vite commonly runs on port 5173 — the frontend code constructs share URLs like `http://localhost:5173/share/<hash>` in places (see dashboard component).

4. Alternate frontend (JavaScript example)
   ```bash
   cd frontend/my-project
   npm install
   npm run dev
   ```

Open the frontend in your browser at the port Vite uses (commonly http://localhost:5173). API calls from the frontend expect the backend to be running and accessible (see environment variables below).

---

## Backend notes / API

- Entry: `backend/src/index.ts`
- Example routes observed:
  - POST `/api/v1/signup` — register a user (note: password hashing and validation are TODOs in code)
  - POST `/api/v1/brain/share` — creates a shareable hash and returns it (used by the dashboard)
- JWT: `backend/src/config.ts` exports `JWT_SECRET`. In the repository it is set to `"MaiNahiBatunga"` — this is insecure for production and should be replaced with a secret read from environment variables.

If you expand the API, keep routes under `/api/v1/` to maintain versioning.

---

## Frontend notes

- Primary TypeScript app: `frontend/`
  - Entry: `frontend/index.html` -> `frontend/src/main.tsx`
  - Main component: `frontend/src/App.tsx`
  - Dashboard page: `frontend/src/pages/dashboard.tsx` (calls the backend and contains UI for sharing/creating content)
- JavaScript example: `frontend/my-project/` (similar Vite setup with JSX)
- Styling: `frontend/src/App.css` and standard Vite/React assets

The dashboard contains a button that posts to `${BACKEND_URL}/api/v1/brain/share` using an `Authorization` token read from localStorage. Make sure `BACKEND_URL` is set correctly in the frontend environment.

---

## Environment variables

Recommended environment variables (create `.env` files in frontend and backend or set in your environment):

Backend
- JWT_SECRET — secret for signing JWTs (do NOT keep defaults in production)
- PORT — backend port (default 3000)
- DATABASE_URL or DB config — depending on `backend/src/db.ts` usage

Frontend
- VITE_BACKEND_URL or BACKEND_URL — URL of backend API (e.g., `http://localhost:3000`)

Example (backend `.env`):
```
JWT_SECRET=replace_with_a_secure_random_value
PORT=3000
```

Example (frontend `.env` — Vite uses `VITE_` prefix for client env vars):
```
VITE_BACKEND_URL=http://localhost:3000
```

---

## Security & TODOs (found in source)

During review I found several TODOs and notes in source code:
- Passwords are currently stored directly — TODO: hash the password before storing (use bcrypt or argon2).
- Input validation is missing — TODO suggests using Zod or a similar validation library.
- `backend/src/config.ts` hardcodes `JWT_SECRET` — replace with environment variable for production.
- Avoid exposing secrets in repo history.

Address these before deploying to production.

---

## Recommended next steps

- Wire up a proper database or confirm how `backend/src/db.ts` stores data.
- Add tests for backend routes and frontend components.
- Add CI (GitHub Actions) for linting, typechecks, and tests.
- Add a license (see below) and contributing guidelines.

---

## Contributing

Contributions are welcome. Suggested workflow:
1. Fork the repo
2. Create a feature branch
3. Open a Pull Request with a clear description and tests for new behavior

Add an ISSUE template and PR template if you want structured contributions.

