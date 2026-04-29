class UserLogin {
  constructor(payload) {
    this._verifyPayload(payload);

    // Store properties
    const { username, id, password } = payload;
    this.username = username;

    // Only set these if they exist
    if (id) this.id = id;
    if (password) this.password = password;
  }

  /**
   *
   * @param {*} payload
   */
  _verifyPayload(payload) {
    const { username, id, password } = payload;

    // Make sure we have either id (for token) or password (for login)
    if (!username || (!id && !password)) {
      throw new Error("USER_LOGIN.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    // Validate types
    if (typeof username !== "string") {
      throw new Error("USER_LOGIN.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (id && typeof id !== "string") {
      throw new Error("USER_LOGIN.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (password && typeof password !== "string") {
      throw new Error("USER_LOGIN.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }
  }
}

module.exports = UserLogin;
