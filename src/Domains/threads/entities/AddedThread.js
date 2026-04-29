class AddedThread {
  constructor(payload) {
    this._verifyPayload(payload);

    const { id, title, owner } = payload;

    this.id = id;
    this.title = title;
    this.owner = owner;
  }
  // This method verifies the payload for the AddedThread entity
  /**
   * @param {Object} payload - The payload containing thread details.
   * @param {string} payload.id - The ID of the thread.
   * @param {string} payload.title - The title of the thread.
   * @param {string} payload.owner - The owner of the thread.
   * @throws {Error} If the payload does not contain the required properties or if they are not of the correct type.
   */
  _verifyPayload({ id, title, owner }) {
    if (!id || !title || !owner) {
      // Check if all required properties are present
      throw new Error("ADDED_THREAD.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (
      // Check if the properties are of the correct data type
      (typeof id !== "string" || typeof title !== "string",
      typeof owner !== "string")
    ) {
      throw new Error("ADDED_THREAD.PROPERTY_NOT_MEET_DATA_TYPE_NEEDED");
    }
  }
}

module.exports = AddedThread;
