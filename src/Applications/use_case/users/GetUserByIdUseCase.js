const InvariantError = require("../../../Commons/exceptions/InvariantError");

class GetUserUseCase {
  constructor({ userRepository }) {
    this._userRepository = userRepository;
  }

  // This method executes the use case for getting a user by ID
  /**
   * @param {string} userId - The ID of the user to retrieve.
   * @returns {Promise<Object>} - The user data.
   * @throws {InvariantError} - If the user does not exist.
   */
  async execute(userId) {
    return await this._userRepository.getUserById(userId);
  }
}

module.exports = GetUserUseCase;
