const NewThread = require("../../../Domains/threads/entities/NewThread");

class AddThreadUseCase {
  constructor({ threadRepository }) {
    this._threadRepository = threadRepository;
  }

  // This method executes the use case for adding a new thread
  async execute(useCasePayload, useCaseCredential) {
    const newThread = new NewThread(useCasePayload);

    return await this._threadRepository.addNewThread(
      newThread,
      useCaseCredential
    );
  }
}

module.exports = AddThreadUseCase;
