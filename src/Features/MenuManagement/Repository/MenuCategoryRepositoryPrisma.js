const MenuCategoryRepository = require("../Domain/MenuCategoryRepository");
const NotFoundError = require("../../../Commons/exceptions/NotFoundError");

class MenuCategoryRepositoryPrisma extends MenuCategoryRepository {
  constructor(prisma) {
    super();
    this._db = prisma;
  }

  async getAllCategories() {
    const categories = await this._db.menuCategory.findMany({
      orderBy: { sortOrder: "asc" },
    });

    return categories.map((category) => ({
      id: category.id,
      name: category.name,
      sort_order: category.sortOrder,
    }));
  }

  async getCategoryById(categoryId) {
    const category = await this._db.menuCategory.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      throw new NotFoundError("CATEGORY_NOT_FOUND");
    }

    return {
      id: category.id,
      name: category.name,
      sort_order: category.sortOrder,
    };
  }
}

module.exports = MenuCategoryRepositoryPrisma;
