const InvariantError = require("../../Commons/exceptions/InvariantError");
const NotFoundError = require("../../Commons/exceptions/NotFoundError");
const RegisteredUser = require("../../Domains/users/entities/RegisteredUser");
const UserRepository = require("../../Domains/users/UserRepository");

class UserRepositoryPrisma extends UserRepository {
  constructor(prisma, idGenerator) {
    super();
    this._prisma = prisma;
    this._idGenerator = idGenerator;
  }

  async verifyAvailableUsername(username) {
    // For email-based system, we check email availability
    const user = await this._prisma.user.findFirst({
      where: { email: username },
    });

    if (user) {
      throw new InvariantError("email tidak tersedia");
    }
  }

  async addUser(registerUser) {
    const {
      username: email,
      password,
      fullname,
      role = "waiter",
    } = registerUser;

    const user = await this._prisma.user.create({
      data: {
        email: email,
        passwordHash: password,
        fullName: fullname,
        role: role,
      },
    });

    return new RegisteredUser({
      id: user.id.toString(),
      username: user.email,
      fullname: user.fullName,
    });
  }

  async getPasswordByUsername(username) {
    // For email-based login
    const user = await this._prisma.user.findFirst({
      where: { email: username },
    });

    if (!user) {
      throw new InvariantError("username tidak ditemukan");
    }

    return user.passwordHash;
  }

  async getIdByUsername(username) {
    // For email-based login
    const user = await this._prisma.user.findFirst({
      where: { email: username },
    });

    if (!user) {
      throw new InvariantError("username tidak ditemukan");
    }

    return user.id.toString();
  }

  async getUserById(userId) {
    const user = await this._prisma.user.findUnique({
      where: { id: parseInt(userId) },
    });

    if (!user) {
      throw new NotFoundError("USER_NOT_FOUND");
    }

    return {
      id: user.id.toString(),
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    };
  }
}

module.exports = UserRepositoryPrisma;
