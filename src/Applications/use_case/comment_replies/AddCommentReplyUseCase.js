const InvariantError = require("../../../Commons/exceptions/InvariantError");
const NotFoundError = require("../../../Commons/exceptions/NotFoundError");
const NewCommentReply = require("../../../Domains/comment_replies/entities/NewCommentReply");

class AddCommentReplyUseCase {
  constructor({
    commentReplyRepository,
    commentRepository,
    threadRepository,
    userRepository,
  }) {
    this._commentReplyRepository = commentReplyRepository;
    this._commentRepository = commentRepository;
    this._threadRepository = threadRepository;
    this._userRepository = userRepository;
  }

  // This method executes the use case for adding a comment reply
  async execute(
    useCasePayload,
    useCaseThreadId,
    useCaseCommentId,
    useCaseCredential
  ) {
    const { content } = new NewCommentReply(useCasePayload);

    // Verify content
    await this._commentRepository.verifyCommentInThreadAvailability(
      useCaseCommentId,
      useCaseThreadId
    );

    // Verify thread availability
    await this._threadRepository.verifyThreadAvailability(useCaseThreadId);

    await this._userRepository.verifyUserAvailability(useCaseCredential);

    return await this._commentReplyRepository.addCommentReply(
      content,
      useCaseThreadId,
      useCaseCommentId,
      useCaseCredential
    );
  }
}

module.exports = AddCommentReplyUseCase;
