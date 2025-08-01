const routes = (handler) => [
  {
    method: "GET",
    path: "/v1/restaurant/tables",
    handler: handler.getTablesHandler,
    options: {
      auth: false,
    },
  },
  {
    method: "GET",
    path: "/v1/restaurant/tables/{code}",
    handler: handler.getTableByCodeHandler,
    options: {
      auth: false,
    },
  },
  {
    method: "POST",
    path: "/v1/restaurant/tables",
    handler: handler.postTableHandler,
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
