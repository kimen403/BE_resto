const routes = (handler) => [
  {
    method: "GET",
    path: "/users",
    handler: handler.getUsersHandler,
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
    method: "GET",
    path: "/users/{userId}",
    handler: handler.getUserByIdHandler,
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
    path: "/users",
    handler: handler.postUserHandler,
    options: {
      auth: "wl-auth",
      plugins: {
        hacli: {
          permissions: ["ADMIN", "OWNER"],
        },
      },
    },
  },
  {
    method: "PUT",
    path: "/users/{userId}",
    handler: handler.putUserHandler,
    options: {
      auth: "wl-auth",
      plugins: {
        hacli: {
          permissions: ["ADMIN", "OWNER"],
        },
      },
    },
  },
  {
    method: "DELETE",
    path: "/users/{userId}",
    handler: handler.deleteUserHandler,
    options: {
      auth: "wl-auth",
      plugins: {
        hacli: {
          permissions: ["ADMIN", "OWNER"],
        },
      },
    },
  },
];

module.exports = routes;
