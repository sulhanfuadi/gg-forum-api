const InvariantError = require("../../../Commons/exceptions/InvariantError");

class GetUserUseCase {
  constructor({ userRepository }) {
    this._userRepository = userRepository;
  }

  // This method executes the use case for getting the own profile of a user
  /**
   * @param {string} userId - The ID of the user to retrieve their own profile.
   * @returns {Promise<Object>} - The user's own profile data.
   * @throws {InvariantError} - If the user does not exist.
   */
  async execute(userId) {
    return await this._userRepository.getOwnProfile(userId);
  }
}

module.exports = GetUserUseCase;
