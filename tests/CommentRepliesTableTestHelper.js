// Description: This module provides helper functions to interact with the comment_replies table in the database for testing purposes.

const pool = require("../src/Infrastructures/database/postgres/pool");

const CommentRepliesTableTestHelper = {
  // Function to add a comment reply to the database
  /**
   * @param {Object} param0
   * @param {string} param0.id
   * @param {string} param0.content
   * @param {Date} param0.created_at
   * @param {string} param0.user_id
   * @param {string} param0.thread_id
   * @param {string} param0.comment_id
   * @param {boolean} param0.is_delete
   * @returns {Promise<void>}
   */
  async addCommentReply({
    id = "reply-123",
    content = "This is reply",
    created_at = new Date(),
    user_id = "user-123",
    thread_id = "thread-123",
    comment_id = "comment-123",
    is_delete = false,
  }) {
    const query = {
      text: "INSERT INTO comment_replies VALUES($1, $2, $3, $4, $5, $6, $7) Returning id, content, user_id",
      values: [
        id,
        content,
        created_at,
        user_id,
        thread_id,
        comment_id,
        is_delete,
      ],
    };

    await pool.query(query);
  },

  // Function to get a comment reply by its ID
  /**
   * @param {string} commentId
   * @returns {Promise<Array>} An array of comment replies
   */
  async getCommentReplyById(commentId) {
    const query = {
      text: "SELECT * FROM comment_replies WHERE id = $1",
      values: [commentId],
    };

    const result = await pool.query(query);
    return result.rows;
  },

  // Function to get a comment reply by user ID
  /**
   * @param {string} userId
   * @returns {Promise<Array>} An array of comment replies
   */
  async cleanTable() {
    await pool.query("DELETE FROM comment_replies WHERE 1=1");
  },
};

module.exports = CommentRepliesTableTestHelper;
