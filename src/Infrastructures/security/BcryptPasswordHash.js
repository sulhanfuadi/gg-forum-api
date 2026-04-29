const EncryptionHelper = require("../../Applications/security/PasswordHash");
const AuthenticationError = require("../../Commons/exceptions/AuthenticationError");

class BcryptPasswordHash extends EncryptionHelper {
  constructor(bcrypt, saltRound = 10) {
    super();
    this._bcrypt = bcrypt;
    this._saltRound = saltRound;
  }

  // hash function to hash the password
  /**
   * @param {string} password
   * @returns {Promise<string>} The hashed password
   */
  async hash(password) {
    return this._bcrypt.hash(password, this._saltRound);
  }

  // comparePassword function to compare the plain password with the hashed password
  /**
   * @param {string} password
   * @param {string} hashedPassword
   * @returns {Promise<void>}
   * @throws {AuthenticationError} If the passwords do not match
   */
  async comparePassword(password, hashedPassword) {
    const result = await this._bcrypt.compare(password, hashedPassword);

    if (!result) {
      throw new AuthenticationError("kredensial yang Anda masukkan salah");
    }
  }
}

module.exports = BcryptPasswordHash;
