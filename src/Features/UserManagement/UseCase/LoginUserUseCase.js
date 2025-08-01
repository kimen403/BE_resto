const UserLogin = require("../Domain/entities/UserLogin");
const NewAuthentication = require("../../Authentication/Domain/entities/NewAuth");

class LoginUserUseCase {
  constructor({
    userRepository,
    authenticationRepository,
    authenticationTokenManager,
    passwordHash,
  }) {
    this._userRepository = userRepository;
    this._authenticationRepository = authenticationRepository;
    this._authenticationTokenManager = authenticationTokenManager;
    this._passwordHash = passwordHash;
  }

  async execute(useCasePayload) {
    const { email, password } = new UserLogin(useCasePayload);
    const encryptedPassword = await this._userRepository.getPasswordByEmail(
      email
    );
    await this._passwordHash.comparePassword(password, encryptedPassword);

    const userData = await this._userRepository.getUserByEmail(email);
    const { id, name, role } = userData;

    const accessToken =
      await this._authenticationTokenManager.createAccessToken({
        email,
        id,
        role,
      });
    const refreshToken =
      await this._authenticationTokenManager.createRefreshToken({
        email,
        id,
        role,
      });

    const newAuthentication = new NewAuthentication({
      accessToken,
      refreshToken,
    });

    await this._authenticationRepository.addToken(
      newAuthentication.refreshToken
    );

    return {
      ...newAuthentication,
      id,
      email,
      name,
      role,
    };
  }
}

module.exports = LoginUserUseCase;
