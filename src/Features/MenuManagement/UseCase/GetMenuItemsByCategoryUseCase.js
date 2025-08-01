class GetMenuItemsByCategoryUseCase {
  constructor({ menuItemRepository }) {
    this._menuItemRepository = menuItemRepository;
  }

  async execute(categoryId) {
    if (!categoryId) {
      return this._menuItemRepository.getMenuItems();
    }

    if (typeof categoryId !== "number") {
      throw new Error("GET_MENU_ITEMS_BY_CATEGORY.INVALID_CATEGORY_ID");
    }

    return this._menuItemRepository.getMenuItemsByCategory(categoryId);
  }
}

module.exports = GetMenuItemsByCategoryUseCase;
