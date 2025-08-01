const UpdateUser = require("../Domain/entities/UpdateUser");

class UpdateUserUseCase {
  constructor({ userRepository, passwordHash }) {
    this._userRepository = userRepository;
    this._passwordHash = passwordHash;
  }

  async execute(userId, useCasePayload) {
    const updateUser = new UpdateUser(useCasePayload);

    // Verify user exists
    await this._userRepository.getUserById(userId);

    // If username is being updated, verify availability
    if (updateUser.username) {
      const currentUser = await this._userRepository.getUserById(userId);
      if (updateUser.username !== currentUser.username) {
        await this._userRepository.verifyAvailableUsername(updateUser.username);
      }
    }

    // If password is being updated, hash it
    if (updateUser.password) {
      updateUser.password = await this._passwordHash.hash(updateUser.password);
    }

    return this._userRepository.updateUser(userId, updateUser);
  }
}

module.exports = UpdateUserUseCase;
