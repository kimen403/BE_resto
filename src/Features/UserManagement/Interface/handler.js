const AddUserUseCase = require("../UseCase/AddUserUseCase");
const GetUsersUseCase = require("../UseCase/GetUsersUseCase");
const GetUserByIdUseCase = require("../UseCase/GetUserByIdUseCase");
const UpdateUserUseCase = require("../UseCase/UpdateUserUseCase");
const DeleteUserUseCase = require("../UseCase/DeleteUserUseCase");

class UsersHandler {
  constructor(container) {
    this._container = container;

    this.postUserHandler = this.postUserHandler.bind(this);
    this.getUsersHandler = this.getUsersHandler.bind(this);
    this.getUserByIdHandler = this.getUserByIdHandler.bind(this);
    this.putUserHandler = this.putUserHandler.bind(this);
    this.deleteUserHandler = this.deleteUserHandler.bind(this);
  }

  async getUsersHandler(request, h) {
    const getUsersUseCase = this._container.getInstance(GetUsersUseCase.name);
    const users = await getUsersUseCase.execute();

    const response = h.response({
      status: "success",
      data: {
        users,
      },
    });
    response.code(200);
    return response;
  }

  async getUserByIdHandler(request, h) {
    const getUserByIdUseCase = this._container.getInstance(
      GetUserByIdUseCase.name
    );
    const user = await getUserByIdUseCase.execute(request.params.userId);

    const response = h.response({
      status: "success",
      data: {
        user,
      },
    });
    response.code(200);
    return response;
  }

  async postUserHandler(request, h) {
    const addUserUseCase = this._container.getInstance(AddUserUseCase.name);
    const addedUser = await addUserUseCase.execute(request.payload);

    const response = h.response({
      status: "success",
      data: {
        addedUser,
      },
    });
    response.code(201);
    return response;
  }

  async putUserHandler(request, h) {
    const updateUserUseCase = this._container.getInstance(
      UpdateUserUseCase.name
    );
    await updateUserUseCase.execute(request.params.userId, request.payload);

    const response = h.response({
      status: "success",
      message: "User berhasil diperbarui",
    });
    response.code(200);
    return response;
  }

  async deleteUserHandler(request, h) {
    const deleteUserUseCase = this._container.getInstance(
      DeleteUserUseCase.name
    );
    await deleteUserUseCase.execute(request.params.userId);

    const response = h.response({
      status: "success",
      message: "User berhasil dihapus",
    });
    response.code(200);
    return response;
  }
}

module.exports = UsersHandler;
