const autoBind = require("auto-bind");
const CreateTableUseCase = require("../UseCase/CreateTableUseCase");

class TablesHandler {
  constructor(container) {
    this._container = container;

    autoBind(this);
  }

  async getTablesHandler(request, h) {
    // Get tables from database - using table repository
    const tableRepository = this._container.getInstance("TableRepository");
    const tables = await tableRepository.getAllTables();

    return tables.map((table) => ({
      id: table.id,
      code: table.code,
      capacity: table.capacity,
      is_active: table.is_active !== undefined ? table.is_active : true,
    }));
  }

  async getTableByCodeHandler(request, h) {
    const tableRepository = this._container.getInstance("TableRepository");
    const table = await tableRepository.getTableByCode(request.params.code);

    if (!table) {
      const response = h.response({
        status: "fail",
        message: "Table not found",
      });
      response.code(404);
      return response;
    }

    return {
      id: table.id,
      code: table.code,
      capacity: table.capacity,
      is_active: table.is_active !== undefined ? table.is_active : true,
    };
  }

  async postTableHandler(request, h) {
    const createTableUseCase = this._container.getInstance(
      CreateTableUseCase.name
    );

    const table = await createTableUseCase.execute(request.payload);

    const response = h.response({
      id: table.id,
      code: table.code,
      capacity: table.capacity,
      is_active: true,
    });
    response.code(201);
    return response;
  }
}

module.exports = TablesHandler;
