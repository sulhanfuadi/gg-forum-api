class NewComment {
  constructor(payload) {
    this._verifyPayload(payload);

    const { content } = payload;
    this.content = content;
  }

  // This method verifies the payload for the NewComment entity
  /**
   * @param {Object} payload - The payload containing comment details.
   * @param {string} payload.content - The content of the comment.
   * @throws {Error} If the payload does not contain the required properties or if they are not of the correct type.
   */
  _verifyPayload({ content }) {
    if (!content) {
      // Check if the content property is present
      throw new Error("NEW_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (typeof content !== "string") {
      // Check if content is a string
      throw new Error("NEW_COMMENT.PROPERTY_HAVE_WRONG_DATA_TYPE");
    }

    if (content.trim().length === 0) {
      // Check if content is not an empty string
      throw new Error("NEW_COMMENT.CANNOT_BE_EMPTY_STRING");
    }
  }
}

module.exports = NewComment;
