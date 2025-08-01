const UpdateMenu = require("../Domain/entities/UpdateMenu");

class UpdateMenuUseCase {
  constructor({ menuRepository }) {
    this._menuRepository = menuRepository;
  }

  async execute(menuId, useCasePayload) {
    const updateMenu = new UpdateMenu(useCasePayload);

    // Verify menu exists
    await this._menuRepository.getMenuById(menuId);

    return this._menuRepository.updateMenu(menuId, updateMenu);
  }
}

module.exports = UpdateMenuUseCase;
