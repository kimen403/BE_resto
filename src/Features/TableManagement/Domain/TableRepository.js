class TableRepository {
  async addTable(createTable) {
    throw new Error("TABLE_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async verifyTableCodeAvailability(code) {
    throw new Error("TABLE_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getTableById(id) {
    throw new Error("TABLE_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getTableByCode(code) {
    throw new Error("TABLE_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getAllTables() {
    throw new Error("TABLE_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async updateTable(id, payload) {
    throw new Error("TABLE_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async deleteTable(id) {
    throw new Error("TABLE_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

module.exports = TableRepository;
