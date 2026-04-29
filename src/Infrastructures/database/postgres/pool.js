// this file is responsible for creating a connection pool to the PostgreSQL database
// and exporting it for use in other parts of the application

const { Pool } = require("pg");

const testConfig = {
  host: process.env.PGHOST_TEST,
  port: process.env.PGPORT_TEST,
  user: process.env.PGUSER_TEST,
  password: process.env.PGPASSWORD_TEST,
  database: process.env.PGDATABASE_TEST,
};

const pool =
  process.env.NODE_ENV === "test" ? new Pool(testConfig) : new Pool();

module.exports = pool;
