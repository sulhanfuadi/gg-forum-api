class ThreadRepository {
  // addNewThread is an abstract method that should be implemented by subclasses
  /**
   * @param {Object} thread - The thread to be added.
   * @param {string} ownerId - The ID of the owner of the thread.
   * @throws {Error} If the method is not implemented.
   */
  async addNewThread(thread, ownerId) {
    throw new Error("THREAD_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getAllThread is an abstract method that should be implemented by subclasses
  /**
   * @returns {Promise<Array>} - Returns a promise that resolves to an array of threads.
   * @throws {Error} If the method is not implemented.
   */
  async getAllThread() {
    throw new Error("THREAD_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getThreadById is an abstract method that should be implemented by subclasses
  /**
   * @param {string} threadId - The ID of the thread to retrieve.
   * @returns {Promise<Object>} - Returns a promise that resolves to the thread object.
   * @throws {Error} If the method is not implemented.
   */
  async getThreadById(threadId) {
    throw new Error("THREAD_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // verifyThreadAvailability is an abstract method that should be implemented by subclasses
  /**
   * @param {string} threadId - The ID of the thread to verify.
   * @returns {Promise<void>} - Returns a promise that resolves if the thread is available.
   * @throws {Error} If the method is not implemented.
   */
  async verifyThreadAvailability(threadId) {
    throw new Error("THREAD_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

module.exports = ThreadRepository;
