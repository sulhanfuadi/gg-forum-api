class LogoutUserUseCase {
  constructor({ authenticationRepository }) {
    this._authenticationRepository = authenticationRepository;
  }

  // This method orchestrates the user logout process
  /**
   * @param {Object} useCasePayload - The payload containing the refresh token.
   * @param {string} useCasePayload.refreshToken - The refresh token to be deleted.
   * @returns {Promise<void>} - A promise that resolves when the token is successfully deleted.
   * @throws {Error} - If the payload does not contain a valid refresh token.
   */
  async execute(useCasePayload) {
    this._validatePayload(useCasePayload);
    const { refreshToken } = useCasePayload;
    await this._authenticationRepository.checkAvailabilityToken(refreshToken);
    await this._authenticationRepository.deleteToken(refreshToken);
  }

  // This method validates the payload for the logout use case
  /**
   * @param {Object} payload - The payload to validate.
   * @throws {Error} - If the payload does not contain a refresh token or if the refresh token is not a string.
   */
  _validatePayload(payload) {
    const { refreshToken } = payload;
    if (!refreshToken) {
      throw new Error(
        "DELETE_AUTHENTICATION_USE_CASE.NOT_CONTAIN_REFRESH_TOKEN"
      );
    }

    // Check if refreshToken is a string
    if (typeof refreshToken !== "string") {
      throw new Error(
        "DELETE_AUTHENTICATION_USE_CASE.PAYLOAD_NOT_MEET_DATA_TYPE_SPECIFICATION"
      );
    }
  }
}

module.exports = LogoutUserUseCase;
