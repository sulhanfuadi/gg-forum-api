class GetThreads {
  constructor(payload) {
    this._verifyPayload(payload);
    this.threads = payload.map(({ id, title, body, date, username }) => ({
      id,
      title,
      body,
      date,
      username,
    }));
  }

  // This method verifies the payload for the GetThreads entity
  /**
   * @param {Array} payload - The payload containing thread details.
   * @throws {Error} If the payload does not contain the required properties or if they are not of the correct type.
   */
  _verifyPayload(payload) {
    if (!Array.isArray(payload)) {
      // Check if payload is an array
      throw new Error("GET_THREADS.PROPERTY_HAVE_WRONG_DATA_TYPE");
    }

    // Check if each thread in the payload has the required properties
    payload.forEach(({ id, title, body, date, username }) => {
      if (!id || !title || !body || !date || !username) {
        throw new Error("GET_THREADS.NOT_CONTAIN_NEEDED_PROPERTY");
      }

      if (
        typeof id !== "string" ||
        typeof title !== "string" ||
        typeof body !== "string" ||
        typeof date !== "string" ||
        typeof username !== "string"
      ) {
        throw new Error("GET_THREADS.PROPERTY_HAVE_WRONG_DATA_TYPE");
      }
    });
  }
}

module.exports = GetThreads;
