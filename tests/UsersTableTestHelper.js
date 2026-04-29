// Description: A helper module for managing the users table in tests.

const pool = require("../src/Infrastructures/database/postgres/pool");

const UsersTableTestHelper = {
  // Function to add a user to the database
  /**
   * @param {Object} param0
   * @param {string} param0.id
   * @param {string} param0.username
   * @param {string} param0.password
   * @param {string} param0.fullname
   * @returns {Promise<void>}
   */
  async addUser({
    id = "user-123",
    username = "dicoding",
    password = "secret",
    fullname = "Dicoding Indonesia",
  }) {
    const query = {
      text: "INSERT INTO users VALUES($1, $2, $3, $4)",
      values: [id, username, password, fullname],
    };

    await pool.query(query);
  },

  // Function to get a user by username
  /**
   * @param {string} username
   * @returns {Promise<Array>} An array of users
   */
  async findUsersById(id) {
    const query = {
      text: "SELECT * FROM users WHERE id = $1",
      values: [id],
    };

    const result = await pool.query(query);
    return result.rows;
  },

  // Function to get a user by username
  /**
   * @param {string} username
   * @returns {Promise<Array>} An array of users
   */
  async cleanTable() {
    await pool.query("DELETE FROM users WHERE 1=1");
  },
};

module.exports = UsersTableTestHelper;
