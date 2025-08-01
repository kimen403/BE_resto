const AddMenu = require("../Domain/entities/AddMenu");

class AddMenuUseCase {
  constructor({ menuRepository }) {
    this._menuRepository = menuRepository;
  }

  async execute(useCasePayload) {
    const addMenu = new AddMenu(useCasePayload);
    return this._menuRepository.addMenu(addMenu);
  }
}

module.exports = AddMenuUseCase;
