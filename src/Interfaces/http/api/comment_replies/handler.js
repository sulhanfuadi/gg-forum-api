const AddCommentReplyUseCase = require("../../../../Applications/use_case/comment_replies/AddCommentReplyUseCase");
const DeleteCommentReplyUseCase = require("../../../../Applications/use_case/comment_replies/DeleteCommentReplyUseCase");

class CommentReplyHandler {
  constructor(container) {
    this._container = container;
    this.postCommentReplyHandler = this.postCommentReplyHandler.bind(this);
    this.deleteCommentReplyHandler = this.deleteCommentReplyHandler.bind(this);
  }

  // postCommentReplyHandler method to handle adding a comment reply
  /**
   * @param {Object} request - The request object containing the comment reply data
   * @param {Object} h - The response toolkit
   * @returns {Promise<Object>} The response containing the added comment reply
   */
  async postCommentReplyHandler(request, h) {
    const addCommentReplyUseCase = this._container.getInstance(
      AddCommentReplyUseCase.name
    );
    const { id: ownerId } = request.auth.credentials;
    const { threadId, commentId } = request.params;
    const addedCommentReply = await addCommentReplyUseCase.execute(
      request.payload,
      threadId,
      commentId,
      ownerId
    );

    const response = h.response({
      status: "success",
      data: {
        addedReply: addedCommentReply,
      },
    });
    response.code(201);
    return response;
  }

  // deleteCommentReplyHandler method to handle deleting a comment reply
  /**
   * @param {Object} request - The request object containing the comment reply ID
   * @param {Object} h - The response toolkit
   * @returns {Promise<Object>} The response indicating success
   */
  async deleteCommentReplyHandler(request, h) {
    const deleteCommentReplyUseCase = this._container.getInstance(
      DeleteCommentReplyUseCase.name
    );
    const { id: creadentialId } = request.auth.credentials;
    const { threadId, commentId, commentReplyId } = request.params;

    await deleteCommentReplyUseCase.execute(
      commentReplyId,
      threadId,
      commentId,
      creadentialId
    );

    return {
      status: "success",
    };
  }
}

module.exports = CommentReplyHandler;
