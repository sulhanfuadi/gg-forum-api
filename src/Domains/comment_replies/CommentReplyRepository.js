class CommentReplyRepository {
  // addCommentReply is a method to add a comment reply
  /**
   * @param {string} commentReplyContent - The content of the comment reply.
   * @param {string} threadId - The ID of the thread to which the comment belongs.
   * @param {string} commentId - The ID of the comment to which the reply is made.
   * @param {string} ownerId - The ID of the user who owns the comment reply.
   * @returns {Promise<AddedCommentReply>} - Returns a promise that resolves to an AddedCommentReply object.
   */
  async addCommentReply(commentReplyContent, threadId, commentId, ownerId) {
    throw new Error("COMMENT_REPLY_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getCommentReplyById is a method to get a comment reply by its ID
  /**
   * @param {string} commentReplyId - The ID of the comment reply to retrieve.
   * @returns {Promise<CommentReplyDetails>} - Returns a promise that resolves to a CommentReplyDetails object.
   */
  async getCommentReplyById(commentReplyId) {
    throw new Error("COMMENT_REPLY_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // verifyCommentReplyAvailability is a method to check if a comment reply is available
  /**
   * @param {string} commentReplyId - The ID of the comment reply to verify.
   * @returns {Promise<void>} - Returns a promise that resolves if the comment reply is available.
   * @throws {Error} If the comment reply is not available.
   */
  async verifyCommentReplyAvailability(commentReplyId) {
    throw new Error("COMMENT_REPLY_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // verifyCommentReplyOwner is a method to verify the owner of a comment reply
  /**
   * @param {string} commentReplyId - The ID of the comment reply to verify.
   * @param {string} ownerId - The ID of the owner to verify against.
   * @returns {Promise<void>} - Returns a promise that resolves if the owner is verified.
   * @throws {Error} If the owner does not match.
   */
  async verifyCommentReplyOwner(commentReplyId, ownerId) {
    throw new Error("COMMENT_REPLY_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // getCommentReplyByCommentId is a method to get all comment replies by comment ID
  /**
   * @param {string} commentId - The ID of the comment for which to retrieve replies.
   * @returns {Promise<CommentReplyDetails[]>} - Returns a promise that resolves to an array of CommentReplyDetails objects.
   */
  async getCommentReplyByCommentId(commentId) {
    throw new Error("COMMENT_REPLY_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  // deleteCommentReply is a method to delete a comment reply
  /**
   * @param {string} commentReplyId - The ID of the comment reply to delete.
   * @param {string} threadId - The ID of the thread to which the comment belongs.
   * @param {string} commentId - The ID of the comment to which the reply is made.
   * @param {string} ownerId - The ID of the user who owns the comment reply.
   * @returns {Promise<void>} - Returns a promise that resolves when the comment reply is deleted.
   */
  async deleteCommentReply(commentReplyId, threadId, commentId, ownerId) {
    throw new Error("COMMENT_REPLY_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

module.exports = CommentReplyRepository;
