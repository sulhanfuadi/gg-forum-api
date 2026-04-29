class UserRepository {
  // addUser is a method to add a new user
  /**
   * @param {Object} registerUser - The user registration details.
   * @param {string} registerUser.username - The username of the user.
   * @param {string} registerUser.password - The password of the user.
   * @param {string} registerUser.fullname - The full name of the user.
   * @returns {Promise<AddedUser>} - Returns a promise that resolves to an AddedUser object.
   */
  async addUser(registerUser) {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // verifyAvailableUsername is a method to check if a username is available
  /**
   * @param {string} username - The username to check for availability.
   * @returns {Promise<void>} - Returns a promise that resolves if the username is available.
   * @throws {Error} If the username is not available.
   */
  async verifyAvailableUsername(username) {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getPasswordByUsername is a method to retrieve the password by username
  /**
   * @param {string} username - The username to retrieve the password for.
   * @returns {Promise<string>} - Returns a promise that resolves to the user's password.
   * @throws {Error} If the method is not implemented.
   */
  async getPasswordByUsername(username) {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getIdByUsername is a method to retrieve the user ID by username
  /**
   * @param {string} username - The username to retrieve the user ID for.
   * @returns {Promise<string>} - Returns a promise that resolves to the user's ID.
   * @throws {Error} If the method is not implemented.
   */
  async getIdByUsername(username) {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getUserById is a method to retrieve user details by user ID
  /**
   * @param {string} userId - The ID of the user to retrieve.
   * @returns {Promise<UserDetails>} - Returns a promise that resolves to the user's details.
   * @throws {Error} If the method is not implemented.
   */
  async getUserById(userId) {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getOwnProfile is a method to retrieve the profile of the user
  /**
   * @param {string} userId - The ID of the user to retrieve their own profile.
   * @returns {Promise<UserProfile>} - Returns a promise that resolves to the user's profile.
   * @throws {Error} If the method is not implemented.
   */
  async getOwnProfile(userId) {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // verifyUserAvailability is a method to check if a user is available
  /**
   * @param {string} userId - The ID of the user to verify.
   * @returns {Promise<void>} - Returns a promise that resolves if the user is available.
   * @throws {Error} If the user is not available.
   */
  async verifyUserAvailability(userId) {
    throw new Error("USER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

module.exports = UserRepository;
