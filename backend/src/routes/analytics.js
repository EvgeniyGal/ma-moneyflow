const express = require("express");
const jwt = require("jsonwebtoken");

// NOTE: In a real build we would import the compiled Drizzle client and run aggregation queries.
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

// GET /analytics/daily
router.get("/daily", requireAuth, async (req, res) => {
  // TODO: implement real daily aggregation over transactions
  return res.json({ buckets: [] });
});

// GET /analytics/weekly
router.get("/weekly", requireAuth, async (req, res) => {
  // TODO: implement real weekly aggregation over transactions
  return res.json({ buckets: [] });
});

// GET /analytics/monthly
router.get("/monthly", requireAuth, async (req, res) => {
  // TODO: implement real monthly aggregation over transactions
  return res.json({ buckets: [] });
});

// GET /analytics/export?format=csv|pdf – report export (stub for 4.3)
router.get("/export", requireAuth, async (req, res) => {
  const format = req.query.format || "csv";
  if (format === "csv") {
    res.setHeader("Content-Type", "text/csv");
    return res.send("date,type,amount,currency\n");
  }
  if (format === "pdf") {
    return res.status(501).json({ error: "pdf_export_not_implemented" });
  }
  return res.status(400).json({ error: "format must be csv or pdf" });
});

module.exports = router;

