const CreateTable = require("../Domain/entities/CreateTable");

class CreateTableUseCase {
  constructor({ tableRepository }) {
    this._tableRepository = tableRepository;
  }

  async execute(useCasePayload) {
    const createTable = new CreateTable(useCasePayload);

    await this._tableRepository.verifyTableCodeAvailability(createTable.code);

    return this._tableRepository.addTable(createTable);
  }
}

module.exports = CreateTableUseCase;
