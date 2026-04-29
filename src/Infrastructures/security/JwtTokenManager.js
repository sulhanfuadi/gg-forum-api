const AuthenticationTokenManager = require("../../Applications/security/AuthenticationTokenManager");
const InvariantError = require("../../Commons/exceptions/InvariantError");

class JwtTokenManager extends AuthenticationTokenManager {
  constructor(jwt) {
    super();
    this._jwt = jwt;
  }

  // createAccessToken method to generate an access token
  /**
   * @param {Object} payload
   * @returns {Promise<string>} The generated access token
   */
  async createAccessToken(payload) {
    return this._jwt.generate(payload, process.env.ACCESS_TOKEN_KEY);
  }

  // verifyAccessToken method to verify the validity of an access token
  /**
   * @param {string} token
   * @returns {Promise<void>}
   * @throws {InvariantError} If the access token is invalid
   */
  async createRefreshToken(payload) {
    return this._jwt.generate(payload, process.env.REFRESH_TOKEN_KEY);
  }

  // verifyRefreshToken method to verify the validity of a refresh token
  /**
   * @param {string} token
   * @returns {Promise<void>}
   * @throws {InvariantError} If the refresh token is invalid
   */
  async verifyRefreshToken(token) {
    try {
      const artifacts = this._jwt.decode(token);
      this._jwt.verify(artifacts, process.env.REFRESH_TOKEN_KEY);
    } catch (error) {
      throw new InvariantError("refresh token tidak valid");
    }
  }

  // decodePayload method to decode the payload of a token
  /**
   * @param {string} token
   * @returns {Promise<Object>} The decoded payload of the token
   */
  async decodePayload(token) {
    const artifacts = this._jwt.decode(token);
    return artifacts.decoded.payload;
  }
}

module.exports = JwtTokenManager;
