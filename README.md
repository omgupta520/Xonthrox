# Xonthrox — Beyond Intelligence

A MERN-stack marketing website for **Xonthrox**, an AI/ML company. Dark, futuristic
design with a cyan→violet gradient matching the brand mark.

```
Xonthrox/
├── client/   → React + Vite frontend
└── server/   → Express + MongoDB (Mongoose) API
```

## Features
- Animated hero, services grid, about, animated stat counters, "why us", contact form, footer
- Contact form  → `POST /api/contact`  (stored in MongoDB)
- Newsletter    → `POST /api/newsletter`
- Works **without** MongoDB too — the API degrades gracefully so you can demo the UI

## Run it

### 1. Backend
```bash
cd server
npm install
# optional: edit .env (defaults to mongodb://127.0.0.1:27017/xonthrox)
npm run dev          # http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
npm run dev          # http://localhost:5173
```

The Vite dev server proxies `/api/*` to the backend on port 5000.

## Tech
React 18 · Vite · Express · Mongoose · MongoDB
