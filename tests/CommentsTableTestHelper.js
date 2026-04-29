// Description: This module provides helper functions to interact with the comments table in a PostgreSQL database for testing purposes.

const pool = require("../src/Infrastructures/database/postgres/pool");

const CommentsTableTestHelper = {
  // Function to add a comment to the database
  /**
   * @param {Object} param0
   * @param {string} param0.id
   * @param {string} param0.content
   * @param {Date} param0.created_at
   * @param {string} param0.user_id
   * @param {string} param0.thread_id
   * @param {boolean} param0.is_delete
   * @returns {Promise<void>}
   */
  async addComment({
    id = "comment-123",
    content = "This is comment",
    created_at = new Date("2024-06-13T00:00:00.000Z"),
    user_id = "user-123",
    thread_id = "thread-123",
    is_delete = false,
  }) {
    const query = {
      text: "INSERT INTO comments VALUES($1, $2, $3, $4, $5, $6) Returning id, content, user_id",
      values: [id, content, created_at, user_id, thread_id, is_delete],
    };

    await pool.query(query);
  },

  // Function to get a comment by its ID
  /**
   * @param {string} commentId
   * @returns {Promise<Array>} An array of comments
   */
  async getCommentById(commentId) {
    const query = {
      text: "SELECT * FROM comments WHERE id = $1",
      values: [commentId],
    };

    const result = await pool.query(query);
    return result.rows;
  },

  // Function to get a comment by user ID
  /**
   * @param {string} userId
   * @returns {Promise<Array>} An array of comments
   */
  async cleanTable() {
    await pool.query("DELETE FROM comments WHERE 1=1");
  },
};

module.exports = CommentsTableTestHelper;
