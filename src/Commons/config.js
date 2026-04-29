// config file for the application
// this file loads environment variables and exports the configuration object for the application.

const dotenv = require("dotenv");
const path = require("path");

// Load environment variables from .env file based on the environment
if (process.env.NODE_ENV === "test") {
  // Load from .test.env for testing environment
  dotenv.config({
    path: path.resolve(process.cwd(), ".test.env"),
  });
} else {
  dotenv.config();
}

// Configuration object for the application
const config = {
  app: {
    host: process.env.NODE_ENV !== "production" ? "localhost" : "0.0.0.0",
    port: process.env.PORT,
    debug: process.env.NODE_ENV !== "development" ? { request: ["error"] } : {},
  },
  database: {
    host: process.env.PGHOST,
    port: process.env.PGPORT,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
  },
};

module.exports = config;
