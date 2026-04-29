const CommentRepository = require("../../../../Domains/comments/CommentRepository");
const ThreadRepository = require("../../../../Domains/threads/ThreadRepository");
const UserRepository = require("../../../../Domains/users/UserRepository");
const NewCommentReply = require("../../../../Domains/comment_replies/entities/NewCommentReply");
const AddedCommentReply = require("../../../../Domains/comment_replies/entities/AddedCommentReply");
const AddCommentReplyUseCase = require("../AddCommentReplyUseCase");
const CommentReplyRepository = require("../../../../Domains/comment_replies/CommentReplyRepository");

describe("AddCommentReplyUseCase", () => {
  it("should orchestrating the add comment reply", async () => {
    // Arrange
    const useCasePayload = {
      content: "This is comment",
    };

    const useCaseCredential = {
      id: "user-123",
    };

    const useCaseThreadId = {
      id: "thread-123",
    };

    const useCaseCommentId = {
      id: "comment-123",
    };

    const mockAddedCommentReply = new AddedCommentReply({
      id: "reply-123",
      content: useCasePayload.content,
      owner: useCaseCredential.id,
    });

    const mockCommentReplyRepository = new CommentReplyRepository();
    const mockCommentRepository = new CommentRepository();
    const mockThreadRepository = new ThreadRepository();
    const mockUserRepository = new UserRepository();

    mockCommentRepository.verifyCommentInThreadAvailability = jest
      .fn()
      .mockImplementation(() => Promise.resolve(1)); // Return integer instead of object
    mockThreadRepository.verifyThreadAvailability = jest
      .fn()
      .mockImplementation(() => Promise.resolve(1)); // Return integer instead of object
    mockUserRepository.verifyUserAvailability = jest
      .fn()
      .mockImplementation(() => Promise.resolve(1)); // Return integer instead of object
    mockCommentReplyRepository.addCommentReply = jest
      .fn()
      .mockImplementation(() => Promise.resolve(mockAddedCommentReply));

    const addCommentReplyUseCase = new AddCommentReplyUseCase({
      commentReplyRepository: mockCommentReplyRepository,
      commentRepository: mockCommentRepository,
      threadRepository: mockThreadRepository,
      userRepository: mockUserRepository,
    });

    // Action
    const addedComment = await addCommentReplyUseCase.execute(
      useCasePayload,
      useCaseThreadId.id,
      useCaseCommentId.id,
      useCaseCredential.id
    );

    // Assert
    // 1. Verify the output structure matches what we expect
    expect(addedComment).toStrictEqual(
      new AddedCommentReply({
        id: "reply-123",
        content: useCasePayload.content,
        owner: useCaseCredential.id,
      })
    );

    // 2. Verify the NewCommentReply object is created correctly with the right payload
    const expectedNewCommentReply = new NewCommentReply(useCasePayload);
    expect(expectedNewCommentReply.content).toEqual(useCasePayload.content);

    // 3. Verify each method was called with the correct parameters
    expect(mockThreadRepository.verifyThreadAvailability).toHaveBeenCalledWith(
      useCaseThreadId.id
    );
    expect(mockThreadRepository.verifyThreadAvailability).toHaveBeenCalledTimes(
      1
    );

    expect(
      mockCommentRepository.verifyCommentInThreadAvailability
    ).toHaveBeenCalledWith(useCaseCommentId.id, useCaseThreadId.id);
    expect(
      mockCommentRepository.verifyCommentInThreadAvailability
    ).toHaveBeenCalledTimes(1);

    expect(mockUserRepository.verifyUserAvailability).toHaveBeenCalledWith(
      useCaseCredential.id
    );
    expect(mockUserRepository.verifyUserAvailability).toHaveBeenCalledTimes(1);

    expect(mockCommentReplyRepository.addCommentReply).toHaveBeenCalledWith(
      useCasePayload.content,
      useCaseThreadId.id,
      useCaseCommentId.id,
      useCaseCredential.id
    );
    expect(mockCommentReplyRepository.addCommentReply).toHaveBeenCalledTimes(1);
  });
});
