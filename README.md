# SkillCycle Frontend

Built with React + Vite + Tailwind CSS

## Setup

1. Install Node.js
2. Install frontend dependencies:

npm install

3. Start the Go backend:

npm run server

4. In a second terminal, start the frontend:

npm run dev

The frontend expects the backend at http://localhost:8081.

### Auth endpoints

- POST /api/auth/register — create a new account
- POST /api/auth/login — sign in to an existing account
- GET /api/auth/health — health check

## Pages

- /register — Role selection + registration
- /login — Login
- /dashboard — Role-based dashboard
- /marketplace — Browse all listings
- /listings/create — Create a new listing (sellers only)