# Local Setup

This guide walks through running the API and client locally.

## Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas or a local MongoDB instance

## Server Configuration

1) Create `.env` in `server/`:

```
MONGO_URI="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?appName=test"
JWT_SECRET="replace-with-a-strong-secret"
PORT=8800
```

2) Install dependencies and start:

```
cd server
npm install
npm run dev
```

The API should be reachable at `http://localhost:8800` and `/health` should
return `{ "status": "ok" }`.

## Client Configuration

1) Create `.env` in `client/` (optional):

```
VITE_API_URL=http://localhost:8800
```

2) Install dependencies and start:

```
cd client
npm install
npm run dev
```

Open the Vite URL printed in the terminal (usually `http://localhost:5173`).

## Admin Access

Admin pages are protected by role checks. Promote a user in MongoDB:

```
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

## Troubleshooting

- Ensure `MONGO_URI` is reachable from your machine.
- If requests fail with 401, confirm the client has a valid token in localStorage.
- Image uploads must be images and under 5MB.
