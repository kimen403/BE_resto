const CreateSession = require("../Domain/entities/CreateSession");

class CreateSessionUseCase {
  constructor({ sessionRepository }) {
    this._sessionRepository = sessionRepository;
  }

  async execute(useCasePayload) {
    const createSession = new CreateSession(useCasePayload);

    // Check if there's already an active session for this table
    const existingSession =
      await this._sessionRepository.getActiveSessionByTableCode(
        createSession.table_code
      );
    if (existingSession) {
      throw new Error("SESSION_ALREADY_ACTIVE_FOR_TABLE");
    }

    return this._sessionRepository.createSession(createSession);
  }
}

module.exports = CreateSessionUseCase;
