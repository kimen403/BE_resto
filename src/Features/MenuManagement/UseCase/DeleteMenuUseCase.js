class DeleteMenuUseCase {
  constructor({ menuRepository }) {
    this._menuRepository = menuRepository;
  }

  async execute(menuId) {
    // Verify menu exists
    await this._menuRepository.getMenuById(menuId);

    return this._menuRepository.deleteMenu(menuId);
  }
}

module.exports = DeleteMenuUseCase;
