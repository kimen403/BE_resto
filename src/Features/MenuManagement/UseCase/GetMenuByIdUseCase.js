class GetMenuByIdUseCase {
  constructor({ menuRepository }) {
    this._menuRepository = menuRepository;
  }

  async execute(menuId) {
    return this._menuRepository.getMenuById(menuId);
  }
}

module.exports = GetMenuByIdUseCase;
