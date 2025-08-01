class GetUsersUseCase {
  constructor({ userRepository }) {
    this._userRepository = userRepository;
  }

  async execute() {
    return this._userRepository.getUsers();
  }
}

module.exports = GetUsersUseCase;
