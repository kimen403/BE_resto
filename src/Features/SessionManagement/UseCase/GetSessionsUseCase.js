class GetSessionsUseCase {
  constructor({ sessionRepository }) {
    this._sessionRepository = sessionRepository;
  }

  async execute() {
    return this._sessionRepository.getSessions();
  }
}

module.exports = GetSessionsUseCase;
