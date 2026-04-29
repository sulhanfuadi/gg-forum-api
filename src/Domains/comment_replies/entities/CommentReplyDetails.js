class CommentReplyDetails {
  constructor(payload) {
    this._verifyPayload(payload);
    const { id, content, date, username } = payload;
    this.id = id;
    this.content = content;
    this.date = date;
    this.username = username;
  }

  // This method verifies the payload for the CommentReplyDetails entity
  /**
   * @param {Object} payload - The payload containing comment reply details.
   * @param {string} payload.id - The ID of the comment reply.
   * @param {string} payload.content - The content of the comment reply.
   * @param {string} payload.date - The date of the comment reply.
   * @param {string} payload.username - The username of the comment reply owner.
   * @throws {Error} If the payload does not contain the required properties or if they are not of the correct type.
   */
  _verifyPayload({ id, content, date, username }) {
    if (!id || !content || !date || !username) {
      // Check if all required properties are present
      throw new Error("COMMENT_REPLY_DETAILS.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (
      // Check if the properties are of the correct data type
      typeof id !== "string" ||
      typeof content !== "string" ||
      typeof date !== "string" ||
      typeof username !== "string"
    ) {
      throw new Error("COMMENT_REPLY_DETAILS.PROPERTY_HAVE_WRONG_DATA_TYPE");
    }
  }
}

module.exports = CommentReplyDetails;
