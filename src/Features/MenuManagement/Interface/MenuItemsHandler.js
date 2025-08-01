// const AddCommentUseCase = require("../../../../Applications/use_case/CommentUseCase/AddCommentUseCase");
// const DeleteCommentUseCase = require("../../../../Applications/use_case/CommentUseCase/DeleteCommentUseCase");

const GetMenuItemsUseCase = require("../UseCase/GetMenuItems");

class MenuItemsHandler {
  constructor(container) {
    this._container = container;
    // this.postCommentHandler = this.postCommentHandler.bind(this);
    // this.deleteCommentHandler = this.deleteCommentHandler.bind(this);
    this.getMenuItemsHandler = this.getMenuItemsHandler.bind(this);
  }
  async getMenuItemsHandler(request, h) {
    try {
      const getMenuItemsUseCase = this._container.getInstance(
        GetMenuItemsUseCase.name
      );
      console.log("getMenuItemsHandler called");
      const menuItems = await getMenuItemsUseCase.execute();
      const response = h.response({
        status: "success",
        data: {
          menuItems,
        },
      });
      response.code(200);
      return response;
    } catch (error) {
      console.error("Error in getMenuItemsHandler:", error);
      console.log("Error details:", error.message);
      return h
        .response({
          status: "fail",
          message: "Unable to retrieve menu items",
        })
        .code(500);
    }
  }
  // async postCommentHandler(request, h) {
  //     const usecasePayload = {
  //         content: request.payload.content,
  //         threadId: request.params.threadId,
  //         owner: request.auth.credentials.id,
  //     };

  //     const addCommentUseCase = this._container.getInstance(AddCommentUseCase.name);
  //     const addedComment = await addCommentUseCase.execute(usecasePayload);

  //     const response = h.response({
  //         status: "success",
  //         data: {
  //             addedComment,
  //         },
  //     });
  //     response.code(201);
  //     return response;
  // }
  // async deleteCommentHandler(request, h) {
  //     const usecasePayload = {
  //         commentId: request.params.commentId,
  //         threadId: request.params.threadId,
  //     };
  //     const owner = request.auth.credentials.id;
  //     const deleteCommentUseCase = this._container.getInstance(DeleteCommentUseCase.name);
  //     const deleteComment = await deleteCommentUseCase.execute(owner, usecasePayload);

  //     const response = h.response(
  //         deleteComment
  //     );
  //     response.code(200);
  //     return response;
  // }
}
module.exports = MenuItemsHandler;
