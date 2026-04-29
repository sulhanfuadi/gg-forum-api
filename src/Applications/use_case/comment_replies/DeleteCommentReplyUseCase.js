const NotFoundError = require("../../../Commons/exceptions/NotFoundError");

class DeleteCommentReplyUseCase {
  constructor({ commentReplyRepository }) {
    this._commentReplyRepository = commentReplyRepository;
  }

  async execute(
    useCaseCommentReplyId,
    useCaseThreadId,
    useCaseCommentId,
    useCaseCredential
  ) {
    // Verify the payload
    await this._commentReplyRepository.verifyCommentReplyAvailability(
      useCaseCommentReplyId
    );

    // Verify the comment in thread availability
    await this._commentReplyRepository.verifyCommentReplyOwner(
      useCaseCommentReplyId,
      useCaseCredential
    );

    // Delete the comment reply
    return await this._commentReplyRepository.deleteCommentReply(
      useCaseCommentReplyId,
      useCaseThreadId,
      useCaseCommentId,
      useCaseCredential
    );
  }
}

module.exports = DeleteCommentReplyUseCase;
