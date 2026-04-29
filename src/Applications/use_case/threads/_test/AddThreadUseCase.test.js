const ThreadRepository = require("../../../../Domains/threads/ThreadRepository");
const AddedThread = require("../../../../Domains/threads/entities/AddedThread");
const NewThread = require("../../../../Domains/threads/entities/NewThread");
const AddThreadUseCase = require("../AddThreadUseCase");

describe("AddThreadUseCase", () => {
  it("should orchestrate the add thread action correctly", async () => {
    // Arrange
    const useCasePayload = {
      title: "Title for thread",
      body: "This is body for thread",
    };

    const useCaseCredential = {
      id: "user-123",
    };

    const mockAddedThread = new AddedThread({
      id: "thread-123",
      title: "Title for thread",
      owner: "user-123",
    });

    const mockThreadRepository = new ThreadRepository();

    // Mock the implementation of repository methods
    mockThreadRepository.addNewThread = jest
      .fn()
      .mockImplementation(() => Promise.resolve(mockAddedThread));

    // Create the use case instance with our mocked dependencies
    const addThreadUseCase = new AddThreadUseCase({
      threadRepository: mockThreadRepository,
    });

    // Action
    const addedThread = await addThreadUseCase.execute(
      useCasePayload,
      useCaseCredential
    );

    // Assert
    // 1. Verify the output structure matches what we expect
    expect(addedThread).toStrictEqual(
      new AddedThread({
        id: "thread-123",
        title: "Title for thread",
        owner: "user-123",
      })
    );

    // 2. Verify the NewThread object is created correctly with the right payload
    const expectedNewThread = new NewThread(useCasePayload);
    expect(expectedNewThread.title).toEqual(useCasePayload.title);
    expect(expectedNewThread.body).toEqual(useCasePayload.body);

    // 3. Verify that addNewThread is called with exactly the right parameters
    expect(mockThreadRepository.addNewThread).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.any(String),
        body: expect.any(String),
      }),
      useCaseCredential
    );

    // 4. Verify that addNewThread is called exactly once
    expect(mockThreadRepository.addNewThread).toHaveBeenCalledTimes(1);

    // 5. Explicitly verify the data passed to addNewThread
    const [actualNewThread, actualCredential] =
      mockThreadRepository.addNewThread.mock.calls[0];
    expect(actualNewThread).toBeInstanceOf(NewThread);
    expect(actualNewThread.title).toEqual(useCasePayload.title);
    expect(actualNewThread.body).toEqual(useCasePayload.body);
    expect(actualCredential).toEqual(useCaseCredential);
  });
});
