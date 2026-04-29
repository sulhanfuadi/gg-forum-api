class DeleteCommentUseCase {
  constructor({ threadRepository, commentRepository }) {
    this._threadRepository = threadRepository;
    this._commentRepository = commentRepository;
  }

  // This method executes the use case for deleting a comment
  async execute(useCaseCommentId, useCaseThreadId, useCaseCredential) {
    await this._threadRepository.verifyThreadAvailability(useCaseThreadId);

    await this._commentRepository.verifyCommentInThreadAvailability(
      useCaseCommentId,
      useCaseThreadId
    );

    await this._commentRepository.verifyCommentOwner(
      useCaseCommentId,
      useCaseCredential
    );

    return await this._commentRepository.deleteComment(
      useCaseCommentId,
      useCaseThreadId,
      useCaseCredential
    );
  }
}

module.exports = DeleteCommentUseCase;
