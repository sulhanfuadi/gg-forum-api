class AddedComment {
  constructor(payload) {
    this._verifyPayload(payload);

    const { id, content, owner } = payload;

    this.id = id;
    this.content = content;
    this.owner = owner;
  }

  // This method verifies the payload for the AddedComment entity
  /**
   * @param {Object} payload - The payload containing comment details.
   * @param {string} payload.id - The ID of the comment.
   * @param {string} payload.content - The content of the comment.
   * @param {string} payload.owner - The owner of the comment.
   * @throws {Error} If the payload does not contain the required properties or if they are not of the correct type.
   */
  _verifyPayload({ id, content, owner }) {
    if (!id || !content || !owner) {
      // Check if all required properties are present
      throw new Error("ADDED_COMMENT.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (
      // Check if the properties are of the correct data type
      (typeof id !== "string" || typeof content !== "string",
      typeof owner !== "string")
    ) {
      throw new Error("ADDED_COMMENT.PROPERTY_NOT_MEET_DATA_TYPE_NEEDED");
    }
  }
}

module.exports = AddedComment;
