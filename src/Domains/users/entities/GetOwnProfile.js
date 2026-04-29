class GetOwnProfile {
  constructor(payload) {
    this._verifyPayload(payload);

    const { id, username, fullname } = payload;

    this.id = id;
    this.username = username;
    this.fullname = fullname;
  }

  // This method verifies the payload for the GetOwnProfile entity
  /**
   * @param {Object} payload - The payload containing user profile details.
   * @param {string} payload.id - The ID of the user.
   * @param {string} payload.username - The username of the user.
   * @param {string} payload.fullname - The full name of the user.
   * @throws {Error} If the payload does not contain the required properties or if they are not of the correct type.
   */
  _verifyPayload({ id, username, fullname }) {
    if (!id || !username || !fullname) {
      throw new Error("GET_OWN_PROFILE.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (
      typeof id !== "string" ||
      typeof username !== "string" ||
      typeof fullname !== "string"
    ) {
      throw new Error("GET_OWN_PROFILE.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }
  }
}

module.exports = GetOwnProfile;
