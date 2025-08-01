class MenuItemRepository {
  async getMenuItems() {
    throw new Error("MENU_ITEM_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getMenuItemsByCategory(categoryId) {
    throw new Error("MENU_ITEM_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getMenuItemById(menuItemId) {
    throw new Error("MENU_ITEM_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

module.exports = MenuItemRepository;
