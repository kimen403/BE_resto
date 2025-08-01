const InvariantError = require("../../../Commons/exceptions/InvariantError");
const AuthenticationRepository = require("../Domain/AuthenticationRepository");

class AuthenticationRepositoryPrisma extends AuthenticationRepository {
  constructor(prisma) {
    super();
    this._prisma = prisma;
  }

  async addToken(token) {
    await this._prisma.authentication.create({
      data: {
        token,
      },
    });
  }

  async checkAvailabilityToken(token) {
    const result = await this._prisma.authentication.findUnique({
      where: {
        token,
      },
    });

    if (!result) {
      throw new InvariantError("refresh token tidak ditemukan di database");
    }
  }

  async deleteToken(token) {
    await this._prisma.authentication.delete({
      where: {
        token,
      },
    });
  }

  async getToken(token) {
    const result = await this._prisma.authentication.findUnique({
      where: {
        token,
      },
    });

    if (!result) {
      throw new InvariantError("token tidak ditemukan");
    }

    return result;
  }
}

module.exports = AuthenticationRepositoryPrisma;
