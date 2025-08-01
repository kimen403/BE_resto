const autoBind = require("auto-bind");
const GetMenuCategoriesUseCase = require("../UseCase/GetMenuCategoriesUseCase");
const GetMenuItemsByCategoryUseCase = require("../UseCase/GetMenuItemsByCategoryUseCase");
const GetMenuByIdUseCase = require("../UseCase/GetMenuByIdUseCase");
const AddMenuUseCase = require("../UseCase/AddMenuUseCase");
const UpdateMenuUseCase = require("../UseCase/UpdateMenuUseCase");
const DeleteMenuUseCase = require("../UseCase/DeleteMenuUseCase");

class MenuHandler {
  constructor(container) {
    this._container = container;

    autoBind(this);
  }

  async getCategoriesHandler(request, h) {
    const getMenuCategoriesUseCase = this._container.getInstance(
      GetMenuCategoriesUseCase.name
    );

    const categories = await getMenuCategoriesUseCase.execute();

    // Return array directly as per API spec
    return categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      is_active: cat.is_active !== undefined ? cat.is_active : true,
    }));
  }

  async getCategoryByIdHandler(request, h) {
    const getMenuCategoriesUseCase = this._container.getInstance(
      GetMenuCategoriesUseCase.name
    );

    const categories = await getMenuCategoriesUseCase.execute();
    const category = categories.find(
      (cat) => cat.id === parseInt(request.params.id)
    );

    if (!category) {
      const response = h.response({
        status: "fail",
        message: "Category not found",
      });
      response.code(404);
      return response;
    }

    return {
      id: category.id,
      name: category.name,
      is_active: category.is_active !== undefined ? category.is_active : true,
    };
  }

  async getItemsHandler(request, h) {
    const getMenuItemsByCategoryUseCase = this._container.getInstance(
      GetMenuItemsByCategoryUseCase.name
    );

    const { category_id } = request.query;
    const categoryId = category_id ? parseInt(category_id) : null;

    const items = await getMenuItemsByCategoryUseCase.execute(categoryId);

    // Return array directly as per API spec
    return items.map((item) => ({
      id: item.id,
      category_id: item.category_id || item.categoryId,
      name: item.name,
      price: parseFloat(item.price),
      is_active: item.is_active !== undefined ? item.is_active : true,
    }));
  }

  async getMenuByIdHandler(request, h) {
    const getMenuByIdUseCase = this._container.getInstance(
      GetMenuByIdUseCase.name
    );
    const menu = await getMenuByIdUseCase.execute(request.params.id);

    return {
      id: menu.id,
      category_id: menu.category_id || menu.categoryId,
      name: menu.name,
      price: parseFloat(menu.price),
      is_active: menu.is_active !== undefined ? menu.is_active : true,
    };
  }

  async postCategoryHandler(request, h) {
    // TODO: Implement create category use case
    const { name } = request.payload;

    // For now, return mock response
    const response = h.response({
      id: Date.now(), // temporary ID
      name: name,
    });
    response.code(201);
    return response;
  }

  async postMenuHandler(request, h) {
    const addMenuUseCase = this._container.getInstance(AddMenuUseCase.name);
    const addedMenu = await addMenuUseCase.execute(request.payload);

    const response = h.response({
      id: addedMenu.id,
      name: addedMenu.name,
    });
    response.code(201);
    return response;
  }

  async putMenuHandler(request, h) {
    const updateMenuUseCase = this._container.getInstance(
      UpdateMenuUseCase.name
    );
    await updateMenuUseCase.execute(request.params.menuId, request.payload);

    const response = h.response({
      status: "success",
      message: "Menu berhasil diperbarui",
    });
    response.code(200);
    return response;
  }

  async deleteMenuHandler(request, h) {
    const deleteMenuUseCase = this._container.getInstance(
      DeleteMenuUseCase.name
    );
    await deleteMenuUseCase.execute(request.params.menuId);

    const response = h.response({
      status: "success",
      message: "Menu berhasil dihapus",
    });
    response.code(200);
    return response;
  }
}

module.exports = MenuHandler;
