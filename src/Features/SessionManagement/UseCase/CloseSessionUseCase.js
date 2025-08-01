class CloseSessionUseCase {
  constructor({ sessionRepository }) {
    this._sessionRepository = sessionRepository;
  }

  async execute(sessionId) {
    if (!sessionId || typeof sessionId !== "number") {
      throw new Error("CLOSE_SESSION.INVALID_SESSION_ID");
    }

    await this._sessionRepository.verifySessionExists(sessionId);
    return this._sessionRepository.closeSession(sessionId);
  }
}

module.exports = CloseSessionUseCase;
