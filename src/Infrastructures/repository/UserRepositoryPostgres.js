const InvariantError = require("../../Commons/exceptions/InvariantError");
const RegisteredUser = require("../../Domains/users/entities/RegisteredUser");
const UserRepository = require("../../Domains/users/UserRepository");

class UserRepositoryPostgres extends UserRepository {
  constructor(pool, idGenerator) {
    super();
    this._pool = pool;
    this._idGenerator = idGenerator;
  }

  // verifyAvailableEmail is used to check if the email is already registered
  /**
   *
   * @param {string} username
   * @returns {Promise<void>}
   * @throws {InvariantError} If the username is already taken
   */
  async verifyAvailableUsername(username) {
    const query = {
      text: "SELECT username FROM users WHERE username = $1",
      values: [username],
    };

    const result = await this._pool.query(query);

    if (result.rowCount) {
      throw new InvariantError("username tidak tersedia");
    }
  }

  // addUser is used to insert a new user into the database
  /**
   *
   * @param {Object} registerUser
   * @param {string} registerUser.username
   * @param {string} registerUser.password
   * @param {string} registerUser.fullname
   * @returns {Promise<RegisteredUser>}
   */
  async addUser(registerUser) {
    const { username, password, fullname } = registerUser;
    const id = `user-${this._idGenerator()}`;

    const query = {
      text: "INSERT INTO users VALUES($1, $2, $3, $4) RETURNING id, username, fullname",
      values: [id, username, password, fullname],
    };

    const result = await this._pool.query(query);

    return new RegisteredUser({ ...result.rows[0] });
  }

  // getPasswordByUsername is used to retrieve the password of a user by their username
  /**
   *
   * @param {string} username
   * @returns {Promise<string>} The password of the user
   * @throws {InvariantError} If the username is not found
   */
  async getPasswordByUsername(username) {
    const query = {
      text: "SELECT password FROM users WHERE username = $1",
      values: [username],
    };

    const result = await this._pool.query(query);

    if (!result.rowCount) {
      throw new InvariantError("username tidak ditemukan");
    }

    return result.rows[0].password;
  }

  // getIdByUsername is used to retrieve the user ID by their username
  /**
   *
   * @param {string} username
   * @returns {Promise<string>} The ID of the user
   * @throws {InvariantError} If the username is not found
   */
  async getIdByUsername(username) {
    const query = {
      text: "SELECT id FROM users WHERE username = $1",
      values: [username],
    };

    const result = await this._pool.query(query);

    if (!result.rowCount) {
      throw new InvariantError("user tidak ditemukan");
    }

    const { id } = result.rows[0];

    return id;
  }

  // getUserById is used to retrieve a user by their ID
  /**
   *
   * @param {string} userId
   * @returns {Promise<Object>} The user object
   * @throws {InvariantError} If the user is not found
   */
  async getUserById(userId) {
    const query = {
      text: "SELECT id, username, fullname FROM users WHERE id = $1",
      values: [userId],
    };

    const result = await this._pool.query(query);
    const user = result.rows[0];

    if (!user) {
      throw new InvariantError("user not found");
    }

    return user;
  }

  // getOwnProfile is used to retrieve the profile of the user
  /**
   *
   * @param {string} userId
   * @returns {Promise<Object>} The user's profile object
   * @throws {InvariantError} If the user is not found
   */
  async getOwnProfile(userId) {
    const query = {
      text: "SELECT id, username, fullname FROM users WHERE id = $1",
      values: [userId],
    };

    const result = await this._pool.query(query);
    const user = result.rows[0];

    if (!user) {
      throw new InvariantError("user not found");
    }

    return user;
  }

  // verifyUserAvailability is used to check if a user exists in the database
  /**
   *
   * @param {string} userId
   * @returns {Promise<number>} The number of rows found
   * @throws {InvariantError} If the user is not found
   */
  async verifyUserAvailability(userId) {
    const query = {
      text: "SELECT 1 FROM users WHERE id = $1",
      values: [userId],
    };

    const { rowCount } = await this._pool.query(query);

    if (!rowCount) {
      throw new InvariantError("user not found");
    }

    return rowCount;
  }
}

module.exports = UserRepositoryPostgres;
