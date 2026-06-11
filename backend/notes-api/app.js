const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const notesRouter = require("./routes/notes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Standard middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Base check endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Notes Management System API is active",
    endpoints: [
      "GET /notes",
      "GET /notes/:id",
      "POST /notes",
      "PUT /notes/:id",
      "DELETE /notes/:id"
    ]
  });
});

// Register routes - support both /notes and /api/notes for robustness
app.use("/notes", notesRouter);
app.use("/api/notes", notesRouter);

// Page Not Found handler
app.use((req, res, next) => {
  const err = new Error(`Not Found - ${req.method} ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;
