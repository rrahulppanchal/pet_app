# Pet Adoption Application

Full-stack pet adoption platform with a React (Vite) client and a Node/Express
API backed by MongoDB. Users can browse pets, submit adoption applications, and
admins can manage pets and review applications.

## Features

- Browse and search pets with pagination and filters.
- User registration and login with JWT auth.
- Apply for a pet and track your own applications.
- Admin-only pet management (create/update/delete with image uploads).
- Admin review workflow for applications (approve/reject).

## Tech Stack

- Client: React 18, React Router, MUI, Axios, Vite
- Server: Node.js, Express, MongoDB (Mongoose), JWT, Multer

## Project Structure

- `client/` - React front-end
- `server/` - Express API and MongoDB models
- `server/uploads/` - Uploaded pet images (served statically)

## Quick Start

1) Server setup

```
cd server
cp .example.env .env
```

Update `.env` with your MongoDB connection string and JWT secret.

2) Install and run the API

```
npm install
npm run dev
```

The API listens on `PORT` (default `5000` if not set). The sample `.example.env`
uses `8800`.

3) Client setup

```
cd ../client
npm install
```

Create `.env` (optional) to point to the API:

```
VITE_API_URL=http://localhost:8800
```

4) Run the client

```
npm run dev
```

Open the Vite URL printed in the terminal (usually `http://localhost:5173`).

## Documentation

- `docs/SETUP.md` - Detailed local setup and configuration
- `docs/API.md` - REST API reference and payloads

## Notes

- Admin access is based on the `role` field on the user document. Set `role` to
  `admin` in MongoDB to enable admin routes.
- Image uploads are limited to 5MB and must be an image MIME type.
