class GetMenuCategoriesUseCase {
  constructor({ menuCategoryRepository }) {
    this._menuCategoryRepository = menuCategoryRepository;
  }

  async execute() {
    return this._menuCategoryRepository.getAllCategories();
  }
}

module.exports = GetMenuCategoriesUseCase;
