const routes = (handler) => [
  {
    method: "POST",
    path: "/v1/orders",
    handler: handler.postOrderHandler,
    options: {
      auth: "wl-auth",
    },
  },
  {
    method: "GET",
    path: "/v1/orders/{id}",
    handler: handler.getOrderByIdHandler,
    options: {
      auth: "wl-auth",
    },
  },
  {
    method: "GET",
    path: "/v1/orders/session/{sessionId}",
    handler: handler.getOrdersBySessionHandler,
    options: {
      auth: "wl-auth",
    },
  },
  {
    method: "PUT",
    path: "/v1/orders/{id}/state",
    handler: handler.putOrderStateHandler,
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
    path: "/v1/order-items/{id}/state",
    handler: handler.putOrderItemStateHandler,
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
    path: "/v1/orders/active",
    handler: handler.getActiveOrdersHandler,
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
