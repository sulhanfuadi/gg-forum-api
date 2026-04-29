class CommentDetails {
  constructor(payload) {
    this._verifyPayload(payload);
    const { id, content, date, username, replies } = payload;
    this.id = id;
    this.content = content;
    this.date = date;
    this.username = username;
    this.replies = replies;
  }

  // This method verifies the payload for the CommentDetails entity
  /**
   * @param {Object} payload - The payload containing comment details.
   * @param {string} payload.id - The ID of the comment.
   * @param {string} payload.content - The content of the comment.
   * @param {string} payload.date - The date of the comment.
   * @param {string} payload.username - The username of the comment owner.
   * @param {Array} payload.replies - The replies to the comment.
   * @throws {Error} If the payload does not contain the required properties or if they are not of the correct type.
   */
  _verifyPayload({ id, content, date, username, replies }) {
    if (!id || !content || !date || !username || !replies) {
      // Check if all required properties are present
      throw new Error("COMMENT_DETAILS.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (
      // Check if the properties are of the correct data type
      typeof id !== "string" ||
      typeof content !== "string" ||
      typeof date !== "string" ||
      typeof username !== "string" ||
      !Array.isArray(replies)
    ) {
      throw new Error("COMMENT_DETAILS.PROPERTY_HAVE_WRONG_DATA_TYPE");
    }
  }
}

module.exports = CommentDetails;
