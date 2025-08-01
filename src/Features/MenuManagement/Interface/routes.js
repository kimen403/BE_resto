const routes = (handler) => [
  {
    method: "GET",
    path: "/v1/menu/categories",
    handler: handler.getCategoriesHandler,
    options: {
      auth: false,
    },
  },
  {
    method: "GET",
    path: "/v1/menu/categories/{id}",
    handler: handler.getCategoryByIdHandler,
    options: {
      auth: false,
    },
  },
  {
    method: "GET",
    path: "/v1/menu/items",
    handler: handler.getItemsHandler,
    options: {
      auth: false,
    },
  },
  {
    method: "GET",
    path: "/v1/menu/items/{id}",
    handler: handler.getMenuByIdHandler,
    options: {
      auth: false,
    },
  },
  {
    method: "POST",
    path: "/v1/menu/categories",
    handler: handler.postCategoryHandler,
    options: {
      auth: "wl-auth",
      plugins: {
        hacli: {
          permissions: ["ADMIN", "OWNER", "MANAGER"],
        },
      },
    },
  },
  {
    method: "POST",
    path: "/v1/menu/items",
    handler: handler.postMenuHandler,
    options: {
      auth: "wl-auth",
      plugins: {
        hacli: {
          permissions: ["ADMIN", "OWNER", "MANAGER"],
        },
      },
    },
  },
  {
    method: "PUT",
    path: "/v1/menu/items/{id}",
    handler: handler.putMenuHandler,
    options: {
      auth: "wl-auth",
      plugins: {
        hacli: {
          permissions: ["ADMIN", "OWNER", "MANAGER"],
        },
      },
    },
  },
  {
    method: "DELETE",
    path: "/v1/menu/items/{id}",
    handler: handler.deleteMenuHandler,
    options: {
      auth: "wl-auth",
      plugins: {
        hacli: {
          permissions: ["ADMIN", "OWNER", "MANAGER"],
        },
      },
    },
  },
];

module.exports = routes;
