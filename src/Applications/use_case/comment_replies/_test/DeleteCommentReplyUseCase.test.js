const CommentReplyRepository = require("../../../../Domains/comment_replies/CommentReplyRepository");
const OwnerValidator = require("../../../security/OwnerValidator");
const DeleteCommentReplyUseCase = require("../DeleteCommentReplyUseCase");

describe("DeleteCommentReplyUseCase", () => {
  it("should orchestrating the delete comment reply", async () => {
    // Arrange
    const useCaseCommentReplyId = "reply-212";
    const useCaseCommentId = "comment-212";
    const useCaseThreadId = "thread-212";
    const useCaseCredential = "user-212";

    const mockCommentReplyRepository = new CommentReplyRepository();

    mockCommentReplyRepository.verifyCommentReplyAvailability = jest
      .fn()
      .mockImplementation(() => Promise.resolve(1));
    mockCommentReplyRepository.verifyCommentReplyOwner = jest
      .fn()
      .mockImplementation(() => Promise.resolve(1));
    mockCommentReplyRepository.deleteCommentReply = jest
      .fn()
      .mockImplementation(() => Promise.resolve());

    const deleteCommentReplyUseCase = new DeleteCommentReplyUseCase({
      commentReplyRepository: mockCommentReplyRepository,
    });

    // Action
    const result = await deleteCommentReplyUseCase.execute(
      useCaseCommentReplyId,
      useCaseThreadId,
      useCaseCommentId,
      useCaseCredential
    );

    // Assert
    // Verify that the methods were called with the expected parameters
    expect(
      mockCommentReplyRepository.verifyCommentReplyAvailability
    ).toHaveBeenCalledWith(useCaseCommentReplyId);

    expect(
      mockCommentReplyRepository.verifyCommentReplyOwner
    ).toHaveBeenCalledWith(useCaseCommentReplyId, useCaseCredential);

    expect(mockCommentReplyRepository.deleteCommentReply).toHaveBeenCalledWith(
      useCaseCommentReplyId,
      useCaseThreadId,
      useCaseCommentId,
      useCaseCredential
    );

    // Verify that each method is called exactly once
    expect(
      mockCommentReplyRepository.verifyCommentReplyAvailability
    ).toHaveBeenCalledTimes(1);

    expect(
      mockCommentReplyRepository.verifyCommentReplyOwner
    ).toHaveBeenCalledTimes(1);

    expect(mockCommentReplyRepository.deleteCommentReply).toHaveBeenCalledTimes(
      1
    );
  });
});
