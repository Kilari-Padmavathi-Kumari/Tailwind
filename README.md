# Movie Dashboard

A beginner-friendly React learning project: login, search movies, save favorites, and browse a small dashboard. Built with React, Vite, React Router DOM, and Tailwind CSS.

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Get a free OMDb API key: https://www.omdbapi.com/apikey.aspx (it arrives by email in seconds).
3. Copy `.env.example` to `.env` and paste your key in:
   ```
   VITE_OMDB_API_KEY=your_key_here
   ```
4. Start the dev server:
   ```
   npm run dev
   ```
5. On the login page, use any email and a password with 6 or more characters.

## Project structure

See `src/` — organized into `components`, `layouts`, `pages`, `context`, `hooks`, `services`, `utils`, and `routes`, each with a single responsibility. Start reading from `src/main.jsx` → `src/App.jsx` → `src/routes/AppRoutes.jsx`.
