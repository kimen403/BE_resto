const TableRepository = require("../Domain/TableRepository");
const NotFoundError = require("../../../Commons/exceptions/NotFoundError");
const InvariantError = require("../../../Commons/exceptions/InvariantError");

class TableRepositoryPrisma extends TableRepository {
  constructor(prisma, idGenerator) {
    super();
    this._db = prisma;
    this._idGenerator = idGenerator;
  }

  async addTable(createTable) {
    const result = await this._db.restaurantTable.create({
      data: {
        code: createTable.code,
        capacity: createTable.capacity,
        isActive: true,
      },
    });

    return result;
  }

  async verifyTableCodeAvailability(code) {
    const table = await this._db.restaurantTable.findFirst({
      where: { code },
    });

    if (table) {
      throw new InvariantError("Table code sudah digunakan");
    }
  }

  async getTableById(id) {
    const table = await this._db.restaurantTable.findUnique({
      where: { id },
    });

    if (!table) {
      throw new NotFoundError("Table tidak ditemukan");
    }

    return table;
  }

  async getTableByCode(code) {
    const table = await this._db.restaurantTable.findUnique({
      where: { code },
    });

    if (!table) {
      throw new NotFoundError("Table tidak ditemukan");
    }

    return table;
  }

  async getAllTables() {
    const tables = await this._db.restaurantTable.findMany({
      orderBy: { code: "asc" },
    });

    return tables;
  }

  async updateTable(id, payload) {
    const table = await this._db.restaurantTable.update({
      where: { id },
      data: payload,
    });

    return table;
  }

  async deleteTable(id) {
    await this._db.restaurantTable.delete({
      where: { id },
    });
  }
}

module.exports = TableRepositoryPrisma;
