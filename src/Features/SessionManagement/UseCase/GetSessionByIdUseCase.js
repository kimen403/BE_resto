class GetSessionByIdUseCase {
  constructor({ sessionRepository }) {
    this._sessionRepository = sessionRepository;
  }

  async execute(sessionId) {
    return this._sessionRepository.getSessionById(sessionId);
  }
}

module.exports = GetSessionByIdUseCase;
