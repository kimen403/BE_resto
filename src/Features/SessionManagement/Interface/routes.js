const routes = (handler) => [
  {
    method: "POST",
    path: "/v1/dining/sessions",
    handler: handler.postSessionHandler,
    options: {
      auth: "wl-auth",
    },
  },
  {
    method: "GET",
    path: "/v1/dining/sessions/{id}",
    handler: handler.getSessionByIdHandler,
    options: {
      auth: "wl-auth",
    },
  },
  {
    method: "GET",
    path: "/v1/dining/sessions/active",
    handler: handler.getActiveSessionsHandler,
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
    path: "/v1/dining/sessions/{id}/state",
    handler: handler.putSessionStateHandler,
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
