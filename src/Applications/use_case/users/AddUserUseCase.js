const RegisterUser = require("../../../Domains/users/entities/RegisterUser");

class AddUserUseCase {
  constructor({ userRepository, passwordHash }) {
    this._userRepository = userRepository;
    this._passwordHash = passwordHash;
  }

  // This method orchestrates the addition of a new user
  /**
   * @param {Object} useCasePayload - The payload containing user registration details.
   * @param {string} useCasePayload.username - The username of the user.
   * @param {string} useCasePayload.password - The password of the user.
   * @param {string} useCasePayload.fullname - The full name of the user.
   * @returns {Promise<RegisteredUser>} - A promise that resolves to the registered user.
   */
  async execute(useCasePayload) {
    const registerUser = new RegisterUser(useCasePayload);
    await this._userRepository.verifyAvailableUsername(registerUser.username);
    registerUser.password = await this._passwordHash.hash(
      registerUser.password
    );
    return this._userRepository.addUser(registerUser);
  }
}

module.exports = AddUserUseCase;
