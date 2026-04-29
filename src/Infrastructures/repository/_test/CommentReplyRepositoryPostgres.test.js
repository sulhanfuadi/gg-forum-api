const ThreadsTableTestHelper = require("../../../../tests/ThreadsTableTestHelper");
const UsersTableTestHelper = require("../../../../tests/UsersTableTestHelper");
const CommentsTableTestHelper = require("../../../../tests/CommentsTableTestHelper");
const CommentRepliesTableTestHelper = require("../../../../tests/CommentRepliesTableTestHelper");
const pool = require("../../database/postgres/pool");
const NewCommentReply = require("../../../Domains/comment_replies/entities/NewCommentReply");
const CommentReplyRepositoryPostgress = require("../CommentReplyRepositoryPostgres");
const AddedCommentReply = require("../../../Domains/comment_replies/entities/AddedCommentReply");
const InvariantError = require("../../../Commons/exceptions/InvariantError");
const NotFoundError = require("../../../Commons/exceptions/NotFoundError");
const AuthorizationError = require("../../../Commons/exceptions/AuthorizationError");

describe("CommentReplyRepositoryPostgres", () => {
  // Pre-requisite
  const userId = "user-123";
  const threadId = "thread-123";
  const commentId = "comment-123";

  beforeAll(async () => {
    await UsersTableTestHelper.addUser({ id: userId });
    await ThreadsTableTestHelper.addThread({ id: threadId, user_id: userId });
    await CommentsTableTestHelper.addComment({
      id: commentId,
      user_id: userId,
      thread_id: threadId,
    });
  });

  afterEach(async () => {
    await CommentRepliesTableTestHelper.cleanTable();
  });

  afterAll(async () => {
    await CommentsTableTestHelper.cleanTable();
    await UsersTableTestHelper.cleanTable();
    await ThreadsTableTestHelper.cleanTable();
    await pool.end();
  });

  describe("addCommentReply function", () => {
    it("should persist added comment reply", async () => {
      // Arrange
      const newCommentReply = new NewCommentReply({
        content: "This is a reply",
      });

      const fakeIdGenerator = () => "222";
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, fakeIdGenerator);

      // Action
      await commentReplyRepositoryPostgres.addCommentReply(
        newCommentReply.content,
        threadId,
        commentId,
        userId
      );

      // Assert
      const comment = await CommentRepliesTableTestHelper.getCommentReplyById(
        "reply-222"
      );

      expect(comment).toHaveLength(1);
    });

    it("should return added comment reply correctly", async () => {
      // Arrange
      const newCommentReply = new NewCommentReply({
        content: "This is a reply",
      });

      const fakeIdGenerator = () => "222";
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, fakeIdGenerator);

      // Action
      const addedCommentReply =
        await commentReplyRepositoryPostgres.addCommentReply(
          newCommentReply.content,
          threadId,
          commentId,
          userId
        );

      // Assert
      expect(addedCommentReply).toStrictEqual(
        new AddedCommentReply({
          id: "reply-222",
          content: "This is a reply",
          owner: userId,
        })
      );
    });
  });

  describe("getCommentReplyById", () => {
    it("should return undefined when comment not found", async () => {
      // Arrange
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action
      const comment = await commentReplyRepositoryPostgres.getCommentReplyById(
        "wrong-comment"
      );

      // Assert
      expect(comment).toBeUndefined();
    });

    it("should return comment correctly", async () => {
      // Arrange
      await CommentRepliesTableTestHelper.addCommentReply({
        id: "reply-333",
        user_id: userId,
        thread_id: threadId,
        comment_id: commentId,
      });
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action
      const comment = await commentReplyRepositoryPostgres.getCommentReplyById(
        "reply-333"
      );

      // Assert
      expect(comment.id).toStrictEqual("reply-333");
      expect(comment.user_id).toStrictEqual(userId);
      expect(comment.thread_id).toStrictEqual(threadId);
      expect(comment.comment_id).toStrictEqual(commentId);
      expect(comment.is_delete).toStrictEqual(false);
      expect(comment.content).toStrictEqual("This is reply");
      expect(comment.created_at).toBeDefined();
      expect(comment.created_at instanceof Date).toBeTruthy();
    });
  });

  describe("getCommentReplyByCommentId", () => {
    it("should return empty array when comment not found", async () => {
      // Arrange
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action
      const commentReplies =
        await commentReplyRepositoryPostgres.getCommentReplyByCommentId(
          commentId
        );

      // Assert
      expect(Array.isArray(commentReplies)).toBeTruthy();
      expect(commentReplies).toHaveLength(0);
    });

    it("should return comment correctly", async () => {
      // Arrange
      const commentRepliesData = [
        {
          id: "reply-333",
          comment_id: commentId,
          user_id: userId,
          thread_id: threadId,
          content: "This is reply 333",
        },
        {
          id: "reply-222",
          comment_id: commentId,
          user_id: userId,
          thread_id: threadId,
          content: "This is reply 222",
        },
        {
          id: "reply-111",
          comment_id: commentId,
          user_id: userId,
          thread_id: threadId,
          content: "This is reply 111",
        },
      ];

      // Add each comment reply to the database
      await CommentRepliesTableTestHelper.addCommentReply(
        commentRepliesData[0]
      );
      await CommentRepliesTableTestHelper.addCommentReply(
        commentRepliesData[1]
      );
      await CommentRepliesTableTestHelper.addCommentReply(
        commentRepliesData[2]
      );

      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action
      const comments =
        await commentReplyRepositoryPostgres.getCommentReplyByCommentId(
          commentId
        );

      // Assert
      expect(comments).toHaveLength(3);

      // Check that each comment reply has the correct properties
      comments.forEach((comment) => {
        // Verify the comment has all required properties
        expect(comment).toHaveProperty("id");
        expect(comment).toHaveProperty("content");
        expect(comment).toHaveProperty("user_id");
        expect(comment).toHaveProperty("thread_id");
        expect(comment).toHaveProperty("comment_id");
        expect(comment).toHaveProperty("is_delete");
        expect(comment).toHaveProperty("created_at");

        // Verify common property values
        expect(comment.thread_id).toStrictEqual(threadId);
        expect(comment.comment_id).toStrictEqual(commentId);
        expect(comment.user_id).toStrictEqual(userId);
        expect(comment.is_delete).toStrictEqual(false);
        expect(comment.created_at).toBeDefined();
        expect(comment.created_at instanceof Date).toBeTruthy();
      });

      // Verify specific comment ID and content
      const foundIds = comments.map((comment) => comment.id);
      expect(foundIds).toEqual(
        expect.arrayContaining(["reply-333", "reply-222", "reply-111"])
      );

      // Create a map of comments by ID for easier lookup
      const commentMap = {};
      comments.forEach((comment) => {
        commentMap[comment.id] = comment;
      });

      // Verify that each comment has the expected content
      expect(commentMap["reply-333"].content).toStrictEqual(
        "This is reply 333"
      );
      expect(commentMap["reply-222"].content).toStrictEqual(
        "This is reply 222"
      );
      expect(commentMap["reply-111"].content).toStrictEqual(
        "This is reply 111"
      );
    });
  });

  describe("verifyCommentReplyAvailability", () => {
    it("should return NotFoundError when comment reply not found", async () => {
      // Arrange
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action & Assert
      await expect(
        commentReplyRepositoryPostgres.verifyCommentReplyAvailability(
          "wrong-reply"
        )
      ).rejects.toThrow(NotFoundError);
    });

    it("should not throw NotFoundError when comment reply found", async () => {
      // Arrange
      await CommentRepliesTableTestHelper.addCommentReply({
        id: "reply-333",
        user_id: userId,
        thread_id: threadId,
        comment_id: commentId,
      });

      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action
      const result =
        await commentReplyRepositoryPostgres.verifyCommentReplyAvailability(
          "reply-333"
        );

      // Assert
      expect(result).toBeDefined();
      expect(result).toBeTruthy();
      expect(result).toBe(1); // This matches the actual implementation return value

      // Also keep the existing assertion that it doesn't throw
      await expect(
        commentReplyRepositoryPostgres.verifyCommentReplyAvailability(
          "reply-333"
        )
      ).resolves.not.toThrow(NotFoundError);
    });
  });

  describe("verifyCommentReplyOwner", () => {
    it("should return AuthorizationError when comment reply not found", async () => {
      // Arrange
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action & Assert
      await expect(
        commentReplyRepositoryPostgres.verifyCommentReplyOwner(
          "wrong-reply",
          userId
        )
      ).rejects.toThrow(AuthorizationError);
    });

    it("should not return AuthorizationError when comment found", async () => {
      // Arrange
      await CommentRepliesTableTestHelper.addCommentReply({
        id: "reply-333",
        user_id: userId,
        thread_id: threadId,
        comment_id: commentId,
      });
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action
      const result =
        await commentReplyRepositoryPostgres.verifyCommentReplyOwner(
          "reply-333",
          userId
        );

      // Assert
      expect(result).toBeDefined();
      // Add more specific assertions based on your implementation:
      // If it returns a count:
      expect(result).toEqual(1);
      // If it returns boolean:
      expect(result).toBeTruthy();

      // Keep existing assertion
      await expect(
        commentReplyRepositoryPostgres.verifyCommentReplyOwner(
          "reply-333",
          userId
        )
      ).resolves.not.toThrow(AuthorizationError);
    });
  });

  describe("deleteComment", () => {
    it("should delete comment correctly and persist comment", async () => {
      // Arrange
      await CommentRepliesTableTestHelper.addCommentReply({
        id: "reply-333",
        user_id: userId,
        thread_id: threadId,
        comment_id: commentId,
        is_delete: false,
      });
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action
      await commentReplyRepositoryPostgres.deleteCommentReply(
        "reply-333",
        threadId,
        commentId,
        userId
      );
      const deletedCommentReply =
        await CommentRepliesTableTestHelper.getCommentReplyById("reply-333");

      // Assert
      expect(deletedCommentReply).toHaveLength(1);
      expect(deletedCommentReply[0].is_delete).toStrictEqual(true);
    });

    it("should return InvariantError when failed to delete comment", async () => {
      // Arrange
      const commentReplyRepositoryPostgres =
        new CommentReplyRepositoryPostgress(pool, {});

      // Action & Assert
      await expect(
        commentReplyRepositoryPostgres.deleteCommentReply(
          "reply-333",
          "thread-121",
          "comment-111",
          "user-123"
        )
      ).rejects.toThrow(InvariantError);
    });
  });
});
