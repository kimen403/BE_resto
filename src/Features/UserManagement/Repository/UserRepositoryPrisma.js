const InvariantError = require("../../../Commons/exceptions/InvariantError");
const NotFoundError = require("../../../Commons/exceptions/NotFoundError");
const RegisteredUser = require("../Domain/entities/RegisteredUser");
const UserRepository = require("../Domain/UserRepository");

class UserRepositoryPrisma extends UserRepository {
  constructor(prisma, idGenerator) {
    super();
    this._prisma = prisma;
    this._idGenerator = idGenerator;
  }

  async verifyAvailableEmail(email) {
    const result = await this._prisma.user.findUnique({
      where: { email },
      select: { email: true },
    });

    if (result) {
      throw new InvariantError("email tidak tersedia");
    }
  }

  async addUser(registerUser) {
    const { email, password, name, role } = registerUser;
    const id = `user-${this._idGenerator()}`;

    const result = await this._prisma.user.create({
      data: {
        id,
        email,
        password,
        name,
        role,
      },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });

    return new RegisteredUser({ ...result });
  }

  async getUsers() {
    const result = await this._prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return result;
  }

  async getUserById(userId) {
    const result = await this._prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!result) {
      throw new NotFoundError("user tidak ditemukan");
    }

    return result;
  }

  async updateUser(userId, updateUser) {
    // First check if user exists
    await this.getUserById(userId);

    // Prepare update data - only include fields that are provided
    const updateData = {};
    if (updateUser.email) updateData.email = updateUser.email;
    if (updateUser.password) updateData.password = updateUser.password;
    if (updateUser.name) updateData.name = updateUser.name;
    if (updateUser.role) updateData.role = updateUser.role;

    const result = await this._prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        email: true,
        name: true,
        fullname: true,
        role: true,
        updatedAt: true,
      },
    });

    return result;
  }

  async deleteUser(userId) {
    // First check if user exists
    await this.getUserById(userId);

    await this._prisma.user.delete({
      where: { id: userId },
    });

    return true;
  }

  async getPasswordByEmail(email) {
    const result = await this._prisma.user.findUnique({
      where: { email },
      select: { password: true },
    });

    if (!result) {
      throw new InvariantError("email tidak ditemukan");
    }

    return result.password;
  }

  async getIdByEmail(email) {
    const result = await this._prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (!result) {
      throw new InvariantError("user tidak ditemukan");
    }

    return result.id;
  }

  async getUserByEmail(email) {
    const result = await this._prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    });

    if (!result) {
      throw new InvariantError("user tidak ditemukan");
    }

    return result;
  }
}

module.exports = UserRepositoryPrisma;
