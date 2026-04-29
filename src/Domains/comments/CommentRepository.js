class CommentRepository {
  // addComment is used to add a new comment to a thread.
  /**
   * @param {string} commentContent - The content of the comment.
   * @param {string} threadId - The ID of the thread to which the comment belongs.
   * @param {string} ownerId - The ID of the user who owns the comment.
   * @returns {Promise<AddedComment>} - Returns a promise that resolves to an AddedComment object.
   */
  async addComment(commentContent, threadId, ownerId) {
    throw new Error("COMMENT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getCommentById is used to retrieve a comment by its ID.
  /**
   * @param {string} commentId - The ID of the comment to retrieve.
   * @returns {Promise<CommentDetails>} - Returns a promise that resolves to a CommentDetails object.
   */
  async getCommentById(commentId) {
    throw new Error("COMMENT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getCommentByUserId is used to retrieve comments made by a specific user.
  /**
   * @param {string} userId - The ID of the user whose comments are to be retrieved.
   * @returns {Promise<CommentDetails[]>} - Returns a promise that resolves to an array of CommentDetails objects.
   */
  async getCommentByUserId(userId) {
    throw new Error("COMMENT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // verifyCommentInThreadAvailability checks if a comment exists in a specific thread.
  /**
   * @param {string} commentId - The ID of the comment to verify.
   * @param {string} threadId - The ID of the thread in which to verify the comment.
   * @returns {Promise<void>} - Returns a promise that resolves if the comment is available in the thread.
   * @throws {Error} If the comment is not available in the thread.
   */
  async verifyCommentInThreadAvailability(commentId, threadId) {
    throw new Error("COMMENT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // verifyCommentOwner checks if a user is the owner of a specific comment.
  /**
   * @param {string} commentId - The ID of the comment to verify.
   * @param {string} ownerId - The ID of the user to verify as the owner.
   * @returns {Promise<void>} - Returns a promise that resolves if the user is the owner of the comment.
   * @throws {Error} If the user is not the owner of the comment.
   */
  async verifyCommentOwner(commentId, ownerId) {
    throw new Error("COMMENT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getCommentByThreadId retrieves all comments associated with a specific thread.
  /**
   * @param {string} threadId - The ID of the thread for which to retrieve comments.
   * @returns {Promise<CommentDetails[]>} - Returns a promise that resolves to an array of CommentDetails objects.
   */
  async getCommentByThreadId(threadId) {
    throw new Error("COMMENT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // deleteComment is used to delete a comment from a thread.
  /**
   * @param {string} commentId - The ID of the comment to delete.
   * @param {string} threadId - The ID of the thread from which to delete the comment.
   * @param {string} ownerId - The ID of the user who owns the comment.
   * @returns {Promise<void>} - Returns a promise that resolves when the comment is deleted.
   */
  async deleteComment(commentId, threadId, ownerId) {
    throw new Error("COMMENT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

module.exports = CommentRepository;
