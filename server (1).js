const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory "database"
const users = [];

// ─── ROUTES ──────────────────────────────────────────────

// GET /api/users — list all registered users
app.get("/api/users", (req, res) => {
  res.json({ success: true, users });
});

// POST /api/register — register a new user
app.post("/api/register", (req, res) => {
  const { name, email, role } = req.body;

  // Validation
  if (!name || !email || !role) {
    return res.status(400).json({
      success: false,
      message: "All fields (name, email, role) are required.",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  const alreadyExists = users.find((u) => u.email === email);
  if (alreadyExists) {
    return res.status(409).json({
      success: false,
      message: "A user with this email already exists.",
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    role,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  return res.status(201).json({
    success: true,
    message: `Welcome aboard, ${name}!`,
    user: newUser,
  });
});

// DELETE /api/users/:id — remove a user
app.delete("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "User not found." });
  }

  users.splice(index, 1);
  return res.json({ success: true, message: "User removed." });
});

// ─── START ────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  ✅  Backend running at http://localhost:${PORT}`);
  console.log(`  📋  Routes:`);
  console.log(`       GET    /api/users`);
  console.log(`       POST   /api/register`);
  console.log(`       DELETE /api/users/:id\n`);
});
