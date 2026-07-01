/**
 * server.js
 * ---------------------------------------------------------------------------
 * FlashLearn — Application entry point.
 *
 * Run with:
 *   npm install
 *   npm start
 * ---------------------------------------------------------------------------
 */

const path = require("path");
const express = require("express");
const morgan = require("morgan");
const methodOverride = require("method-override");

const logger = require("./utils/logger");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

// Initializes the SQLite DB connection (schema creation + seeding happens
// asynchronously; `ready` resolves once both are complete)
const { ready: dbReady } = require("./database/db");

const pageRoutes = require("./routes/pages");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 3000;

// -----------------------------------------------------------------------
// View engine
// -----------------------------------------------------------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// -----------------------------------------------------------------------
// Core middleware
// -----------------------------------------------------------------------
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// -----------------------------------------------------------------------
// Routes
// -----------------------------------------------------------------------
app.use("/api", apiRoutes);
app.use("/", pageRoutes);

// -----------------------------------------------------------------------
// Error handling (must be registered last)
// -----------------------------------------------------------------------
app.use(notFoundHandler);
app.use(errorHandler);

// -----------------------------------------------------------------------
// Start server (only after the database is ready)
// -----------------------------------------------------------------------
dbReady
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`FlashLearn is running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    logger.error("Failed to initialize the database:", err);
    process.exit(1);
  });

module.exports = app;
