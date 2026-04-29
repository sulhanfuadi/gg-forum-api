const NotFoundError = require("../../Commons/exceptions/NotFoundError");
const ThreadRepository = require("../../Domains/threads/ThreadRepository");
const AddedThread = require("../../Domains/threads/entities/AddedThread");

class ThreadRepositoryPostgres extends ThreadRepository {
  constructor(pool, idGenerator) {
    super();
    this._pool = pool;
    this._idGenerator = idGenerator;
  }

  // addNewThread function to insert a new thread into the database
  /**
   *
   * @param {Object} thread
   * @param {string} ownerId
   * @returns {Promise<AddedThread>}
   */
  async addNewThread(thread, ownerId) {
    const { title, body } = thread;
    const id = `thread-${this._idGenerator()}`;
    const time = new Date();

    const query = {
      text: "INSERT INTO threads VALUES($1, $2, $3, $4, $5) Returning id, title, user_id",
      values: [id, title, body, time, ownerId],
    };

    const result = await this._pool.query(query);

    return new AddedThread({
      id: result.rows[0].id,
      title: result.rows[0].title,
      owner: result.rows[0].user_id,
    });
  }

  // getAllThread function to retrieve all threads from the database
  /**
   *
   * @returns {Promise<Array>} An array of all threads
   */
  async getAllThread() {
    const query = {
      text: "SELECT * FROM threads",
    };

    const result = await this._pool.query(query);
    return result.rows;
  }

  // getThreadById function to retrieve a thread by its ID
  /**
   *
   * @param {string} threadId
   * @returns {Promise<Object>} The thread object
   * @throws {NotFoundError} If the thread is not found
   */
  async getThreadById(threadId) {
    const query = {
      text: "SELECT * FROM threads WHERE id = $1",
      values: [threadId],
    };

    const result = await this._pool.query(query);
    const thread = result.rows[0];

    if (!thread) {
      throw new NotFoundError("thread not found");
    }

    return thread;
  }

  // verifyThreadAvailability function to check if a thread exists in the database
  /**
   *
   * @param {string} threadId
   * @returns {Promise<number>} The number of rows found
   * @throws {NotFoundError} If the thread is not found
   */
  async verifyThreadAvailability(threadId) {
    const query = {
      text: "SELECT 1 FROM threads WHERE id = $1",
      values: [threadId],
    };

    const { rowCount } = await this._pool.query(query);

    if (!rowCount) {
      throw new NotFoundError("thread not found");
    }

    return rowCount;
  }
}

module.exports = ThreadRepositoryPostgres;
