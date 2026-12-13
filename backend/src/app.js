const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const batchRoutes = require("./routes/batchRoutes");
const { errorHandler, notFoundHandler } = require("./middleware/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "coffee-spice-tracker-api" });
});

app.use("/api/auth", authRoutes);
app.use("/api", batchRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
