# API Reference

Base URL: `http://localhost:8800`

Authentication uses a JWT token sent as:

```
Authorization: Bearer <token>
```

## Health

- `GET /health`
  - Response: `{ "status": "ok" }`

## Auth

- `POST /api/auth/register`
  - Body:
    - `name` (string, required)
    - `email` (string, required)
    - `password` (string, required)
  - Response: `{ token, user }`

- `POST /api/auth/login`
  - Body:
    - `email` (string, required)
    - `password` (string, required)
  - Response: `{ token, user }`

`user` shape:

```
{
  "id": "string",
  "name": "string",
  "email": "string",
  "role": "user" | "admin"
}
```

## Pets

- `GET /api/pets`
  - Query:
    - `page` (number, default 1)
    - `limit` (number, default 12, max 50)
    - `search` (string)
    - `species` (string)
    - `breed` (string)
    - `age` (number)
    - `status` ("Available" | "Adopted")
  - Response:
    - `data` (array of pets)
    - `pagination` `{ total, page, limit, pages }`

- `GET /api/pets/:id`
  - Response: single pet

- `POST /api/pets` (admin only)
  - `multipart/form-data`
  - Fields:
    - `name` (string, required)
    - `species` (string, required)
    - `breed` (string, required)
    - `age` (number, required)
    - `description` (string)
    - `status` ("Available" | "Adopted")
    - `image` (file, image only, max 5MB)

- `PUT /api/pets/:id` (admin only)
  - Same fields as create. Supports replacing the image.

- `DELETE /api/pets/:id` (admin only)
  - Response: `{ "message": "Pet removed" }`

Pet shape:

```
{
  "_id": "string",
  "name": "string",
  "species": "string",
  "breed": "string",
  "age": 0,
  "description": "string",
  "imageUrl": "string",
  "status": "Available" | "Adopted",
  "createdAt": "ISO date",
  "updatedAt": "ISO date"
}
```

## Applications

- `POST /api/applications` (authenticated)
  - Body:
    - `petId` (string, required)
    - `message` (string)
  - Response: created application

- `GET /api/applications/my` (authenticated)
  - Response: list of applications (pet populated)

- `GET /api/applications/all` (admin only)
  - Response: list of applications (pet + applicant populated)

- `PATCH /api/applications/:id` (admin only)
  - Body:
    - `status` ("Pending" | "Approved" | "Rejected")
  - Response: updated application

Application shape:

```
{
  "_id": "string",
  "pet": "Pet" | "string",
  "applicant": "User" | "string",
  "message": "string",
  "status": "Pending" | "Approved" | "Rejected",
  "appliedAt": "ISO date",
  "createdAt": "ISO date",
  "updatedAt": "ISO date"
}
```
