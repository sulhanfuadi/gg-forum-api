class ThreadDetails {
  constructor(payload) {
    this._verifyPayload(payload);
    const { id, title, body, date, username, comments } = payload;
    this.id = id;
    this.title = title;
    this.body = body;
    this.date = date;
    this.username = username;
    this.comments = comments;
  }

  // This method verifies the payload for the ThreadDetails entity
  /**
   * @param {Object} payload - The payload containing thread details.
   * @param {string} payload.id - The ID of the thread.
   * @param {string} payload.title - The title of the thread.
   * @param {string} payload.body - The body of the thread.
   * @param {string} payload.date - The date of the thread.
   * @param {string} payload.username - The username of the thread owner.
   * @param {Array} payload.comments - The comments on the thread.
   * @throws {Error} If the payload does not contain the required properties or if they are not of the correct type.
   */
  _verifyPayload({ id, title, body, date, username, comments }) {
    if (!id || !title || !body || !date || !username || !comments) {
      throw new Error("THREAD_DETAILS.NOT_CONTAIN_NEEDED_PROPERTY");
    }
    if (
      typeof id !== "string" ||
      typeof title !== "string" ||
      typeof body !== "string" ||
      typeof date !== "string" ||
      typeof username !== "string" ||
      !Array.isArray(comments)
    ) {
      throw new Error("THREAD_DETAILS.PROPERTY_HAVE_WRONG_DATA_TYPE");
    }
  }
}

module.exports = ThreadDetails;
