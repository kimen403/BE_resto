const { options } = require("@hapi/hapi/lib/cors");

const routes = (handler) => [
  {
    method: "POST",
    path: "/v1/auth/login",
    handler: handler.postAuthenticationHandler,
    options: {
      auth: false, // Login tidak memerlukan auth
    },
  },
  {
    method: "POST",
    path: "/v1/auth/refresh",
    handler: handler.putAuthenticationHandler,
    options: {
      auth: false, // Refresh token tidak memerlukan auth
    },
  },
  {
    method: "POST",
    path: "/v1/auth/logout",
    handler: handler.deleteAuthenticationHandler,
    options: {
      auth: "wl-auth", // Logout memerlukan auth
    },
  },
  {
    method: "GET",
    path: "/v1/auth/me",
    handler: handler.getUserProfileHandler,
    options: {
      auth: "wl-auth", // Get user profile memerlukan auth
    },
  },
];

module.exports = routes;
