class EndSessionUseCase {
  constructor({ sessionRepository }) {
    this._sessionRepository = sessionRepository;
  }

  async execute(sessionId) {
    // Verify session exists
    await this._sessionRepository.getSessionById(sessionId);

    return this._sessionRepository.endSession(sessionId);
  }
}

module.exports = EndSessionUseCase;
