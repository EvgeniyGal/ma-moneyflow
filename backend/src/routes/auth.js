const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { authRegister, authLogin } = require("../middleware/validators");
const { handleValidationErrors } = require("../middleware/validate");

// const { db } = require("../dist/db/client.cjs"); // use when Drizzle client is compiled

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const SALT_ROUNDS = 10;

router.post("/register", authRegister, handleValidationErrors, async (req, res) => {
  const { email, password } = req.body;

  try {
    const hash = await bcrypt.hash(password, SALT_ROUNDS);

    // TODO: replace with real Drizzle insert using compiled client
    // await db.insert(users).values({ email, passwordHash: hash });

    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error("Register error", err);
    return res.status(500).json({ error: "internal_error" });
  }
});

router.post("/login", authLogin, handleValidationErrors, async (req, res) => {
  const { email, password } = req.body;

  try {
    // TODO: replace with real Drizzle select
    // const user = await db.query.users.findFirst({ where: (u, { eq }) => eq(u.email, email) });
    const user = null;

    if (!user) {
      return res.status(401).json({ error: "invalid_credentials" });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: "invalid_credentials" });
    }

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({ token });
  } catch (err) {
    console.error("Login error", err);
    return res.status(500).json({ error: "internal_error" });
  }
});

module.exports = router;

