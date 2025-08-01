const NotFoundError = require("../../../Commons/exceptions/NotFoundError");
const MenuRepository = require("../Domain/MenuRepository");

class MenuRepositoryPrisma extends MenuRepository {
  constructor(prisma, idGenerator) {
    super();
    this._prisma = prisma;
    this._idGenerator = idGenerator;
  }

  async addMenu(addMenu) {
    const { name, description, price, categoryId, isActive = true } = addMenu;

    const result = await this._prisma.menuItem.create({
      data: {
        name,
        description,
        price,
        categoryId,
        isActive,
      },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        categoryId: true,
        isActive: true,
      },
    });

    return result;
  }

  async getMenuById(menuId) {
    const result = await this._prisma.menuItem.findUnique({
      where: { id: parseInt(menuId) },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        categoryId: true,
        isActive: true,
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!result) {
      throw new NotFoundError("menu tidak ditemukan");
    }

    return result;
  }

  async getMenus() {
    const result = await this._prisma.menuItem.findMany({
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        categoryId: true,
        isActive: true,
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        id: "asc",
      },
    });

    return result;
  }

  async getMenuItemsByCategory(categoryId) {
    const whereClause = categoryId ? { categoryId: categoryId } : {};

    const result = await this._prisma.menuItem.findMany({
      where: {
        ...whereClause,
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        categoryId: true,
        isActive: true,
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        id: "asc",
      },
    });

    return result;
  }

  async updateMenu(menuId, updateMenu) {
    // First check if menu exists
    await this.getMenuById(menuId);

    // Prepare update data - only include fields that are provided
    const updateData = {};
    if (updateMenu.name) updateData.name = updateMenu.name;
    if (updateMenu.description) updateData.description = updateMenu.description;
    if (updateMenu.price !== undefined) updateData.price = updateMenu.price;
    if (updateMenu.categoryId) updateData.categoryId = updateMenu.categoryId;
    if (updateMenu.isActive !== undefined)
      updateData.isActive = updateMenu.isActive;

    const result = await this._prisma.menuItem.update({
      where: { id: parseInt(menuId) },
      data: updateData,
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        categoryId: true,
        isActive: true,
      },
    });

    return result;
  }

  async getMenuCategories() {
    const result = await this._prisma.menuCategory.findMany({
      select: {
        id: true,
        name: true,
        sortOrder: true,
      },
      orderBy: {
        sortOrder: "asc",
      },
    });

    return result;
  }

  async deleteMenu(menuId) {
    // First check if menu exists
    await this.getMenuById(menuId);

    await this._prisma.menuItem.delete({
      where: { id: parseInt(menuId) },
    });

    return true;
  }
}

module.exports = MenuRepositoryPrisma;
