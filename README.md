# Full-Stack Todo App

A tiny full-stack todo list built to learn **Node.js**, **TypeScript**, and
**React**. Add tasks, check them off, delete them.

- **`server/`** — Node.js + TypeScript backend (Express REST API, in-memory data)
- **`client/`** — React + TypeScript frontend (Vite)

## Run it

Two terminals:

```bash
# backend  → http://localhost:3000
cd server && npm install && npm run dev

# frontend → http://localhost:5173  (open this)
cd client && npm install && npm run dev
```

> Requires Node.js 23+ (the backend runs `.ts` files directly).
> Data lives in memory and resets when the server restarts.
