# FetchLab — Connecting Frontend Form with Backend API using Fetch

A complete, runnable project demonstrating how a frontend HTML form communicates
with an Express.js REST API using the browser's `fetch()` API.

---

## Project Structure

```
fetch-project/
├── backend/
│   ├── server.js        ← Express REST API (Node.js)
│   └── package.json
└── frontend/
    └── index.html       ← Single-file frontend (HTML + CSS + JS)
```

---

## What It Covers

| Concept | Where |
|---|---|
| `POST` — send form data as JSON | `registerUser()` in index.html |
| `GET` — fetch and render data | `fetchUsers()` in index.html |
| `DELETE` — remove a record | `deleteUser(id)` in index.html |
| `Content-Type: application/json` header | POST request headers |
| `JSON.stringify()` — object to string | POST body serialization |
| `response.json()` — parse response | All fetch calls |
| `response.ok` — check HTTP status | Error handling |
| CORS — allow cross-origin requests | `cors()` middleware in server.js |
| Input validation | server.js route handlers |
| HTTP status codes (200/201/400/409) | server.js responses |

---

## Quick Start

### 1. Start the Backend

```bash
cd backend
npm install
node server.js
```

You should see:
```
  ✅  Backend running at http://localhost:3000
  📋  Routes:
       GET    /api/users
       POST   /api/register
       DELETE /api/users/:id
```

### 2. Open the Frontend

Open `frontend/index.html` directly in your browser:
- Double-click the file, **or**
- Use VS Code's Live Server extension

The status indicator in the header will turn **green** when the frontend
successfully connects to the backend.

---

## API Reference

### `GET /api/users`
Returns all registered users.

**Response:**
```json
{ "success": true, "users": [...] }
```

---

### `POST /api/register`
Register a new user.

**Request Body:**
```json
{ "name": "Lelouch", "email": "zero@requiem.com", "role": "developer" }
```

**Success (201):**
```json
{ "success": true, "message": "Welcome, Lelouch!", "user": { ... } }
```

**Error (400):**
```json
{ "success": false, "message": "All fields (name, email, role) are required." }
```

**Error (409 — duplicate email):**
```json
{ "success": false, "message": "A user with this email already exists." }
```

---

### `DELETE /api/users/:id`
Delete a user by ID.

**Response (200):**
```json
{ "success": true, "message": "User removed." }
```

---

## Core Fetch Patterns Explained

### 1. GET Request
```js
const response = await fetch("http://localhost:3000/api/users");
const data = await response.json();
```

### 2. POST with JSON Body
```js
const response = await fetch("http://localhost:3000/api/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email, role }),
});
const data = await response.json();

if (response.ok) {
  console.log("Success:", data.message);
} else {
  console.error("Error:", data.message);
}
```

### 3. DELETE Request
```js
await fetch(`http://localhost:3000/api/users/${id}`, {
  method: "DELETE",
});
```

---

## Key Concepts

**Why `Content-Type: application/json`?**
Tells the server the request body is JSON. Without it, Express's
`express.json()` middleware won't parse the body, leaving `req.body` empty.

**Why `JSON.stringify()`?**
`fetch()` only accepts strings or FormData for the body. You must convert
your JavaScript object to a JSON string manually.

**Why `await response.json()`?**
The response body arrives as a stream. `.json()` reads it fully and parses it.
It also returns a Promise, so you must `await` it.

**Why `response.ok`?**
This is `true` when the HTTP status is 200–299. For errors (400, 409, etc.),
`fetch()` does NOT throw — you must check `response.ok` yourself.

**Why CORS?**
Browsers block requests to a different origin by default. Since your frontend
(file://) and backend (http://localhost:3000) have different origins, you need
the `cors` middleware on the server to send the right headers.
