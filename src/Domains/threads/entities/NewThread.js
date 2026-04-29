class NewThread {
  constructor(payload) {
    this._verifyPayload(payload);

    const { title, body } = payload;
    this.title = title;
    this.body = body;
  }

  // This method verifies the payload for the NewThread entity
  /**
   * @param {Object} payload - The payload containing thread details.
   * @param {string} payload.title - The title of the thread.
   * @param {string} payload.body - The body of the thread.
   * @throws {Error} If the payload does not contain the required properties or if they are not of the correct type.
   */
  _verifyPayload({ title, body }) {
    if (!title || !body) {
      throw new Error("NEW_THREAD.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (typeof title !== "string" || typeof body !== "string") {
      throw new Error("NEW_THREAD.PROPERTY_HAVE_WRONG_DATA_TYPE");
    }

    if (title.length > 50) {
      throw new Error("NEW_THREAD.TITLE_EXCEED_CHAR_LIMIT");
    }
  }
}

module.exports = NewThread;
