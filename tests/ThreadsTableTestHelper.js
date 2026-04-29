// Description: A helper module for managing the threads table in tests.

const pool = require("../src/Infrastructures/database/postgres/pool");

const ThreadsTableTestHelper = {
  // Function to add a thread to the database
  /**
   * @param {Object} param0
   * @param {string} param0.id
   * @param {string} param0.title
   * @param {string} param0.body
   * @param {Date} param0.created_at
   * @param {string} param0.user_id
   * @returns {Promise<void>}
   */
  async addThread({
    id = "thread-123",
    title = "Thread helper",
    body = "This is helper thread",
    created_at = new Date("2024-06-13T00:00:00.000Z"),
    user_id = "user-123",
  }) {
    const query = {
      text: "INSERT INTO threads VALUES($1, $2, $3, $4, $5) Returning id, title, user_id",
      values: [id, title, body, created_at, user_id],
    };

    await pool.query(query);
  },

  // Function to get all threads from the database
  /**
   * @returns {Promise<Array>} An array of all threads
   */
  async findThreadById(threadId) {
    const query = {
      text: "SELECT * FROM threads WHERE id = $1",
      values: [threadId],
    };

    const result = await pool.query(query);
    return result.rows;
  },

  // Function to get all threads from the database
  /**
   * @returns {Promise<Array>} An array of all threads
   */
  async cleanTable() {
    await pool.query("DELETE FROM threads WHERE 1=1");
  },
};

module.exports = ThreadsTableTestHelper;
