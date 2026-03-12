const express = require("express");
const jwt = require("jsonwebtoken");
const {
  transactionCreate,
  transactionUpdate,
  transactionIdParam,
} = require("../middleware/validators");
const { handleValidationErrors } = require("../middleware/validate");

// NOTE: In a real build we would import the compiled Drizzle client and schema.
// const { db } = require("../dist/db/client.cjs");

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const [, token] = header.split(" ");

  if (!token) {
    return res.status(401).json({ error: "missing_token" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.sub, email: payload.email };
    return next();
  } catch {
    return res.status(401).json({ error: "invalid_token" });
  }
}

// GET /transactions
router.get("/", requireAuth, async (req, res) => {
  // TODO: use Drizzle to fetch transactions for req.user.id
  return res.json({ items: [] });
});

// POST /transactions
router.post("/", requireAuth, transactionCreate, handleValidationErrors, async (req, res) => {
  // TODO: insert via Drizzle
  return res.status(201).json({ ok: true });
});

// PUT /transactions/:id
router.put(
  "/:id",
  requireAuth,
  transactionIdParam,
  transactionUpdate,
  handleValidationErrors,
  async (req, res) => {
    // TODO: validate ownership and update transaction via Drizzle
    return res.json({ ok: true });
  }
);

// DELETE /transactions/:id
router.delete("/:id", requireAuth, transactionIdParam, handleValidationErrors, async (req, res) => {
  // TODO: validate ownership and delete (or soft-delete) transaction via Drizzle
  return res.status(204).send();
});

module.exports = router;

