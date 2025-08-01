const MenuItemRepository = require("../Domain/MenuItemRepository");
const NotFoundError = require("../../../Commons/exceptions/NotFoundError");

class MenuItemRepositoryPrisma extends MenuItemRepository {
  constructor(prismaPool) {
    super();
    this._prisma = prismaPool;
  }

  async getMenuItems() {
    try {
      const menuItems = await this._prisma.menuItem.findMany({
        where: {
          isActive: true,
        },
        include: {
          category: true,
        },
        orderBy: {
          categoryId: "asc",
        },
      });

      return menuItems.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: Number(item.price), // Convert Decimal to Number
        categoryId: item.categoryId,
        isActive: item.isActive,
        category: {
          id: item.category.id,
          name: item.category.name,
          sortOrder: item.category.sortOrder,
        },
      }));
    } catch (error) {
      throw new Error("MENU_ITEM_REPOSITORY.ERROR_GETTING_MENU_ITEMS");
    }
  }

  async getMenuItemsByCategory(categoryId) {
    try {
      const menuItems = await this._prisma.menuItem.findMany({
        where: {
          categoryId: categoryId,
          isActive: true,
        },
        include: {
          category: true,
        },
        orderBy: {
          name: "asc",
        },
      });

      return menuItems.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: Number(item.price),
        categoryId: item.categoryId,
        isActive: item.isActive,
        category: {
          id: item.category.id,
          name: item.category.name,
          sortOrder: item.category.sortOrder,
        },
      }));
    } catch (error) {
      throw new Error(
        "MENU_ITEM_REPOSITORY.ERROR_GETTING_MENU_ITEMS_BY_CATEGORY"
      );
    }
  }

  async getMenuItemById(menuItemId) {
    try {
      const menuItem = await this._prisma.menuItem.findUnique({
        where: {
          id: menuItemId,
          isActive: true,
        },
        include: {
          category: true,
        },
      });

      if (!menuItem) {
        throw new NotFoundError("MENU_ITEM_NOT_FOUND");
      }

      return {
        id: menuItem.id,
        name: menuItem.name,
        description: menuItem.description,
        price: Number(menuItem.price),
        categoryId: menuItem.categoryId,
        isActive: menuItem.isActive,
        category: {
          id: menuItem.category.id,
          name: menuItem.category.name,
          sortOrder: menuItem.category.sortOrder,
        },
      };
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      throw new Error("MENU_ITEM_REPOSITORY.ERROR_GETTING_MENU_ITEM");
    }
  }
}

module.exports = MenuItemRepositoryPrisma;
