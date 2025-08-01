const routes = (handler) => [
  {
    method: "GET",
    path: "/menu-items",
    handler: handler.getMenuItemsHandler,
  },
  // {
  //     method: 'DELETE',
  //     path: '/threads/{threadId}/comments/{commentId}',
  //     handler: handler.deleteCommentHandler,
  //     options: {
  //         auth: 'forumapi_jwt',
  //     },
  // },
];

module.exports = routes;
