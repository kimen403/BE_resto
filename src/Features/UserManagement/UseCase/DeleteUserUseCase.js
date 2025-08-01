class DeleteUserUseCase {
  constructor({ userRepository }) {
    this._userRepository = userRepository;
  }

  async execute(userId) {
    // Verify user exists
    await this._userRepository.getUserById(userId);

    return this._userRepository.deleteUser(userId);
  }
}

module.exports = DeleteUserUseCase;
