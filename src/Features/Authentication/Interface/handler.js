const autoBind = require("auto-bind");
const LoginUserUseCase = require("../../UserManagement/UseCase/LoginUserUseCase");
const RefreshAuthenticationUseCase = require("../UseCase/RefreshAuthenticationUseCase");
const LogoutUserUseCase = require("../../UserManagement/UseCase/LogoutUserUseCase");

class AuthenticationsHandler {
  constructor(container) {
    this._container = container;

    autoBind(this);
  }

  async postAuthenticationHandler(request, h) {
    //console.log(request.payload);
    const loginUserUseCase = this._container.getInstance(LoginUserUseCase.name);
    const { accessToken, refreshToken, role, name, id, email } =
      await loginUserUseCase.execute(request.payload);
    const response = h.response({
      access_token: accessToken,
      refresh_token: refreshToken,
      token_type: "Bearer",
      expires_in: 3600,
      user: {
        id,
        email,
        name,
        role,
      },
    });
    response.code(200);
    return response;
  }

  async putAuthenticationHandler(request) {
    const refreshAuthenticationUseCase = this._container.getInstance(
      RefreshAuthenticationUseCase.name
    );
    const accessToken = await refreshAuthenticationUseCase.execute(
      request.payload
    );

    return {
      access_token: accessToken,
      token_type: "Bearer",
      expires_in: 3600,
    };
  }

  async deleteAuthenticationHandler(request) {
    const logoutUserUseCase = this._container.getInstance(
      LogoutUserUseCase.name
    );
    await logoutUserUseCase.execute(request.payload);
    return {
      message: "Successfully logged out",
    };
  }

  async getUserProfileHandler(request) {
    const { id } = request.auth.credentials;
    // Get user info from database
    const userRepository = this._container.getInstance("UserRepository");
    const user = await userRepository.getUserById(id);

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
}

module.exports = AuthenticationsHandler;
