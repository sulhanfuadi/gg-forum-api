const NewComment = require("../../../Domains/comments/entities/NewComment");

class AddCommentUseCase {
  constructor({ commentRepository, threadRepository, userRepository }) {
    this._commentRepository = commentRepository;
    this._threadRepository = threadRepository;
    this._userRepository = userRepository;
  }

  // This method executes the use case for adding a comment
  async execute(useCasePayload, useCaseThreadId, useCaseCredential) {
    const { content } = new NewComment(useCasePayload);
    await this._threadRepository.verifyThreadAvailability(useCaseThreadId); // Verify thread availability
    await this._userRepository.verifyUserAvailability(useCaseCredential); // Verify user availability

    return await this._commentRepository.addComment(
      content,
      useCaseThreadId,
      useCaseCredential
    );
  }
}

module.exports = AddCommentUseCase;
