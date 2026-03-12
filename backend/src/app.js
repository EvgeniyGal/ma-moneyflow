const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const { authLimiter } = require("./middleware/rateLimit");
const authRouter = require("./routes/auth");
const transactionsRouter = require("./routes/transactions");
const filesRouter = require("./routes/files");
const analyticsRouter = require("./routes/analytics");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/auth", authLimiter, authRouter);
app.use("/transactions", transactionsRouter);
app.use("/files", filesRouter);
app.use("/analytics", analyticsRouter);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "moneyflow-backend" });
});

module.exports = app;

